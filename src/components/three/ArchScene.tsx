"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Concept architectural model — fully procedural (no model download, no textures, no HDR).
 *  - ~14 draw calls: facades, instanced floor slabs, instanced window panes, trees, ground details
 *  - render-on-demand: frames are only produced while the camera is moving
 *  - dpr capped at 1.5 and auto-lowered if frames run slow
 *  - everything is declared in JSX so R3F disposes geometries/materials on unmount
 * The fictional development shown is a concept showcase, not a real project.
 */

export type Hotspot = { id: string; position: [number, number, number] };

export type SceneBridge = {
  /** 0..1 scroll progress through the experience track */
  progress: MutableRefObject<number>;
  /** the scene registers its invalidate() here so the scroll controller can request a frame */
  registerInvalidate: (fn: (() => void) | null) => void;
  hotspots: Hotspot[];
  hotspotEls: MutableRefObject<Array<HTMLElement | null>>;
  onReady: () => void;
  onFail: () => void;
};

const BG = "#1C1D1B";

const CAM_POS = [
  new THREE.Vector3(31, 17, 35), // 1 exterior reveal
  new THREE.Vector3(14, 7, 25), // 2 approach
  new THREE.Vector3(-3, 5.8, 16.5), // 3 amenity exploration
  new THREE.Vector3(18, 9.5, 13), // 4 property information
  new THREE.Vector3(2, 25, 37), // 5 overview / inquiry
];
const CAM_TARGET = [
  new THREE.Vector3(0, 5, 0),
  new THREE.Vector3(0, 4.5, 2),
  new THREE.Vector3(-3, 1.8, 4.5),
  new THREE.Vector3(0, 6, -1),
  new THREE.Vector3(0, 4, 0),
];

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

const FLOOR_H = 0.55;

function Tower({ position, size, floors, seed }: { position: [number, number, number]; size: number; floors: number; seed: number }) {
  const slabs = useRef<THREE.InstancedMesh>(null);
  const panes = useRef<THREE.InstancedMesh>(null);
  const height = floors * FLOOR_H;

  useLayoutEffect(() => {
    const s = slabs.current;
    const p = panes.current;
    if (!s || !p) return;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    const r = rng(seed);
    for (let f = 0; f < floors; f++) {
      o.position.set(0, f * FLOOR_H + 0.03, 0);
      o.rotation.set(0, 0, 0);
      o.scale.set(size + 0.32, 0.07, size + 0.32);
      o.updateMatrix();
      s.setMatrixAt(f, o.matrix);
    }
    let i = 0;
    for (let f = 0; f < floors; f++) {
      for (let face = 0; face < 4; face++) {
        const a = (face * Math.PI) / 2;
        for (const side of [-1, 1]) {
          const off = side * size * 0.23;
          const d = size / 2 + 0.03;
          o.position.set(Math.sin(a) * d + Math.cos(a) * off, f * FLOOR_H + FLOOR_H * 0.52, Math.cos(a) * d - Math.sin(a) * off);
          o.rotation.set(0, a, 0);
          o.scale.set(size * 0.38, FLOOR_H * 0.56, 0.05);
          o.updateMatrix();
          p.setMatrixAt(i, o.matrix);
          const t = r();
          c.set(t < 0.24 ? "#F5D7AD" : t < 0.34 ? "#DCE5DC" : "#25292B");
          p.setColorAt(i, c);
          i++;
        }
      }
    }
    s.instanceMatrix.needsUpdate = true;
    p.instanceMatrix.needsUpdate = true;
    if (p.instanceColor) p.instanceColor.needsUpdate = true;
  }, [floors, size, seed]);

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[size, height, size]} />
        <meshStandardMaterial color="#D6CFC2" roughness={0.82} />
      </mesh>
      <instancedMesh ref={slabs} args={[undefined, undefined, floors]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#F5F3EF" roughness={0.88} />
      </instancedMesh>
      <instancedMesh ref={panes} args={[undefined, undefined, floors * 8]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {/* roof slab + warm bronze/champagne architectural trim */}
      <mesh position={[0, height + 0.03, 0]}>
        <boxGeometry args={[size + 0.3, 0.08, size + 0.3]} />
        <meshStandardMaterial color="#8E897F" roughness={0.75} metalness={0.25} />
      </mesh>
      {([[0, 1], [0, -1], [1, 0], [-1, 0]] as const).map(([ax, az]) => (
        <mesh key={`${ax}${az}`} position={[ax * (size / 2 + 0.15), height + 0.1, az * (size / 2 + 0.15)]}>
          <boxGeometry args={[az !== 0 ? size + 0.3 : 0.06, 0.06, ax !== 0 ? size + 0.3 : 0.06]} />
          <meshBasicMaterial color="#D9C5AA" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Trees() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const spots = useMemo(() => {
    const r = rng(7);
    const list: Array<[number, number, number]> = [];
    for (let x = -17; x <= 17; x += 3.4) list.push([x + (r() - 0.5), 0, 9.4 + r() * 0.6]);
    for (let x = -16; x <= 16; x += 4.6) list.push([x + (r() - 0.5), 0, -9.5 - r()]);
    for (const z of [-6, -1, 4]) {
      list.push([-13.5 - r(), 0, z]);
      list.push([13.5 + r(), 0, z]);
    }
    list.push([-8.4, 1.4, 6.2], [-6.2, 1.4, 6.8], [1.5, 1.4, 6.5], [4.4, 1.4, 6.3], [7.6, 1.4, 6.8]);
    return list;
  }, []);

  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const r = rng(11);
    spots.forEach(([x, y, z], i) => {
      const s = 0.8 + r() * 0.6;
      o.position.set(x, y + 0.9 * s, z);
      o.scale.set(s, s, s);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  }, [spots]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, spots.length]}>
      <coneGeometry args={[0.62, 1.8, 7]} />
      <meshStandardMaterial color="#42584E" roughness={0.95} flatShading />
    </instancedMesh>
  );
}

function Site() {
  return (
    <group>
      {/* ground + site plate */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[140, 48]} />
        <meshStandardMaterial color="#181917" roughness={1} />
      </mesh>
      <gridHelper args={[160, 80, "#333530", "#242622"]} position={[0, 0.01, 0]} />
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[40, 0.12, 22]} />
        <meshStandardMaterial color="#242522" roughness={0.95} />
      </mesh>
      {/* street */}
      <mesh position={[0, 0.03, 14.5]}>
        <boxGeometry args={[80, 0.06, 4.4]} />
        <meshStandardMaterial color="#151614" roughness={1} />
      </mesh>
      <mesh position={[0, 0.07, 14.5]}>
        <boxGeometry args={[80, 0.01, 0.08]} />
        <meshBasicMaterial color="#62645F" />
      </mesh>
      {/* natural stone podium */}
      <mesh position={[0, 0.72, 0.5]}>
        <boxGeometry args={[25, 1.2, 14]} />
        <meshStandardMaterial color="#B9B2A6" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.34, 0.5]}>
        <boxGeometry args={[25.3, 0.12, 14.3]} />
        <meshStandardMaterial color="#E3E1DB" roughness={0.88} />
      </mesh>
      {/* podium bronze edge trim */}
      <mesh position={[0, 1.44, 7.62]}>
        <boxGeometry args={[25.3, 0.06, 0.06]} />
        <meshBasicMaterial color="#C48A67" toneMapped={false} />
      </mesh>
      {/* amenity: natural mineral-toned pool + stone deck */}
      <mesh position={[-3.2, 1.42, 4.4]}>
        <boxGeometry args={[8.4, 0.05, 3.2]} />
        <meshStandardMaterial color="#3E5650" metalness={0.3} roughness={0.18} />
      </mesh>
      <mesh position={[-3.2, 1.41, 4.4]}>
        <boxGeometry args={[9.2, 0.04, 4]} />
        <meshStandardMaterial color="#C9C7C0" roughness={0.95} />
      </mesh>
      {/* entrance canopy */}
      <mesh position={[5.5, 2.5, 7.4]}>
        <boxGeometry args={[5, 0.14, 2.4]} />
        <meshStandardMaterial color="#FAF9F6" roughness={0.75} />
      </mesh>
      <mesh position={[5.5, 2.43, 8.6]}>
        <boxGeometry args={[5, 0.05, 0.05]} />
        <meshBasicMaterial color="#C48A67" toneMapped={false} />
      </mesh>
      {[3.2, 7.8].map((x) => (
        <mesh key={x} position={[x, 1.95, 7.4]}>
          <boxGeometry args={[0.16, 1.1, 0.16]} />
          <meshStandardMaterial color="#D9C5AA" roughness={0.6} metalness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

/** Scroll → camera along a Catmull-Rom path, with critically-damped smoothing and hotspot projection. */
function CameraRig({ bridge }: { bridge: SceneBridge }) {
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  const setDpr = useThree((s) => s.setDpr);
  const current = useRef(0);
  const slow = useRef({ n: 0, bad: 0, lowered: false });
  const rig = useMemo(
    () => ({
      pos: new THREE.CatmullRomCurve3(CAM_POS, false, "centripetal"),
      tgt: new THREE.CatmullRomCurve3(CAM_TARGET, false, "centripetal"),
      p: new THREE.Vector3(),
      t: new THREE.Vector3(),
      v: new THREE.Vector3(),
    }),
    [],
  );

  useEffect(() => {
    bridge.registerInvalidate(invalidate);
    invalidate();
    return () => bridge.registerInvalidate(null);
  }, [bridge, invalidate]);

  useFrame((state, dt) => {
    const target = THREE.MathUtils.clamp((bridge.progress.current - 0.1) / 0.8, 0, 1);
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 4.2);
    current.current += (target - current.current) * k;
    if (Math.abs(target - current.current) < 0.0003) current.current = target;
    else state.invalidate();

    // Adaptive quality: if frames are consistently slow while moving, drop pixel ratio once.
    if (!slow.current.lowered && dt > 0.001) {
      slow.current.n++;
      if (dt > 0.034) slow.current.bad++;
      if (slow.current.n >= 40) {
        if (slow.current.bad > 24) {
          setDpr(1);
          slow.current.lowered = true;
        }
        slow.current.n = 0;
        slow.current.bad = 0;
      }
    }

    rig.pos.getPoint(current.current, rig.p);
    rig.tgt.getPoint(current.current, rig.t);
    camera.position.copy(rig.p);
    camera.lookAt(rig.t);
    camera.updateMatrixWorld();

    const { width, height } = state.size;
    bridge.hotspots.forEach((h, i) => {
      const el = bridge.hotspotEls.current[i];
      if (!el) return;
      rig.v.set(...h.position).project(camera);
      const x = (rig.v.x * 0.5 + 0.5) * width;
      const y = (-rig.v.y * 0.5 + 0.5) * height;
      el.style.transform = `translate3d(calc(${x.toFixed(1)}px - 50%), calc(${y.toFixed(1)}px - 50%), 0)`;
      el.dataset.front = rig.v.z < 1 ? "1" : "0";
    });
  });

  return null;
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

export default function ArchScene({ bridge }: { bridge: SceneBridge }) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ fov: 36, near: 0.5, far: 260, position: CAM_POS[0].toArray() }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      onCreated={() => bridge.onReady()}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 45, 120]} />
      <hemisphereLight args={["#F5F3EF", "#1C1D1B", 0.95]} />
      <directionalLight position={[-22, 26, 18]} intensity={2.1} color="#FFF0DA" />
      <directionalLight position={[24, 10, 22]} intensity={0.65} color="#D9C5AA" />

      <Site />
      <Tower position={[-5.5, 1.4, -2.5]} size={7} floors={24} seed={3} />
      <Tower position={[6.5, 1.4, -3.5]} size={6} floors={17} seed={9} />
      <Trees />
      <CameraRig bridge={bridge} />
      <ContextWatcher onFail={bridge.onFail} />
    </Canvas>
  );
}
