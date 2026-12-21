"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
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

/** Lightweight organic canopy mesh (8x6 segments = ~64 tris/lobe instead of 192). */
function createOrganicCanopyGeometry() {
  const geo = new THREE.SphereGeometry(0.66, 8, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const n = 1 + 0.14 * Math.sin(x * 5.0 + y * 3.5) * Math.cos(z * 4.7 - y * 2.0);
    pos.setXYZ(i, x * n, y * n * 0.86, z * n);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Gracefully curved botanical palm frond blade tapering from stem to arched tip. */
function createCurvedPalmFrondGeometry() {
  const segs = 5;
  const length = 1.65;
  const width = 0.34;
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const x = t * length;
    const y = 0.24 * Math.sin(t * Math.PI * 0.72) - 0.62 * t * t;
    const halfW = width * Math.sin(Math.pow(t, 0.58) * Math.PI) * 0.5 + 0.015;
    const vSag = -0.055 * (1 - t);
    positions.push(x, y + vSag, -halfW);
    positions.push(x, y + 0.03, 0);
    positions.push(x, y + vSag, halfW);
  }

  for (let i = 0; i < segs; i++) {
    const a = i * 3;
    const b = a + 3;
    indices.push(a, a + 1, b, a + 1, b + 1, b);
    indices.push(a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * High-performance ArchViz landscaping: textured urban surrounding cityscape with rooftop caps,
 * rich botanical tree clusters with baked soft ground contact shadows (zero shadow-pass bloat),
 * Royal Palms in planted pits, continuous boulevard, and infinity pool courtyard.
 */
export function Landscaping({
  materials,
  glowRef,
}: {
  materials: ArchitecturalMaterialSet;
  glowRef: React.MutableRefObject<number>;
}) {
  const trunksRef = useRef<THREE.InstancedMesh>(null);
  const foliageRef = useRef<THREE.InstancedMesh>(null);
  const treeShadowsRef = useRef<THREE.InstancedMesh>(null);
  const palmTrunksRef = useRef<THREE.InstancedMesh>(null);
  const palmFrondsRef = useRef<THREE.InstancedMesh>(null);
  const hedgesRef = useRef<THREE.InstancedMesh>(null);
  const contextRef = useRef<THREE.InstancedMesh>(null);
  const contextRoofsRef = useRef<THREE.InstancedMesh>(null);
  const bollardsRef = useRef<THREE.InstancedMesh>(null);
  const bollardTopsRef = useRef<THREE.InstancedMesh>(null);
  const lampBulbsRef = useRef<THREE.InstancedMesh>(null);
  const bollardMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const lobbyGlowMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const lampBulbMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const waterMeshRef = useRef<THREE.Mesh>(null);

  const canopyGeo = useMemo(() => createOrganicCanopyGeometry(), []);
  const frondGeo = useMemo(() => createCurvedPalmFrondGeometry(), []);

  useEffect(() => {
    return () => {
      canopyGeo.dispose();
      frondGeo.dispose();
    };
  }, [canopyGeo, frondGeo]);

  const bollardSpots = useMemo(() => [-10.4, -6.4, -2.2, 1.6, 8.8, 11.4], []);

  const { treeSpots, canopyClusters, palmSpots, hedgeSpots, contextBlocks, streetLamps } = useMemo(() => {
    const r = rng(17);
    const trees: Array<[number, number, number, number]> = [];
    const clusters: Array<{ x: number; y: number; z: number; sx: number; sy: number; sz: number; ry: number; shade: number }> = [];

    for (let x = -22; x <= 22; x += 4.4) trees.push([x + (r() - 0.5) * 0.9, 0, 9.8 + r() * 0.8, 0.95 + r() * 0.55]);
    for (let x = -20; x <= 20; x += 5.2) trees.push([x + (r() - 0.5) * 1.1, 0, -9.8 - r() * 1.2, 1.0 + r() * 0.6]);
    for (const z of [-7, -2, 3, 7]) {
      trees.push([-15.2 - r() * 1.4, 0, z, 0.95 + r() * 0.5]);
      trees.push([15.2 + r() * 1.4, 0, z, 0.95 + r() * 0.5]);
    }
    for (let x = -28; x <= 28; x += 7.5) trees.push([x + (r() - 0.5) * 1.2, 0, 18.6 + r() * 0.7, 1.05 + r() * 0.5]);

    trees.push(
      [-9.8, 1.42, 6.2, 0.68],
      [-8.8, 1.42, 1.4, 0.74],
      [1.8, 1.42, 6.4, 0.64],
      [10.2, 1.42, 6.2, 0.7],
      [11.0, 1.42, -1.6, 0.74],
    );

    // 4 sculpted rich clusters per tree (low vertex overhead, full visual volume)
    trees.forEach(([tx, ty, tz, s]) => {
      const lobes = [
        [0, 1.66, 0, 0.92, 0.72, 0.92],
        [-0.45, 1.44, 0.28, 0.76, 0.64, 0.74],
        [0.46, 1.48, -0.22, 0.78, 0.62, 0.76],
        [0.14, 1.4, 0.44, 0.7, 0.58, 0.7],
      ];
      for (const [lx, ly, lz, sx, sy, sz] of lobes) {
        clusters.push({
          x: tx + lx * s * (0.85 + r() * 0.25),
          y: ty + ly * s,
          z: tz + lz * s * (0.85 + r() * 0.25),
          sx: sx * s * (0.9 + r() * 0.2),
          sy: sy * s * (0.88 + r() * 0.2),
          sz: sz * s * (0.9 + r() * 0.2),
          ry: r() * Math.PI * 2,
          shade: r(),
        });
      }
    });

    const palms: Array<[number, number, number, number]> = [
      [1.9, 1.42, 7.1, 0.95],
      [9.4, 1.42, 7.1, 0.92],
      [-8.7, 1.42, 4.4, 0.94],
      [-11.8, 0.1, 10.6, 1.1],
      [11.8, 0.1, 10.6, 1.15],
    ];

    const hedges: Array<[number, number, number, number, number]> = [];
    for (let x = -11.5; x <= 11.5; x += 2.3) {
      if (x > 2.2 && x < 8.8) continue;
      hedges.push([x, 1.56, 7.65, 2.0, 0.52]);
    }
    for (let z = -5.5; z <= 6.0; z += 2.4) {
      hedges.push([-12.3, 1.56, z, 0.55, 2.1]);
      hedges.push([12.3, 1.56, z, 0.55, 2.1]);
    }

    // Surrounding textured urban neighborhood buildings (mid-rise + perimeter towers)
    const ctxList: Array<{ x: number; z: number; sx: number; sy: number; sz: number; rot: number; tint: string }> = [];
    const blockTints = ["#DDD5C8", "#D0B49F", "#AEB8BF", "#C8C3B8", "#9CA9B2"];
    for (let i = 0; i < 48; i++) {
      const ang = (i / 48) * Math.PI * 2 + (r() - 0.5) * 0.09;
      const dist = 34 + r() * 42;
      const cx = Math.cos(ang) * dist;
      const cz = Math.sin(ang) * dist;
      if (cz > 9.5 && cz < 21.5 && Math.abs(cx) < 55) continue;
      if (Math.abs(cx) < 22 && Math.abs(cz) < 16) continue;
      const sx = 5.5 + r() * 6.5;
      const sz = 5.5 + r() * 6.5;
      const sy = 5.5 + r() * 14.5;
      ctxList.push({
        x: cx,
        z: cz,
        sx,
        sy,
        sz,
        rot: ((i % 4) - 1.5) * 0.06,
        tint: blockTints[Math.floor(r() * blockTints.length)],
      });
    }

    const lamps = [-32, -18, -6, 6, 18, 32];

    return {
      treeSpots: trees,
      canopyClusters: clusters,
      palmSpots: palms,
      hedgeSpots: hedges,
      contextBlocks: ctxList,
      streetLamps: lamps,
    };
  }, []);

  useLayoutEffect(() => {
    const trunks = trunksRef.current;
    const foliage = foliageRef.current;
    const tShadows = treeShadowsRef.current;
    const pTrunks = palmTrunksRef.current;
    const pFronds = palmFrondsRef.current;
    const hedges = hedgesRef.current;
    const ctxMeshes = contextRef.current;
    const ctxRoofs = contextRoofsRef.current;
    if (!trunks || !foliage || !tShadows || !pTrunks || !pFronds || !hedges || !ctxMeshes || !ctxRoofs) return;

    const o = new THREE.Object3D();
    const c = new THREE.Color();

    treeSpots.forEach(([x, y, z, s], i) => {
      o.position.set(x, y + 0.68 * s, z);
      o.rotation.set(0, i * 0.8, 0);
      o.scale.set(s, s * 1.15, s);
      o.updateMatrix();
      trunks.setMatrixAt(i, o.matrix);

      // Soft baked contact shadow under tree
      o.position.set(x + 0.25 * s, y + 0.03, z - 0.15 * s);
      o.rotation.set(-Math.PI / 2, 0, 0);
      o.scale.set(2.8 * s, 2.8 * s, 1);
      o.updateMatrix();
      tShadows.setMatrixAt(i, o.matrix);
    });

    const leafShades = ["#1F3B24", "#2C4F31", "#3A623D"];
    canopyClusters.forEach((cl, i) => {
      o.position.set(cl.x, cl.y, cl.z);
      o.rotation.set(cl.ry * 0.2, cl.ry, 0);
      o.scale.set(cl.sx, cl.sy, cl.sz);
      o.updateMatrix();
      foliage.setMatrixAt(i, o.matrix);
      c.set(leafShades[Math.min(2, Math.floor(cl.shade * 3))]);
      foliage.setColorAt(i, c);
    });

    let frondIdx = 0;
    palmSpots.forEach(([px, py, pz, s], i) => {
      o.position.set(px, py + 1.52 * s, pz);
      o.rotation.set(0.03 * (i % 2 ? 1 : -1), i * 1.1, 0.025);
      o.scale.set(s, s, s);
      o.updateMatrix();
      pTrunks.setMatrixAt(i, o.matrix);

      for (let k = 0; k < 8; k++) {
        const tier = k < 4 ? 0 : 1;
        const ang = ((k % 4) / 4) * Math.PI * 2 + tier * 0.78 + i * 0.45;
        o.position.set(px, py + (3.04 + tier * 0.14) * s, pz);
        o.rotation.set(0, ang, tier === 0 ? -0.14 : 0.18);
        o.scale.set(s, s, s);
        o.updateMatrix();
        pFronds.setMatrixAt(frondIdx++, o.matrix);
      }
    });

    hedgeSpots.forEach(([hx, hy, hz, sx, sz], i) => {
      o.position.set(hx, hy, hz);
      o.rotation.set(0, 0, 0);
      o.scale.set(sx, 0.38, sz);
      o.updateMatrix();
      hedges.setMatrixAt(i, o.matrix);
    });

    contextBlocks.forEach((b, i) => {
      o.position.set(b.x, b.sy / 2, b.z);
      o.rotation.set(0, b.rot, 0);
      o.scale.set(b.sx, b.sy, b.sz);
      o.updateMatrix();
      ctxMeshes.setMatrixAt(i, o.matrix);
      c.set(b.tint);
      ctxMeshes.setColorAt(i, c);

      // Rooftop mechanical parapet & penthouse cap
      o.position.set(b.x, b.sy + 0.35, b.z);
      o.scale.set(b.sx * 0.62, 0.7, b.sz * 0.62);
      o.updateMatrix();
      ctxRoofs.setMatrixAt(i, o.matrix);
    });

    trunks.instanceMatrix.needsUpdate = true;
    tShadows.instanceMatrix.needsUpdate = true;
    foliage.instanceMatrix.needsUpdate = true;
    if (foliage.instanceColor) foliage.instanceColor.needsUpdate = true;
    pTrunks.instanceMatrix.needsUpdate = true;
    pFronds.instanceMatrix.needsUpdate = true;
    hedges.instanceMatrix.needsUpdate = true;
    ctxMeshes.instanceMatrix.needsUpdate = true;
    if (ctxMeshes.instanceColor) ctxMeshes.instanceColor.needsUpdate = true;
    ctxRoofs.instanceMatrix.needsUpdate = true;

    const bollards = bollardsRef.current;
    const bTops = bollardTopsRef.current;
    const bulbs = lampBulbsRef.current;
    if (bollards && bTops) {
      bollardSpots.forEach((bx, i) => {
        o.position.set(bx, 1.56, 7.3);
        o.rotation.set(0, 0, 0);
        o.scale.set(1, 1, 1);
        o.updateMatrix();
        bollards.setMatrixAt(i, o.matrix);
        o.position.set(bx, 1.74, 7.3);
        o.updateMatrix();
        bTops.setMatrixAt(i, o.matrix);
      });
      bollards.instanceMatrix.needsUpdate = true;
      bTops.instanceMatrix.needsUpdate = true;
    }
    if (bulbs) {
      streetLamps.forEach((lx, i) => {
        o.position.set(lx, 3.15, 11.46);
        o.rotation.set(0, 0, 0);
        o.scale.set(1, 1, 1);
        o.updateMatrix();
        bulbs.setMatrixAt(i, o.matrix);
      });
      bulbs.instanceMatrix.needsUpdate = true;
    }
  }, [treeSpots, canopyClusters, palmSpots, hedgeSpots, contextBlocks, bollardSpots, streetLamps]);

  useFrame((_, dt) => {
    const wm = waterMeshRef.current?.material;
    if (wm instanceof THREE.MeshStandardMaterial && wm.bumpMap) {
      wm.bumpMap.offset.x = (wm.bumpMap.offset.x + dt * 0.035) % 1;
      wm.bumpMap.offset.y = (wm.bumpMap.offset.y + dt * 0.022) % 1;
    }
    if (bollardMatRef.current) {
      bollardMatRef.current.emissiveIntensity = 0.25 + glowRef.current * 1.9;
    }
    if (lobbyGlowMatRef.current) {
      lobbyGlowMatRef.current.emissiveIntensity = 0.15 + glowRef.current * 1.75;
    }
    if (lampBulbMatRef.current) {
      lampBulbMatRef.current.emissiveIntensity = 0.15 + glowRef.current * 2.1;
    }
  });

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={materials.turf}>
        <circleGeometry args={[160, 48]} />
      </mesh>

      {/* Textured Urban Context Buildings + Rooftop Mechanical Caps */}
      <instancedMesh
        ref={contextRef}
        args={[undefined, undefined, contextBlocks.length]}
        material={materials.contextBlock}
      >
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <instancedMesh
        ref={contextRoofsRef}
        args={[undefined, undefined, contextBlocks.length]}
        material={materials.darkMetal}
      >
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>

      <mesh position={[0, 0.04, 14.5]} receiveShadow material={materials.asphalt}>
        <boxGeometry args={[190, 0.08, 6.2]} />
      </mesh>
      <mesh position={[0, 0.09, 10.7]} receiveShadow material={materials.podiumStone}>
        <boxGeometry args={[190, 0.12, 1.4]} />
      </mesh>
      <mesh position={[0, 0.09, 18.3]} receiveShadow material={materials.podiumStone}>
        <boxGeometry args={[190, 0.12, 1.4]} />
      </mesh>
      <mesh position={[0, 0.09, 14.5]}>
        <boxGeometry args={[190, 0.04, 0.18]} />
        <meshStandardMaterial color="#8F948D" roughness={0.9} />
      </mesh>
      {[-1.5, -0.5, 0.5, 1.5].map((dx) => (
        <mesh key={dx} position={[5.5 + dx, 0.09, 14.5]}>
          <boxGeometry args={[0.38, 0.012, 3.6]} />
          <meshStandardMaterial color="#DCDAD3" roughness={0.9} />
        </mesh>
      ))}

      {streetLamps.map((lx) => (
        <group key={lx} position={[lx, 0.1, 11.1]}>
          <mesh position={[0, 1.55, 0]} material={materials.darkMetal}>
            <cylinderGeometry args={[0.045, 0.07, 3.1, 6]} />
          </mesh>
          <mesh position={[0, 3.1, 0.25]} material={materials.darkMetal}>
            <boxGeometry args={[0.14, 0.08, 0.65]} />
          </mesh>
        </group>
      ))}
      <instancedMesh ref={lampBulbsRef} args={[undefined, undefined, streetLamps.length]}>
        <boxGeometry args={[0.12, 0.04, 0.32]} />
        <meshStandardMaterial ref={lampBulbMatRef} color="#FFE9C8" emissive="#FFD194" emissiveIntensity={0.25} roughness={0.3} />
      </instancedMesh>

      <mesh position={[0, 0.72, 0.5]} castShadow receiveShadow material={materials.podiumStone}>
        <boxGeometry args={[26.2, 1.24, 15.2]} />
      </mesh>
      <mesh position={[0, 1.38, 0.5]} castShadow receiveShadow material={materials.walkwayStone}>
        <boxGeometry args={[26.8, 0.12, 15.8]} />
      </mesh>
      <mesh position={[0, 1.44, 8.42]} material={materials.bronze}>
        <boxGeometry args={[26.8, 0.06, 0.06]} />
      </mesh>
      {[0, 1, 2, 3].map((step) => (
        <mesh key={step} position={[5.5, 0.24 + step * 0.28, 9.5 - step * 0.42]} receiveShadow material={materials.walkwayStone}>
          <boxGeometry args={[6.4, 0.28, 1.8]} />
        </mesh>
      ))}

      <mesh position={[5.5, 2.02, 5.2]} material={materials.lobbyGlass}>
        <boxGeometry args={[5.8, 1.25, 4.0]} />
      </mesh>
      <mesh position={[5.5, 1.94, 5.2]}>
        <boxGeometry args={[3.9, 0.85, 2.6]} />
        <meshStandardMaterial
          ref={lobbyGlowMatRef}
          color="#F3DFC1"
          emissive="#F6C584"
          emissiveIntensity={0.25}
          roughness={0.45}
        />
      </mesh>

      <mesh position={[5.5, 2.72, 7.65]} castShadow receiveShadow material={materials.slab}>
        <boxGeometry args={[6.2, 0.16, 2.9]} />
      </mesh>
      <mesh position={[5.5, 2.62, 7.65]} material={materials.soffitWood}>
        <boxGeometry args={[5.9, 0.03, 2.65]} />
      </mesh>
      <mesh position={[5.5, 2.66, 9.12]} material={materials.bronze}>
        <boxGeometry args={[6.2, 0.08, 0.06]} />
      </mesh>
      {[2.85, 8.15].map((x) => (
        <mesh key={x} position={[x, 2.04, 7.65]} material={materials.bronze}>
          <boxGeometry args={[0.18, 1.28, 0.18]} />
        </mesh>
      ))}

      <mesh position={[-3.2, 1.43, 4.4]} receiveShadow material={materials.walkwayStone}>
        <boxGeometry args={[10.4, 0.06, 4.6]} />
      </mesh>
      <mesh position={[-3.2, 1.45, 4.4]} material={materials.darkMetal}>
        <boxGeometry args={[8.8, 0.07, 3.5]} />
      </mesh>
      <mesh ref={waterMeshRef} position={[-3.2, 1.47, 4.4]} material={materials.water}>
        <boxGeometry args={[8.5, 0.06, 3.2]} />
      </mesh>
      <mesh position={[-3.2, 1.47, 1.85]} receiveShadow material={materials.soffitWood}>
        <boxGeometry args={[7.4, 0.04, 1.25]} />
      </mesh>
      {[-5.4, -3.9, -2.4, -0.9].map((bx) => (
        <group key={bx} position={[bx, 1.54, 1.85]}>
          <mesh material={materials.slab}>
            <boxGeometry args={[0.55, 0.1, 1.05]} />
          </mesh>
          <mesh position={[0, 0.08, -0.35]} rotation={[0.35, 0, 0]} material={materials.slab}>
            <boxGeometry args={[0.52, 0.06, 0.38]} />
          </mesh>
        </group>
      ))}
      <group position={[-4.65, 1.5, 1.65]}>
        <mesh position={[0, 0.55, 0]} material={materials.bronze}>
          <cylinderGeometry args={[0.025, 0.03, 1.1, 6]} />
        </mesh>
        <mesh position={[0, 1.1, 0]} material={materials.slab}>
          <coneGeometry args={[0.92, 0.24, 10]} />
        </mesh>
      </group>

      <instancedMesh ref={bollardsRef} args={[undefined, undefined, bollardSpots.length]} material={materials.darkMetal}>
        <cylinderGeometry args={[0.065, 0.075, 0.34, 6]} />
      </instancedMesh>
      <instancedMesh ref={bollardTopsRef} args={[undefined, undefined, bollardSpots.length]}>
        <cylinderGeometry args={[0.058, 0.058, 0.08, 6]} />
        <meshStandardMaterial ref={bollardMatRef} color="#FFE4BD" emissive="#F6C584" emissiveIntensity={0.4} roughness={0.3} />
      </instancedMesh>

      {/* Trees + zero-shadow-cost soft contact shadow decals */}
      <instancedMesh ref={treeShadowsRef} args={[undefined, undefined, treeSpots.length]} material={materials.contactShadow}>
        <planeGeometry args={[1, 1]} />
      </instancedMesh>
      <instancedMesh ref={trunksRef} args={[undefined, undefined, treeSpots.length]}>
        <cylinderGeometry args={[0.07, 0.13, 1.25, 6]} />
        <meshStandardMaterial color="#4A3D31" roughness={0.94} />
      </instancedMesh>
      <instancedMesh ref={foliageRef} args={[canopyGeo, undefined, canopyClusters.length]} receiveShadow>
        <meshStandardMaterial roughness={0.88} metalness={0.02} />
      </instancedMesh>

      <instancedMesh ref={palmTrunksRef} args={[undefined, undefined, palmSpots.length]}>
        <cylinderGeometry args={[0.055, 0.11, 3.1, 6]} />
        <meshStandardMaterial color="#786C5E" roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={palmFrondsRef} args={[frondGeo, undefined, palmSpots.length * 8]}>
        <meshStandardMaterial color="#2C522E" roughness={0.82} side={THREE.DoubleSide} />
      </instancedMesh>

      <instancedMesh ref={hedgesRef} args={[undefined, undefined, hedgeSpots.length]} receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#254428" roughness={0.92} />
      </instancedMesh>
    </group>
  );
}
