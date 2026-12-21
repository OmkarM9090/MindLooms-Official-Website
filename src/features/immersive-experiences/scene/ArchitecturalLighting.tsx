"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LIGHTING_PRESETS, type LightingMode } from "../config/lighting-presets";

type Props = {
  mode: LightingMode;
  scrollProgress: React.MutableRefObject<number>;
  /** Shared live intensity ref (0..1) read by window panes and practicals without React re-renders. */
  glowRef: React.MutableRefObject<number>;
};

/**
 * Smoothly interpolates sun position, color temperature, sky, fog, exposure,
 * warm entrance/courtyard practical glow, and interior window glow.
 */
export function ArchitecturalLighting({ mode, scrollProgress, glowRef }: Props) {
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const fillRef = useRef<THREE.DirectionalLight>(null);
  const arrivalLightRef = useRef<THREE.PointLight>(null);
  const poolLightRef = useRef<THREE.PointLight>(null);

  const curRef = useRef({
    sky: new THREE.Color(LIGHTING_PRESETS.day.sky),
    fog: new THREE.Color(LIGHTING_PRESETS.day.fog),
    sunPos: new THREE.Vector3(...LIGHTING_PRESETS.day.sunPos),
    sunColor: new THREE.Color(LIGHTING_PRESETS.day.sunColor),
    hemiSky: new THREE.Color(LIGHTING_PRESETS.day.hemiSky),
    hemiGround: new THREE.Color(LIGHTING_PRESETS.day.hemiGround),
    fillColor: new THREE.Color(LIGHTING_PRESETS.day.fillColor),
    sunIntensity: LIGHTING_PRESETS.day.sunIntensity,
    hemiIntensity: LIGHTING_PRESETS.day.hemiIntensity,
    fillIntensity: LIGHTING_PRESETS.day.fillIntensity,
    exposure: LIGHTING_PRESETS.day.exposure,
    windowGlow: LIGHTING_PRESETS.day.windowGlow,
    tgtSky: new THREE.Color(),
    tgtFog: new THREE.Color(),
    tgtSunColor: new THREE.Color(),
    tgtHemiSky: new THREE.Color(),
    tgtHemiGround: new THREE.Color(),
    tgtFillColor: new THREE.Color(),
    tgtSunPos: new THREE.Vector3(),
    tmpColor: new THREE.Color(),
  });

  useFrame((state, dt) => {
    const cur = curRef.current;
    const base = LIGHTING_PRESETS[mode];
    const p = scrollProgress.current;
    const autoWarm = mode === "day" ? THREE.MathUtils.smoothstep(p, 0.62, 0.85) * 0.85 : 0;
    const golden = LIGHTING_PRESETS.golden;

    cur.tgtSky.set(base.sky).lerp(cur.tmpColor.set(golden.sky), autoWarm);
    cur.tgtFog.set(base.fog).lerp(cur.tmpColor.set(golden.fog), autoWarm);
    cur.tgtSunColor.set(base.sunColor).lerp(cur.tmpColor.set(golden.sunColor), autoWarm);
    cur.tgtHemiSky.set(base.hemiSky).lerp(cur.tmpColor.set(golden.hemiSky), autoWarm);
    cur.tgtHemiGround.set(base.hemiGround).lerp(cur.tmpColor.set(golden.hemiGround), autoWarm);
    cur.tgtFillColor.set(base.fillColor).lerp(cur.tmpColor.set(golden.fillColor), autoWarm);
    cur.tgtSunPos.set(...base.sunPos).lerp(new THREE.Vector3(...golden.sunPos), autoWarm);

    const tgtSunInt = THREE.MathUtils.lerp(base.sunIntensity, golden.sunIntensity, autoWarm);
    const tgtHemiInt = THREE.MathUtils.lerp(base.hemiIntensity, golden.hemiIntensity, autoWarm);
    const tgtFillInt = THREE.MathUtils.lerp(base.fillIntensity, golden.fillIntensity, autoWarm);
    const tgtExp = THREE.MathUtils.lerp(base.exposure, golden.exposure, autoWarm);
    const tgtGlow = THREE.MathUtils.lerp(base.windowGlow, golden.windowGlow, autoWarm);

    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 7.5);
    cur.sky.lerp(cur.tgtSky, k);
    cur.fog.lerp(cur.tgtFog, k);
    cur.sunPos.lerp(cur.tgtSunPos, k);
    cur.sunColor.lerp(cur.tgtSunColor, k);
    cur.hemiSky.lerp(cur.tgtHemiSky, k);
    cur.hemiGround.lerp(cur.tgtHemiGround, k);
    cur.fillColor.lerp(cur.tgtFillColor, k);
    cur.sunIntensity += (tgtSunInt - cur.sunIntensity) * k;
    cur.hemiIntensity += (tgtHemiInt - cur.hemiIntensity) * k;
    cur.fillIntensity += (tgtFillInt - cur.fillIntensity) * k;
    cur.exposure += (tgtExp - cur.exposure) * k;
    cur.windowGlow += (tgtGlow - cur.windowGlow) * k;
    glowRef.current = cur.windowGlow;

    if (state.scene.background instanceof THREE.Color) state.scene.background.copy(cur.sky);
    if (state.scene.fog instanceof THREE.Fog) state.scene.fog.color.copy(cur.fog);
    state.gl.toneMappingExposure = cur.exposure;

    if (sunRef.current) {
      sunRef.current.position.copy(cur.sunPos);
      sunRef.current.color.copy(cur.sunColor);
      sunRef.current.intensity = cur.sunIntensity;
    }
    if (hemiRef.current) {
      hemiRef.current.color.copy(cur.hemiSky);
      hemiRef.current.groundColor.copy(cur.hemiGround);
      hemiRef.current.intensity = cur.hemiIntensity;
    }
    if (fillRef.current) {
      fillRef.current.color.copy(cur.fillColor);
      fillRef.current.intensity = cur.fillIntensity;
    }
    if (arrivalLightRef.current) {
      arrivalLightRef.current.intensity = 0.6 + cur.windowGlow * 8.5;
    }
    if (poolLightRef.current) {
      poolLightRef.current.intensity = 0.3 + cur.windowGlow * 5.0;
    }

    const diff =
      Math.abs(tgtSunInt - cur.sunIntensity) +
      Math.abs(tgtGlow - cur.windowGlow) +
      Math.abs(tgtExp - cur.exposure) +
      cur.sunPos.distanceTo(cur.tgtSunPos) * 0.05;
    if (diff > 0.002) state.invalidate();
  });

  return (
    <>
      <color attach="background" args={[LIGHTING_PRESETS.day.sky]} />
      <fog attach="fog" args={[LIGHTING_PRESETS.day.fog, 55, 148]} />
      <hemisphereLight
        ref={hemiRef}
        args={[LIGHTING_PRESETS.day.hemiSky, LIGHTING_PRESETS.day.hemiGround, LIGHTING_PRESETS.day.hemiIntensity]}
      />
      <directionalLight
        ref={sunRef}
        position={LIGHTING_PRESETS.day.sunPos}
        intensity={LIGHTING_PRESETS.day.sunIntensity}
        color={LIGHTING_PRESETS.day.sunColor}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={6}
        shadow-camera-far={85}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={24}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <directionalLight
        ref={fillRef}
        position={[26, 14, 24]}
        intensity={LIGHTING_PRESETS.day.fillIntensity}
        color={LIGHTING_PRESETS.day.fillColor}
      />
      {/* Warm architectural soffit bounce lights (no shadow casting -> zero shadow cost) */}
      <pointLight ref={arrivalLightRef} position={[5.5, 2.35, 6.4]} color="#FFD6A0" intensity={1.2} distance={14} decay={1.6} />
      <pointLight ref={poolLightRef} position={[-3.2, 1.85, 4.4]} color="#88CED4" intensity={0.8} distance={12} decay={1.8} />
    </>
  );
}
