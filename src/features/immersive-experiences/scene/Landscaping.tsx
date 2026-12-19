"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ArchitecturalMaterialSet } from "./ArchitecturalMaterials";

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

export function Landscaping({
  materials,
  glowRef,
}: {
  materials: ArchitecturalMaterialSet;
  glowRef: React.MutableRefObject<number>;
}) {
  const crownsRef = useRef<THREE.InstancedMesh>(null);
  const trunksRef = useRef<THREE.InstancedMesh>(null);
  const bollardMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const waterMeshRef = useRef<THREE.Mesh>(null);

  const treeSpots = useMemo(() => {
    const r = rng(7);
    const list: Array<[number, number, number, number]> = [];
    for (let x = -17; x <= 17; x += 3.5) list.push([x + (r() - 0.5) * 0.6, 0, 9.5 + r() * 0.6, 0.85 + r() * 0.5]);
    for (let x = -16; x <= 16; x += 4.6) list.push([x + (r() - 0.5) * 0.6, 0, -9.4 - r() * 0.8, 0.9 + r() * 0.45]);
    for (const z of [-6, -1, 4]) {
      list.push([-13.8 - r() * 0.6, 0, z, 0.9 + r() * 0.4]);
      list.push([13.8 + r() * 0.6, 0, z, 0.9 + r() * 0.4]);
    }
    // Courtyard / podium trees
    list.push(
      [-9.2, 1.4, 5.8, 0.72],
      [-7.6, 1.4, 6.6, 0.66],
      [1.8, 1.4, 6.4, 0.7],
      [4.2, 1.4, 6.2, 0.65],
      [8.6, 1.4, 6.6, 0.74],
    );
    return list;
  }, []);

  useLayoutEffect(() => {
    const crowns = crownsRef.current;
    const trunks = trunksRef.current;
    if (!crowns || !trunks) return;
    const o = new THREE.Object3D();
    treeSpots.forEach(([x, y, z, s], i) => {
      o.position.set(x, y + 0.45 * s, z);
      o.scale.set(s, s, s);
      o.updateMatrix();
      trunks.setMatrixAt(i, o.matrix);

      o.position.set(x, y + 1.35 * s, z);
      o.scale.set(s, s * 1.15, s);
      o.updateMatrix();
      crowns.setMatrixAt(i, o.matrix);
    });
    trunks.instanceMatrix.needsUpdate = true;
    crowns.instanceMatrix.needsUpdate = true;
  }, [treeSpots]);

  useFrame((_, dt) => {
    // Gentle water shimmer & practical bollard glow when scene renders
    const wm = waterMeshRef.current?.material;
    if (wm instanceof THREE.MeshStandardMaterial && wm.bumpMap) {
      wm.bumpMap.offset.x = (wm.bumpMap.offset.x + dt * 0.04) % 1;
      wm.bumpMap.offset.y = (wm.bumpMap.offset.y + dt * 0.025) % 1;
    }
    if (bollardMatRef.current) {
      bollardMatRef.current.emissiveIntensity = 0.12 + glowRef.current * 1.1;
    }
  });

  return (
    <group>
      {/* Ground plane & subtle site grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[140, 48]} />
        <meshStandardMaterial color="#1B1D1B" roughness={1} />
      </mesh>
      <gridHelper args={[160, 80, "#2E302C", "#222421"]} position={[0, 0.01, 0]} />
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[42, 0.12, 24]} />
        <meshStandardMaterial color="#252724" roughness={0.95} />
      </mesh>

      {/* Street approach + curbing + crosswalk */}
      <mesh position={[0, 0.03, 14.5]} receiveShadow>
        <boxGeometry args={[80, 0.06, 4.6]} />
        <meshStandardMaterial color="#161715" roughness={1} />
      </mesh>
      <mesh position={[0, 0.07, 14.5]}>
        <boxGeometry args={[80, 0.01, 0.08]} />
        <meshBasicMaterial color="#62645F" />
      </mesh>
      {[-1.2, -0.4, 0.4, 1.2].map((dx) => (
        <mesh key={dx} position={[5.5 + dx, 0.07, 14.5]}>
          <boxGeometry args={[0.35, 0.01, 3.2]} />
          <meshBasicMaterial color="#C9C7C0" />
        </mesh>
      ))}

      {/* Landscaped stone podium & stepped terrace */}
      <mesh position={[0, 0.72, 0.5]} castShadow receiveShadow material={materials.podiumStone}>
        <boxGeometry args={[25.4, 1.24, 14.4]} />
      </mesh>
      <mesh position={[0, 1.37, 0.5]} castShadow receiveShadow material={materials.walkwayStone}>
        <boxGeometry args={[25.8, 0.12, 14.8]} />
      </mesh>
      {/* Bronze podium fascia trim */}
      <mesh position={[0, 1.44, 7.92]} material={materials.bronze}>
        <boxGeometry args={[25.8, 0.06, 0.06]} />
      </mesh>

      {/* Double-height glazed arrival lobby */}
      <mesh position={[5.5, 2.0, 5.2]} material={materials.lobbyGlass}>
        <boxGeometry args={[5.4, 1.2, 3.8]} />
      </mesh>
      <mesh position={[5.5, 1.9, 5.2]}>
        <boxGeometry args={[3.6, 0.75, 2.4]} />
        <meshStandardMaterial ref={bollardMatRef} color="#F2D7AD" emissive="#F5C98E" emissiveIntensity={0.2} roughness={0.4} />
      </mesh>

      {/* Arrival entrance canopy */}
      <mesh position={[5.5, 2.65, 7.6]} castShadow receiveShadow material={materials.slab}>
        <boxGeometry args={[5.4, 0.16, 2.6]} />
      </mesh>
      <mesh position={[5.5, 2.56, 8.9]} material={materials.bronze}>
        <boxGeometry args={[5.4, 0.06, 0.06]} />
      </mesh>
      {[3.1, 7.9].map((x) => (
        <mesh key={x} position={[x, 2.0, 7.6]} castShadow material={materials.bronze}>
          <boxGeometry args={[0.16, 1.25, 0.16]} />
        </mesh>
      ))}

      {/* Reflecting pool + stone deck + poolside lounge benches */}
      <mesh ref={waterMeshRef} position={[-3.2, 1.44, 4.4]} material={materials.water}>
        <boxGeometry args={[8.4, 0.05, 3.2]} />
      </mesh>
      <mesh position={[-3.2, 1.42, 4.4]} receiveShadow material={materials.walkwayStone}>
        <boxGeometry args={[9.6, 0.04, 4.2]} />
      </mesh>
      {[-5.6, -3.2, -0.8].map((bx) => (
        <mesh key={bx} position={[bx, 1.54, 1.9]} castShadow material={materials.podiumStone}>
          <boxGeometry args={[1.3, 0.16, 0.55]} />
        </mesh>
      ))}

      {/* Warm landscape bollards along the walkway */}
      {[-10, -5, 0, 2.6, 8.4, 11].map((bx) => (
        <mesh key={bx} position={[bx, 1.62, 7.4]}>
          <cylinderGeometry args={[0.07, 0.09, 0.42, 8]} />
          <meshStandardMaterial color="#F2D7AD" emissive="#F5C98E" emissiveIntensity={0.45} roughness={0.4} />
        </mesh>
      ))}

      {/* Multi-tiered organic trees */}
      <instancedMesh ref={trunksRef} args={[undefined, undefined, treeSpots.length]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.9, 6]} />
        <meshStandardMaterial color="#4A3F35" roughness={0.95} />
      </instancedMesh>
      <instancedMesh ref={crownsRef} args={[undefined, undefined, treeSpots.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.68, 0]} />
        <meshStandardMaterial color="#3E564B" roughness={0.92} flatShading />
      </instancedMesh>
    </group>
  );
}
