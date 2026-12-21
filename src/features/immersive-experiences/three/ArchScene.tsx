"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createArchitecturalMaterials } from "../scene/ArchitecturalMaterials";
import { ArchitecturalLighting } from "../scene/ArchitecturalLighting";
import { EnvironmentSky } from "../scene/EnvironmentSky";
import { ArchitecturalTower } from "../scene/BuildingModel";
import { Landscaping } from "../scene/Landscaping";
import { CAM_TARGETS, CAM_WAYPOINTS, type FloorBand } from "../config/camera-presets";
import type { ArchitecturalHotspot } from "../config/hotspots.config";
import type { LightingMode } from "../config/lighting-presets";

export type Hotspot = Pick<ArchitecturalHotspot, "id" | "position">;

export type CameraFocus = {
  position: [number, number, number];
  target: [number, number, number];
} | null;

export type SceneBridge = {
  progress: MutableRefObject<number>;
  registerInvalidate: (fn: (() => void) | null) => void;
  hotspots: Hotspot[];
  hotspotEls: MutableRefObject<Array<HTMLElement | null>>;
  lightingMode: LightingMode;
  exploreMode: boolean;
  cameraFocus: CameraFocus;
  selectedFloor: FloorBand | null;
  onReady: () => void;
  onFail: () => void;
};

function CameraRig({ bridge }: { bridge: SceneBridge }) {
  const { camera, gl, size } = useThree();
  const invalidate = useThree((s) => s.invalidate);
  const setDpr = useThree((s) => s.setDpr);
  const current = useRef(0);
  const slow = useRef({ n: 0, bad: 0, lowered: false });
  const controlsRef = useRef<OrbitControls | null>(null);

  const rig = useMemo(
    () => ({
      pos: new THREE.CatmullRomCurve3(
        CAM_WAYPOINTS.map((v) => new THREE.Vector3(...v)),
        false,
        "centripetal",
      ),
      tgt: new THREE.CatmullRomCurve3(
        CAM_TARGETS.map((v) => new THREE.Vector3(...v)),
        false,
        "centripetal",
      ),
      p: new THREE.Vector3(),
      t: new THREE.Vector3(),
      lookAtCur: new THREE.Vector3(...CAM_TARGETS[0]),
      v: new THREE.Vector3(),
    }),
    [],
  );

  // OrbitControls for interactive Explore mode (wheel zoom disabled so page scroll is never hijacked)
  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = 0.22;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.target.copy(rig.lookAtCur);
    controls.enabled = false;
    const onChange = () => invalidate();
    controls.addEventListener("change", onChange);
    controlsRef.current = controls;
    return () => {
      controls.removeEventListener("change", onChange);
      controls.dispose();
      controlsRef.current = null;
    };
  }, [camera, gl.domElement, invalidate, rig.lookAtCur]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.enabled = bridge.exploreMode;
    if (bridge.exploreMode) {
      controls.target.copy(rig.lookAtCur);
      controls.update();
    }
    invalidate();
  }, [bridge.exploreMode, invalidate, rig.lookAtCur]);

  useEffect(() => {
    bridge.registerInvalidate(invalidate);
    invalidate();
    return () => bridge.registerInvalidate(null);
  }, [bridge, invalidate]);

  useEffect(() => {
    invalidate();
  }, [bridge.lightingMode, bridge.cameraFocus, bridge.selectedFloor, invalidate]);

  useFrame((state, dt) => {
    if (state.camera instanceof THREE.PerspectiveCamera) {
      const targetFov = state.size.width < state.size.height ? 52 : 36;
      if (state.camera.fov !== targetFov) {
        state.camera.fov = targetFov;
        state.camera.updateProjectionMatrix();
      }
    }
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 4.5);

    if (bridge.exploreMode && controlsRef.current) {
      if (bridge.cameraFocus) {
        rig.p.set(...bridge.cameraFocus.position);
        rig.t.set(...bridge.cameraFocus.target);
        camera.position.lerp(rig.p, k);
        controlsRef.current.target.lerp(rig.t, k);
        rig.lookAtCur.copy(controlsRef.current.target);
        if (camera.position.distanceTo(rig.p) > 0.05) state.invalidate();
      }
      controlsRef.current.update();
    } else {
      const target = THREE.MathUtils.clamp((bridge.progress.current - 0.1) / 0.8, 0, 1);
      current.current += (target - current.current) * k;
      if (Math.abs(target - current.current) < 0.0003) current.current = target;
      else state.invalidate();

      if (bridge.cameraFocus) {
        rig.p.set(...bridge.cameraFocus.position);
        rig.t.set(...bridge.cameraFocus.target);
      } else {
        rig.pos.getPoint(current.current, rig.p);
        rig.tgt.getPoint(current.current, rig.t);
      }
      camera.position.lerp(rig.p, bridge.cameraFocus ? k : 1);
      rig.lookAtCur.lerp(rig.t, bridge.cameraFocus ? k : 1);
      camera.lookAt(rig.lookAtCur);
      if (bridge.cameraFocus && camera.position.distanceTo(rig.p) > 0.05) state.invalidate();
    }

    camera.updateMatrixWorld();

    // Adaptive DPR downscale if frames consistently exceed 34ms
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

    // Project 3D hotspots onto DOM overlay buttons
    const { width, height } = size;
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

function ArchitecturalWorld({ bridge }: { bridge: SceneBridge }) {
  const glowRef = useRef(0.12);
  const materials = useMemo(() => createArchitecturalMaterials(), []);

  useEffect(() => {
    return () => materials.dispose();
  }, [materials]);

  return (
    <>
      <EnvironmentSky mode={bridge.lightingMode} scrollProgress={bridge.progress} />
      <ArchitecturalLighting mode={bridge.lightingMode} scrollProgress={bridge.progress} glowRef={glowRef} />
      <Landscaping materials={materials} glowRef={glowRef} />
      <ArchitecturalTower
        position={[-5.5, 1.4, -2.5]}
        size={7}
        floors={24}
        seed={3}
        materials={materials}
        glowRef={glowRef}
        scrollProgress={bridge.progress}
        selectedFloor={bridge.selectedFloor}
      />
      <ArchitecturalTower
        position={[6.5, 1.4, -3.5]}
        size={6}
        floors={17}
        seed={9}
        materials={materials}
        glowRef={glowRef}
        scrollProgress={bridge.progress}
        selectedFloor={bridge.selectedFloor}
      />
      <CameraRig bridge={bridge} />
      <ContextWatcher onFail={bridge.onFail} />
    </>
  );
}

export default function ArchScene({ bridge }: { bridge: SceneBridge }) {
  return (
    <Canvas
      shadows
      frameloop="demand"
      dpr={[1, 1.35]}
      camera={{ fov: 36, near: 0.5, far: 260, position: CAM_WAYPOINTS[0] }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        alpha: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
      }}
      onCreated={() => bridge.onReady()}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <ArchitecturalWorld bridge={bridge} />
    </Canvas>
  );
}
