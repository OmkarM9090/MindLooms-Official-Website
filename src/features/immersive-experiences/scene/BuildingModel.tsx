"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ArchitecturalMaterialSet } from "./ArchitecturalMaterials";
import type { FloorBand } from "../config/camera-presets";

const FLOOR_H = 0.56;

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type TowerProps = {
  position: [number, number, number];
  size: number;
  floors: number;
  seed: number;
  materials: ArchitecturalMaterialSet;
  glowRef: React.MutableRefObject<number>;
  scrollProgress: React.MutableRefObject<number>;
  selectedFloor?: FloorBand | null;
};

export function ArchitecturalTower({
  position,
  size,
  floors,
  seed,
  materials,
  glowRef,
  scrollProgress,
  selectedFloor,
}: TowerProps) {
  const slabsRef = useRef<THREE.InstancedMesh>(null);
  const mullionsRef = useRef<THREE.InstancedMesh>(null);
  const panesRef = useRef<THREE.InstancedMesh>(null);
  const glassRailsRef = useRef<THREE.InstancedMesh>(null);
  const solidGroupRef = useRef<THREE.Group>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const paneMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const height = floors * FLOOR_H;
  const balconyCount = Math.floor(floors / 3) * 2;

  // Per-pane lit mask (1 = warm inhabited unit, 0.25 = cool dim glass, 0 = unlit)
  const paneWeights = useMemo(() => {
    const r = rng(seed);
    const arr = new Float32Array(floors * 8);
    for (let i = 0; i < arr.length; i++) {
      const t = r();
      arr[i] = t < 0.28 ? 1.0 : t < 0.42 ? 0.35 : 0.04;
    }
    return arr;
  }, [floors, seed]);

  useLayoutEffect(() => {
    const slabs = slabsRef.current;
    const mullions = mullionsRef.current;
    const panes = panesRef.current;
    const rails = glassRailsRef.current;
    if (!slabs || !mullions || !panes || !rails) return;

    const o = new THREE.Object3D();
    const c = new THREE.Color();

    // 1. Floor slabs
    for (let f = 0; f < floors; f++) {
      o.position.set(0, f * FLOOR_H + 0.03, 0);
      o.rotation.set(0, 0, 0);
      o.scale.set(size + 0.36, 0.075, size + 0.36);
      o.updateMatrix();
      slabs.setMatrixAt(f, o.matrix);
    }

    // 2. Window bays + vertical bronze mullions
    let pIdx = 0;
    let mIdx = 0;
    for (let f = 0; f < floors; f++) {
      for (let face = 0; face < 4; face++) {
        const a = (face * Math.PI) / 2;
        const d = size / 2 + 0.01;
        for (const side of [-1, 1]) {
          const off = side * size * 0.22;
          o.position.set(Math.sin(a) * d + Math.cos(a) * off, f * FLOOR_H + FLOOR_H * 0.52, Math.cos(a) * d - Math.sin(a) * off);
          o.rotation.set(0, a, 0);
          o.scale.set(size * 0.34, FLOOR_H * 0.62, 0.04);
          o.updateMatrix();
          panes.setMatrixAt(pIdx, o.matrix);

          const w = paneWeights[pIdx];
          c.set(w > 0.8 ? "#FFE1B5" : w > 0.2 ? "#C8D8D8" : "#1F262A");
          panes.setColorAt(pIdx, c);
          pIdx++;
        }

        // Center + flanking mullions per face
        for (const mOff of [-size * 0.41, 0, size * 0.41]) {
          o.position.set(
            Math.sin(a) * (d + 0.03) + Math.cos(a) * mOff,
            f * FLOOR_H + FLOOR_H * 0.52,
            Math.cos(a) * (d + 0.03) - Math.sin(a) * mOff,
          );
          o.rotation.set(0, a, 0);
          o.scale.set(0.055, FLOOR_H * 0.72, 0.06);
          o.updateMatrix();
          mullions.setMatrixAt(mIdx++, o.matrix);
        }
      }
    }

    // 3. Cantilevered glass balcony railings on every 3rd floor (front & right faces)
    let rIdx = 0;
    for (let f = 2; f < floors; f += 3) {
      for (const face of [0, 1]) {
        if (rIdx >= balconyCount) break;
        const a = (face * Math.PI) / 2;
        const d = size / 2 + 0.42;
        o.position.set(Math.sin(a) * d, f * FLOOR_H + 0.22, Math.cos(a) * d);
        o.rotation.set(0, a, 0);
        o.scale.set(size * 0.72, 0.26, 0.04);
        o.updateMatrix();
        rails.setMatrixAt(rIdx++, o.matrix);
      }
    }

    slabs.instanceMatrix.needsUpdate = true;
    mullions.instanceMatrix.needsUpdate = true;
    panes.instanceMatrix.needsUpdate = true;
    rails.instanceMatrix.needsUpdate = true;
    if (panes.instanceColor) panes.instanceColor.needsUpdate = true;
  }, [floors, size, balconyCount, paneWeights]);

  useFrame(() => {
    // Update window emissive intensity with Day / Golden Hour / Night transitions
    if (paneMatRef.current) {
      paneMatRef.current.emissiveIntensity = 0.08 + glowRef.current * 0.85;
    }

    // Signature Act 01 (0–14% scroll): Blueprint wireframe cross-fades into solid architecture
    const p = scrollProgress.current;
    const blueprintFade = 1 - THREE.MathUtils.smoothstep(p, 0.03, 0.14);
    if (wireMatRef.current) {
      wireMatRef.current.opacity = blueprintFade * 0.65;
    }
    if (wireRef.current) {
      wireRef.current.visible = blueprintFade > 0.02;
    }
    if (solidGroupRef.current) {
      solidGroupRef.current.scale.y = THREE.MathUtils.lerp(1, 0.992, blueprintFade);
    }
  });

  const colOffset = size / 2 - 0.12;
  const bandHeight = selectedFloor ? Math.min(height, selectedFloor.yEnd - position[1]) - Math.max(0, selectedFloor.yStart - position[1]) : 0;
  const bandCenterY = selectedFloor
    ? (Math.min(height, selectedFloor.yEnd - position[1]) + Math.max(0, selectedFloor.yStart - position[1])) / 2
    : 0;

  return (
    <group position={position}>
      {/* Blueprint wireframe envelope (Act 01 signature transition) */}
      <mesh ref={wireRef} position={[0, height / 2, 0]}>
        <boxGeometry args={[size + 0.45, height + 0.15, size + 0.45, 4, Math.max(4, Math.floor(floors / 2)), 4]} />
        <meshBasicMaterial ref={wireMatRef} color="#C48A67" wireframe transparent opacity={0} />
      </mesh>

      <group ref={solidGroupRef}>
        {/* Main structural core */}
        <mesh position={[0, height / 2, 0]} castShadow receiveShadow material={materials.limestone}>
          <boxGeometry args={[size, height, size]} />
        </mesh>

        {/* Articulated corner structural piers */}
        {[
          [-colOffset, -colOffset],
          [colOffset, -colOffset],
          [-colOffset, colOffset],
          [colOffset, colOffset],
        ].map(([cx, cz], idx) => (
          <mesh key={idx} position={[cx, height / 2, cz]} castShadow receiveShadow material={materials.slab}>
            <boxGeometry args={[0.42, height + 0.08, 0.42]} />
          </mesh>
        ))}

        {/* Instanced slabs, mullions, glass panes, and balcony railings */}
        <instancedMesh ref={slabsRef} args={[undefined, undefined, floors]} castShadow receiveShadow material={materials.slab}>
          <boxGeometry args={[1, 1, 1]} />
        </instancedMesh>
        <instancedMesh ref={mullionsRef} args={[undefined, undefined, floors * 12]} material={materials.bronze}>
          <boxGeometry args={[1, 1, 1]} />
        </instancedMesh>
        <instancedMesh ref={panesRef} args={[undefined, undefined, floors * 8]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            ref={paneMatRef}
            color="#2A3439"
            roughness={0.16}
            metalness={0.65}
            emissive="#F5C98E"
            emissiveIntensity={0.12}
          />
        </instancedMesh>
        <instancedMesh ref={glassRailsRef} args={[undefined, undefined, Math.max(1, balconyCount)]} material={materials.balconyGlass}>
          <boxGeometry args={[1, 1, 1]} />
        </instancedMesh>

        {/* Rooftop crown: parapet + mechanical penthouse + champagne pergola louvers */}
        <mesh position={[0, height + 0.06, 0]} castShadow receiveShadow material={materials.slab}>
          <boxGeometry args={[size + 0.4, 0.14, size + 0.4]} />
        </mesh>
        <mesh position={[0, height + 0.45, 0]} castShadow receiveShadow material={materials.limestone}>
          <boxGeometry args={[size * 0.52, 0.65, size * 0.52]} />
        </mesh>
        {[-0.32, -0.16, 0, 0.16, 0.32].map((f, i) => (
          <mesh key={i} position={[0, height + 0.85, f * size]} material={materials.bronze}>
            <boxGeometry args={[size * 0.78, 0.06, 0.08]} />
          </mesh>
        ))}

        {/* Selected floor band highlight (subtle warm copper frame) */}
        {selectedFloor && bandHeight > 0.4 && (
          <mesh position={[0, bandCenterY, 0]}>
            <boxGeometry args={[size + 0.52, bandHeight, size + 0.52]} />
            <meshBasicMaterial color="#C48A67" wireframe transparent opacity={0.55} />
          </mesh>
        )}
      </group>
    </group>
  );
}
