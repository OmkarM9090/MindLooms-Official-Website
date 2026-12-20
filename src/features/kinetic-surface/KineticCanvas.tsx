"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { kineticFragmentShader, kineticVertexShader } from "./kinetic-shader";

export type KineticPointerState = {
  /** Normalized coordinates inside the canvas container (-1..1). */
  nx: number;
  ny: number;
  active: boolean;
  waveTrigger: number;
  waveNx: number;
  waveNy: number;
};

type CanvasProps = {
  active: boolean;
  isMobile: boolean;
  emerged: boolean;
  pointerRef: MutableRefObject<KineticPointerState>;
  onReady: () => void;
  onFail: () => void;
};

function buildHexPanelGeometry(): THREE.BufferGeometry {
  const r = 0.42;
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.032,
    bevelSegments: 2,
    curveSegments: 1,
  });
  geo.center();
  return geo;
}

function KineticField({
  active,
  isMobile,
  emerged,
  pointerRef,
}: {
  active: boolean;
  isMobile: boolean;
  emerged: boolean;
  pointerRef: MutableRefObject<KineticPointerState>;
}) {
  const { viewport, camera } = useThree();
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const lastWaveId = useRef(0);
  const smoothPointer = useRef(new THREE.Vector2(0, 0));
  const smoothStrength = useRef(0);
  const waveAge = useRef(10);
  const waveActive = useRef(0);
  const emergeProgress = useRef(emerged ? 1 : 0.25);

  const cols = isMobile ? 10 : 16;
  const rows = isMobile ? 11 : 13;
  const count = cols * rows;

  const geometry = useMemo(() => {
    const baseGeo = buildHexPanelGeometry();
    const centers = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const tones = new Float32Array(count);

    const spacingX = 0.96;
    const spacingY = 0.84;
    const offsetX = ((cols - 1) * spacingX) / 2;
    const offsetY = ((rows - 1) * spacingY) / 2;

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * spacingX - offsetX + (r % 2 === 1 ? spacingX * 0.5 : 0);
        const y = r * spacingY - offsetY;
        const hash = Math.abs(Math.sin(r * 12.9898 + c * 78.233) * 43758.5453) % 1;

        centers[idx * 3] = x;
        centers[idx * 3 + 1] = y;
        centers[idx * 3 + 2] = (hash - 0.5) * 0.08;
        phases[idx] = hash * Math.PI * 2;
        tones[idx] = hash;
        idx++;
      }
    }

    baseGeo.setAttribute("aCenter", new THREE.InstancedBufferAttribute(centers, 3));
    baseGeo.setAttribute("aPhase", new THREE.InstancedBufferAttribute(phases, 1));
    baseGeo.setAttribute("aTone", new THREE.InstancedBufferAttribute(tones, 1));
    return baseGeo;
  }, [cols, rows, count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerStrength: { value: 0 },
      uWaveOrigin: { value: new THREE.Vector2(0, 0) },
      uWaveAge: { value: 10 },
      uWaveActive: { value: 0 },
      uCameraPos: { value: new THREE.Vector3(0, 0, 10) },
      uEmerge: { value: 0.25 },
    }),
    [],
  );

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const identity = new THREE.Matrix4();
    for (let i = 0; i < count; i++) {
      mesh.setMatrixAt(i, identity);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, geometry]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, rawDt) => {
    if (!active) return;
    const mat = matRef.current;
    if (!mat) return;
    const dt = Math.min(rawDt, 0.05);
    const u = mat.uniforms;
    u.uTime.value += dt;

    // Smooth opening emergence
    const targetEmerge = emerged ? 1 : 0.25;
    emergeProgress.current += (targetEmerge - emergeProgress.current) * (1 - Math.exp(-dt * 4.5));
    u.uEmerge.value = emergeProgress.current;

    // Convert normalized pointer (-1..1) to world coordinates on z=0 plane
    const ptr = pointerRef.current;
    const targetX = (ptr.nx * viewport.width) / 2;
    const targetY = (ptr.ny * viewport.height) / 2;

    const kPos = 1 - Math.exp(-dt * 11);
    smoothPointer.current.x += (targetX - smoothPointer.current.x) * kPos;
    smoothPointer.current.y += (targetY - smoothPointer.current.y) * kPos;
    (u.uPointer.value as THREE.Vector2).copy(smoothPointer.current);

    const kStr = 1 - Math.exp(-dt * (ptr.active ? 9 : 3.2));
    smoothStrength.current += ((ptr.active ? 1 : 0) - smoothStrength.current) * kStr;
    u.uPointerStrength.value = smoothStrength.current;

    // Propagating localized copper wave on click / tap
    if (ptr.waveTrigger !== lastWaveId.current) {
      lastWaveId.current = ptr.waveTrigger;
      (u.uWaveOrigin.value as THREE.Vector2).set(
        (ptr.waveNx * viewport.width) / 2,
        (ptr.waveNy * viewport.height) / 2,
      );
      waveAge.current = 0;
      waveActive.current = 1;
    }

    if (waveActive.current > 0) {
      waveAge.current += dt;
      if (waveAge.current > 2.4) {
        waveActive.current = 0;
      }
    }
    u.uWaveAge.value = waveAge.current;
    u.uWaveActive.value = waveActive.current;
    (u.uCameraPos.value as THREE.Vector3).copy(camera.position);
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, count]} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={kineticVertexShader}
        fragmentShader={kineticFragmentShader}
        transparent
        uniforms={uniforms}
      />
    </instancedMesh>
  );
}

function ContextWatcher({ onFail }: { onFail: () => void }) {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const el = gl.domElement;
    const lost = (e: Event) => {
      e.preventDefault();
      onFail();
    };
    el.addEventListener("webglcontextlost", lost);
    return () => el.removeEventListener("webglcontextlost", lost);
  }, [gl, onFail]);
  return null;
}

export default function KineticCanvas({ active, isMobile, emerged, pointerRef, onReady, onFail }: CanvasProps) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={isMobile ? [1, 1.5] : [1, 1.75]}
      camera={{ fov: 38, near: 0.5, far: 40, position: [0, 0, isMobile ? 8.2 : 9.4] }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: true,
      }}
      onCreated={() => onReady()}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      aria-hidden="true"
    >
      <KineticField active={active} isMobile={isMobile} emerged={emerged} pointerRef={pointerRef} />
      <ContextWatcher onFail={onFail} />
    </Canvas>
  );
}
