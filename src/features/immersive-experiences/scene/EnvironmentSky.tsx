"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { LIGHTING_PRESETS, type LightingMode } from "../config/lighting-presets";

type Props = {
  mode: LightingMode;
  scrollProgress: React.MutableRefObject<number>;
};

const skyVertex = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const skyFragment = /* glsl */ `
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform float uStarMix;
  varying vec3 vWorldDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = dir.y;
    float skyCurve = pow(max(h, 0.0), 0.55);
    vec3 skyCol = mix(uHorizon, uZenith, skyCurve);
    float haze = exp(-abs(h) * 8.5);
    skyCol = mix(skyCol, uHorizon * 1.06, haze * 0.45);
    float gndCurve = pow(max(-h, 0.0), 0.65);
    vec3 col = h >= 0.0 ? skyCol : mix(uHorizon * 0.92, uGround, gndCurve);
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    col += uSunColor * (pow(sunDot, 12.0) * 0.28 + pow(sunDot, 160.0) * 0.9);
    if (uStarMix > 0.02 && h > 0.12) {
      vec2 grid = floor(dir.xz / max(h, 0.18) * 95.0);
      float n = hash(grid);
      if (n > 0.994) {
        col += vec3(0.85, 0.88, 0.95) * smoothstep(0.12, 0.45, h) * uStarMix * 0.65;
      }
    }
    gl_FragColor = vec4(col, 1.0);
  }
`;

function buildEquirectEnvTexture(
  zenith: string,
  horizon: string,
  ground: string,
  sunHex: string,
  sunDir: THREE.Vector3,
) {
  const w = 128;
  const h = 64;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, zenith);
    grad.addColorStop(0.46, horizon);
    grad.addColorStop(0.54, ground);
    grad.addColorStop(1, ground);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const u = Math.atan2(sunDir.z, sunDir.x) / (Math.PI * 2) + 0.5;
    const v = 0.5 - Math.asin(THREE.MathUtils.clamp(sunDir.y, -1, 1)) / Math.PI;
    const sx = u * w;
    const sy = v * h;
    const rad = ctx.createRadialGradient(sx, sy, 1, sx, sy, w * 0.22);
    rad.addColorStop(0, "#FFFFFF");
    rad.addColorStop(0.24, sunHex);
    rad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Provides an atmospheric gradient SkyDome and lazily bakes only the active
 * lighting PMREM reflection map (avoiding 3x synchronous shader compilation spikes).
 */
export function EnvironmentSky({ mode, scrollProgress }: Props) {
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const cacheRef = useRef<Partial<Record<LightingMode, THREE.WebGLRenderTarget>>>({});
  const activeTexRef = useRef<THREE.Texture | null>(null);
  const appliedEnvRef = useRef<THREE.Texture | null>(null);

  const uniforms = useMemo(
    () => ({
      uZenith: { value: new THREE.Color(LIGHTING_PRESETS.day.skyZenith) },
      uHorizon: { value: new THREE.Color(LIGHTING_PRESETS.day.skyHorizon) },
      uGround: { value: new THREE.Color(LIGHTING_PRESETS.day.hemiGround) },
      uSunColor: { value: new THREE.Color(LIGHTING_PRESETS.day.sunColor) },
      uSunDir: { value: new THREE.Vector3(...LIGHTING_PRESETS.day.sunPos).normalize() },
      uStarMix: { value: 0 },
    }),
    [],
  );

  // Bake ONLY the requested lighting preset asynchronously on next frame
  useEffect(() => {
    const targetMode = mode;
    const raf = requestAnimationFrame(() => {
      if (!cacheRef.current[targetMode]) {
        const preset = LIGHTING_PRESETS[targetMode];
        const pmrem = new THREE.PMREMGenerator(gl);
        pmrem.compileEquirectangularShader();
        const sunDir = new THREE.Vector3(...preset.sunPos).normalize();
        const raw = buildEquirectEnvTexture(
          preset.skyZenith,
          preset.skyHorizon,
          preset.hemiGround,
          preset.sunColor,
          sunDir,
        );
        cacheRef.current[targetMode] = pmrem.fromEquirectangular(raw);
        raw.dispose();
        pmrem.dispose();
      }
      activeTexRef.current = cacheRef.current[targetMode]?.texture ?? null;
      invalidate();
    });
    return () => cancelAnimationFrame(raf);
  }, [gl, invalidate, mode]);

  useEffect(() => {
    const cache = cacheRef.current;
    return () => {
      for (const rt of Object.values(cache)) rt?.dispose();
    };
  }, []);

  const scratch = useMemo(
    () => ({
      zen: new THREE.Color(),
      hor: new THREE.Color(),
      gnd: new THREE.Color(),
      sun: new THREE.Color(),
      dir: new THREE.Vector3(),
      tmp: new THREE.Color(),
      tmpV: new THREE.Vector3(),
    }),
    [],
  );

  useFrame((state, dt) => {
    const p = scrollProgress.current;
    const autoWarm = mode === "day" ? THREE.MathUtils.smoothstep(p, 0.62, 0.85) * 0.85 : 0;
    const base = LIGHTING_PRESETS[mode];
    const golden = LIGHTING_PRESETS.golden;

    if (activeTexRef.current && appliedEnvRef.current !== activeTexRef.current) {
      appliedEnvRef.current = activeTexRef.current;
      state.scene.environment = activeTexRef.current;
    }

    const targetEnvInt = THREE.MathUtils.lerp(base.envIntensity, golden.envIntensity, autoWarm);
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 7.5);
    state.scene.environmentIntensity += (targetEnvInt - state.scene.environmentIntensity) * k;

    const mat = matRef.current;
    if (!mat) return;

    scratch.zen.set(base.skyZenith).lerp(scratch.tmp.set(golden.skyZenith), autoWarm);
    scratch.hor.set(base.skyHorizon).lerp(scratch.tmp.set(golden.skyHorizon), autoWarm);
    scratch.gnd.set(base.hemiGround).lerp(scratch.tmp.set(golden.hemiGround), autoWarm);
    scratch.sun.set(base.sunColor).lerp(scratch.tmp.set(golden.sunColor), autoWarm);
    scratch.dir
      .set(...base.sunPos)
      .lerp(scratch.tmpV.set(...golden.sunPos), autoWarm)
      .normalize();

    (mat.uniforms.uZenith.value as THREE.Color).lerp(scratch.zen, k);
    (mat.uniforms.uHorizon.value as THREE.Color).lerp(scratch.hor, k);
    (mat.uniforms.uGround.value as THREE.Color).lerp(scratch.gnd, k);
    (mat.uniforms.uSunColor.value as THREE.Color).lerp(scratch.sun, k);
    (mat.uniforms.uSunDir.value as THREE.Vector3).lerp(scratch.dir, k).normalize();

    const targetStars = mode === "night" ? 1 : 0;
    const starVal = mat.uniforms.uStarMix.value as number;
    mat.uniforms.uStarMix.value = starVal + (targetStars - starVal) * k;

    if (
      Math.abs(targetStars - starVal) > 0.004 ||
      Math.abs(targetEnvInt - state.scene.environmentIntensity) > 0.004
    ) {
      state.invalidate();
    }
  });

  return (
    <mesh scale={165} renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[1, 24, 14]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={skyVertex}
        fragmentShader={skyFragment}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  );
}
