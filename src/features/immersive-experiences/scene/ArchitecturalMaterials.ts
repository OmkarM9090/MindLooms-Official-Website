"use client";

import * as THREE from "three";

function createGrainTexture(size: number, base: number, variance: number, repeatX: number, repeatY: number) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const img = ctx.createImageData(size, size);
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.max(0, Math.min(255, Math.round(base + (rand() - 0.5) * variance)));
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

export type ArchitecturalMaterialSet = ReturnType<typeof createArchitecturalMaterials>;

export function createArchitecturalMaterials() {
  const concreteBump = createGrainTexture(128, 128, 42, 4, 8);
  const stoneBump = createGrainTexture(128, 128, 56, 6, 4);
  const waterBump = createGrainTexture(64, 128, 70, 5, 3);

  const limestone = new THREE.MeshStandardMaterial({
    color: "#D8D1C4",
    roughness: 0.84,
    metalness: 0.02,
    bumpMap: concreteBump,
    bumpScale: 0.03,
  });

  const slab = new THREE.MeshStandardMaterial({
    color: "#F3EFE8",
    roughness: 0.88,
    metalness: 0.02,
  });

  const bronze = new THREE.MeshStandardMaterial({
    color: "#B48C68",
    roughness: 0.34,
    metalness: 0.72,
  });

  const darkMetal = new THREE.MeshStandardMaterial({
    color: "#2C2E2B",
    roughness: 0.45,
    metalness: 0.55,
  });

  const balconyGlass = new THREE.MeshPhysicalMaterial({
    color: "#BFD0D4",
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.36,
    reflectivity: 0.65,
  });

  const lobbyGlass = new THREE.MeshPhysicalMaterial({
    color: "#CFE0E3",
    roughness: 0.1,
    metalness: 0.1,
    transparent: true,
    opacity: 0.48,
    reflectivity: 0.75,
  });

  const podiumStone = new THREE.MeshStandardMaterial({
    color: "#BCB5A8",
    roughness: 0.9,
    metalness: 0.02,
    bumpMap: stoneBump,
    bumpScale: 0.04,
  });

  const walkwayStone = new THREE.MeshStandardMaterial({
    color: "#D3CDC2",
    roughness: 0.92,
    metalness: 0.02,
  });

  const water = new THREE.MeshStandardMaterial({
    color: "#36524C",
    roughness: 0.16,
    metalness: 0.42,
    bumpMap: waterBump,
    bumpScale: 0.025,
  });

  const wireframe = new THREE.MeshBasicMaterial({
    color: "#C48A67",
    wireframe: true,
    transparent: true,
    opacity: 0,
  });

  const dispose = () => {
    concreteBump.dispose();
    stoneBump.dispose();
    waterBump.dispose();
    limestone.dispose();
    slab.dispose();
    bronze.dispose();
    darkMetal.dispose();
    balconyGlass.dispose();
    lobbyGlass.dispose();
    podiumStone.dispose();
    walkwayStone.dispose();
    water.dispose();
    wireframe.dispose();
  };

  return {
    waterBump,
    limestone,
    slab,
    bronze,
    darkMetal,
    balconyGlass,
    lobbyGlass,
    podiumStone,
    walkwayStone,
    water,
    wireframe,
    dispose,
  };
}
