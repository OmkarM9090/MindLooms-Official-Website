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

/**
 * High-detail luxury residential tower featuring travertine piers, warm teak balcony
 * soffits, sculpted aluminum-bronze privacy fins, full-height reflective curtain glazing,
 * split lit vs unlit recessed apartments for true nocturnal contrast, and crown sky lounge.
 */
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
  const soffitsRef = useRef<THREE.InstancedMesh>(null);
  const mullionsRef = useRef<THREE.InstancedMesh>(null);
  const finsRef = useRef<THREE.InstancedMesh>(null);
  const litInteriorsRef = useRef<THREE.InstancedMesh>(null);
  const dimInteriorsRef = useRef<THREE.InstancedMesh>(null);
  const panesRef = useRef<THREE.InstancedMesh>(null);
  const glassRailsRef = useRef<THREE.InstancedMesh>(null);
  const plantersRef = useRef<THREE.InstancedMesh>(null);
  const solidGroupRef = useRef<THREE.Group>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const litMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const crownGlowMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const wireMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const height = floors * FLOOR_H;
  const deckFloors = useMemo(() => {
    const arr: number[] = [];
    for (let f = 1; f < floors; f += 2) arr.push(f);
    return arr;
  }, [floors]);
  const balconyCount = deckFloors.length * 4;
  const finCount = floors * 16;

  // Deterministic split into inhabited glowing suites vs quiet dark nocturnal suites
  const { isLitBay, litCount, dimCount } = useMemo(() => {
    const r = rng(seed);
    const flags = new Uint8Array(floors * 12);
    let lit = 0;
    let dim = 0;
    for (let i = 0; i < flags.length; i++) {
      if (r() < 0.36) {
        flags[i] = 1;
        lit++;
      } else {
        flags[i] = 0;
        dim++;
      }
    }
    return { isLitBay: flags, litCount: Math.max(1, lit), dimCount: Math.max(1, dim) };
  }, [floors, seed]);

  useLayoutEffect(() => {
    const slabs = slabsRef.current;
    const soffits = soffitsRef.current;
    const mullions = mullionsRef.current;
    const fins = finsRef.current;
    const litMesh = litInteriorsRef.current;
    const dimMesh = dimInteriorsRef.current;
    const panes = panesRef.current;
    const rails = glassRailsRef.current;
    const planters = plantersRef.current;
    if (!slabs || !soffits || !mullions || !fins || !litMesh || !dimMesh || !panes || !rails || !planters) return;

    const o = new THREE.Object3D();

    for (let f = 0; f < floors; f++) {
      const hasDeck = f % 2 === 1;
      const deckW = size + (hasDeck ? 0.84 : 0.36);
      o.position.set(0, f * FLOOR_H + 0.035, 0);
      o.rotation.set(0, 0, 0);
      o.scale.set(deckW, 0.082, deckW);
      o.updateMatrix();
      slabs.setMatrixAt(f, o.matrix);

      o.position.set(0, f * FLOOR_H - 0.008, 0);
      o.scale.set(deckW - 0.14, 0.018, deckW - 0.14);
      o.updateMatrix();
      soffits.setMatrixAt(f, o.matrix);
    }

    let pIdx = 0;
    let litIdx = 0;
    let dimIdx = 0;
    let mIdx = 0;
    let fIdx = 0;
    for (let f = 0; f < floors; f++) {
      for (let face = 0; face < 4; face++) {
        const a = (face * Math.PI) / 2;
        const sinA = Math.sin(a);
        const cosA = Math.cos(a);
        const glassDist = size / 2 - 0.12;
        const innerDist = size / 2 - 0.22;

        for (const col of [-1, 0, 1]) {
          const off = col * size * 0.27;
          const bayW = size * 0.23;

          o.position.set(
            sinA * innerDist + cosA * off,
            f * FLOOR_H + FLOOR_H * 0.51,
            cosA * innerDist - sinA * off,
          );
          o.rotation.set(0, a, 0);
          o.scale.set(bayW, FLOOR_H * 0.72, 0.08);
          o.updateMatrix();

          if (isLitBay[pIdx] === 1) litMesh.setMatrixAt(litIdx++, o.matrix);
          else dimMesh.setMatrixAt(dimIdx++, o.matrix);

          o.position.set(
            sinA * glassDist + cosA * off,
            f * FLOOR_H + FLOOR_H * 0.51,
            cosA * glassDist - sinA * off,
          );
          o.scale.set(bayW + 0.02, FLOOR_H * 0.78, 0.03);
          o.updateMatrix();
          panes.setMatrixAt(pIdx, o.matrix);
          pIdx++;
        }

        for (const mOff of [-size * 0.4, -size * 0.135, size * 0.135, size * 0.4]) {
          o.position.set(
            sinA * (glassDist + 0.04) + cosA * mOff,
            f * FLOOR_H + FLOOR_H * 0.51,
            cosA * (glassDist + 0.04) - sinA * mOff,
          );
          o.rotation.set(0, a, 0);
          o.scale.set(0.055, FLOOR_H * 0.82, 0.07);
          o.updateMatrix();
          mullions.setMatrixAt(mIdx++, o.matrix);

          o.position.set(
            sinA * (glassDist + 0.16) + cosA * mOff,
            f * FLOOR_H + FLOOR_H * 0.51,
            cosA * (glassDist + 0.16) - sinA * mOff,
          );
          o.scale.set(0.04, FLOOR_H * 0.84, 0.18);
          o.updateMatrix();
          fins.setMatrixAt(fIdx++, o.matrix);
        }
      }
    }

    let rIdx = 0;
    let plIdx = 0;
    for (const f of deckFloors) {
      for (let face = 0; face < 4; face++) {
        const a = (face * Math.PI) / 2;
        const d = size / 2 + 0.39;
        o.position.set(Math.sin(a) * d, f * FLOOR_H + 0.19, Math.cos(a) * d);
        o.rotation.set(0, a, 0);
        o.scale.set(size * 0.78, 0.23, 0.035);
        o.updateMatrix();
        rails.setMatrixAt(rIdx++, o.matrix);
      }

      if (plIdx < Math.floor(deckFloors.length / 2) * 2) {
        for (const corner of [
          [-size * 0.44, size * 0.44],
          [size * 0.44, size * 0.44],
        ]) {
          if (plIdx >= Math.floor(deckFloors.length / 2) * 2) break;
          o.position.set(corner[0], f * FLOOR_H + 0.2, corner[1]);
          o.rotation.set(0, f * 0.7, 0);
          o.scale.set(0.45, 0.28, 0.45);
          o.updateMatrix();
          planters.setMatrixAt(plIdx++, o.matrix);
        }
      }
    }

    slabs.instanceMatrix.needsUpdate = true;
    soffits.instanceMatrix.needsUpdate = true;
    mullions.instanceMatrix.needsUpdate = true;
    fins.instanceMatrix.needsUpdate = true;
    litMesh.instanceMatrix.needsUpdate = true;
    dimMesh.instanceMatrix.needsUpdate = true;
    panes.instanceMatrix.needsUpdate = true;
    rails.instanceMatrix.needsUpdate = true;
    planters.instanceMatrix.needsUpdate = true;
  }, [floors, size, deckFloors, isLitBay]);

  useFrame(() => {
    if (litMatRef.current) {
      litMatRef.current.emissiveIntensity = 0.04 + glowRef.current * 2.85;
    }
    if (crownGlowMatRef.current) {
      crownGlowMatRef.current.emissiveIntensity = 0.12 + glowRef.current * 1.45;
    }

    const p = scrollProgress.current;
    const blueprintFade = 1 - THREE.MathUtils.smoothstep(p, 0.03, 0.14);
    if (wireMatRef.current) wireMatRef.current.opacity = blueprintFade * 0.2;
    if (wireRef.current) wireRef.current.visible = blueprintFade > 0.02;
    if (solidGroupRef.current) {
      solidGroupRef.current.scale.y = THREE.MathUtils.lerp(1, 0.992, blueprintFade);
    }
  });

  const colOffset = size / 2 - 0.18;
  const bandHeight = selectedFloor
    ? Math.min(height, selectedFloor.yEnd - position[1]) - Math.max(0, selectedFloor.yStart - position[1])
    : 0;
  const bandCenterY = selectedFloor
    ? (Math.min(height, selectedFloor.yEnd - position[1]) + Math.max(0, selectedFloor.yStart - position[1])) / 2
    : 0;

  return (
    <group position={position}>
      <mesh ref={wireRef} position={[0, height / 2, 0]}>
        <boxGeometry args={[size + 0.95, height + 0.2, size + 0.95, 4, Math.max(4, Math.floor(floors / 2)), 4]} />
        <meshBasicMaterial ref={wireMatRef} color="#C48A67" wireframe transparent opacity={0} />
      </mesh>

      <group ref={solidGroupRef}>
        <mesh position={[0, height / 2, 0]} castShadow receiveShadow material={materials.limestone}>
          <boxGeometry args={[size - 0.56, height, size - 0.56]} />
        </mesh>

        {[
          [-colOffset, -colOffset],
          [colOffset, -colOffset],
          [-colOffset, colOffset],
          [colOffset, colOffset],
        ].map(([cx, cz], idx) => (
          <mesh key={idx} position={[cx, height / 2, cz]} castShadow receiveShadow material={materials.limestone}>
            <boxGeometry args={[0.56, height + 0.08, 0.56]} />
          </mesh>
        ))}

        <instancedMesh ref={slabsRef} args={[undefined, undefined, floors]} castShadow receiveShadow material={materials.slab}>
          <boxGeometry args={[1, 1, 1]} />
        </instancedMesh>
        <instancedMesh ref={soffitsRef} args={[undefined, undefined, floors]} material={materials.soffitWood}>
          <boxGeometry args={[1, 1, 1]} />
        </instancedMesh>

        {/* Bright inhabited suites (warm golden glow at Golden/Night) */}
        <instancedMesh ref={litInteriorsRef} args={[undefined, undefined, litCount]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            ref={litMatRef}
            color="#3D464A"
            roughness={0.75}
            emissive="#FFA94D"
            emissiveIntensity={0.04}
          />
        </instancedMesh>

        {/* Quiet nocturnal suites (deep slate interior depth) */}
        <instancedMesh ref={dimInteriorsRef} args={[undefined, undefined, dimCount]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#181F24" roughness={0.85} />
        </instancedMesh>

        <instancedMesh ref={panesRef} args={[undefined, undefined, floors * 12]} material={materials.curtainGlass}>
          <boxGeometry args={[1, 1, 1]} />
        </instancedMesh>

        <instancedMesh ref={mullionsRef} args={[undefined, undefined, floors * 16]} material={materials.bronze}>
          <boxGeometry args={[1, 1, 1]} />
        </instancedMesh>
        <instancedMesh ref={finsRef} args={[undefined, undefined, finCount]} material={materials.darkMetal}>
          <boxGeometry args={[1, 1, 1]} />
        </instancedMesh>

        <instancedMesh ref={glassRailsRef} args={[undefined, undefined, Math.max(1, balconyCount)]} material={materials.balconyGlass}>
          <boxGeometry args={[1, 1, 1]} />
        </instancedMesh>
        <instancedMesh
          ref={plantersRef}
          args={[undefined, undefined, Math.max(1, Math.floor(deckFloors.length / 2) * 2)]}
        >
          <sphereGeometry args={[0.48, 10, 7]} />
          <meshStandardMaterial color="#375438" roughness={0.9} />
        </instancedMesh>

        <mesh position={[0, height + 0.08, 0]} castShadow receiveShadow material={materials.slab}>
          <boxGeometry args={[size + 0.72, 0.18, size + 0.72]} />
        </mesh>
        <mesh position={[0, height + 0.18, 0]} material={materials.walkwayStone}>
          <boxGeometry args={[size - 0.1, 0.04, size - 0.1]} />
        </mesh>
        <mesh position={[0, height + 0.56, 0]} castShadow receiveShadow material={materials.limestone}>
          <boxGeometry args={[size * 0.52, 0.76, size * 0.52]} />
        </mesh>
        <mesh position={[0, height + 0.74, 0]}>
          <boxGeometry args={[size * 0.54, 0.14, size * 0.54]} />
          <meshStandardMaterial ref={crownGlowMatRef} color="#E9D6BD" emissive="#FFC982" emissiveIntensity={0.25} roughness={0.4} />
        </mesh>
        <mesh position={[0, height + 1.06, 0]} castShadow material={materials.bronze}>
          <boxGeometry args={[size * 0.88, 0.06, size * 0.88]} />
        </mesh>
        {[-0.3, -0.15, 0, 0.15, 0.3].map((f, i) => (
          <mesh key={i} position={[0, height + 1.02, f * size]} material={materials.soffitWood}>
            <boxGeometry args={[size * 0.82, 0.05, 0.12]} />
          </mesh>
        ))}

        {selectedFloor && bandHeight > 0.4 && (
          <mesh position={[0, bandCenterY, 0]}>
            <boxGeometry args={[size + 0.96, bandHeight, size + 0.96]} />
            <meshBasicMaterial color="#C48A67" wireframe transparent opacity={0.55} />
          </mesh>
        )}
      </group>
    </group>
  );
}
