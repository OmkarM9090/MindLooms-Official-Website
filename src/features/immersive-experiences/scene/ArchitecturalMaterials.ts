"use client";

import * as THREE from "three";

function seededRand(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createTravertineTextures(size: number, repeatX: number, repeatY: number) {
  const colorCanvas = document.createElement("canvas");
  const bumpCanvas = document.createElement("canvas");
  colorCanvas.width = bumpCanvas.width = size;
  colorCanvas.height = bumpCanvas.height = size;

  const cCtx = colorCanvas.getContext("2d");
  const bCtx = bumpCanvas.getContext("2d");
  const rand = seededRand(42);

  if (cCtx && bCtx) {
    const rows = 8;
    const cols = 4;
    const rh = size / rows;
    const cw = size / cols;

    for (let r = 0; r < rows; r++) {
      const stagger = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x = c * cw + stagger;
        const y = r * rh;
        const tone = 212 + Math.round((rand() - 0.5) * 18);
        cCtx.fillStyle = `rgb(${tone}, ${tone - 6}, ${tone - 16})`;
        cCtx.fillRect(x, y, cw, rh);

        const bumpVal = 148 + Math.round((rand() - 0.5) * 28);
        bCtx.fillStyle = `rgb(${bumpVal}, ${bumpVal}, ${bumpVal})`;
        bCtx.fillRect(x, y, cw, rh);

        cCtx.strokeStyle = "rgba(135, 127, 114, 0.34)";
        cCtx.lineWidth = 1.25;
        cCtx.strokeRect(x, y, cw, rh);

        bCtx.strokeStyle = "rgb(82, 82, 82)";
        bCtx.lineWidth = 1.5;
        bCtx.strokeRect(x, y, cw, rh);
      }
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  for (const t of [map, bumpMap]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
  }
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

/** Realistic multi-window architectural facade texture for surrounding urban buildings (zero geometry bloat). */
function createCityFacadeTexture(size: number) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = seededRand(91);
  if (ctx) {
    // Muted warm sandstone / beige-grey architectural concrete base
    ctx.fillStyle = "#C6BCAE";
    ctx.fillRect(0, 0, size, size);

    const floors = 12;
    const bays = 8;
    const fh = size / floors;
    const bw = size / bays;

    for (let f = 0; f < floors; f++) {
      // Concrete slab spandrel band
      ctx.fillStyle = "rgba(105, 98, 90, 0.32)";
      ctx.fillRect(0, f * fh, size, fh * 0.28);

      for (let b = 0; b < bays; b++) {
        const wx = b * bw + bw * 0.16;
        const wy = f * fh + fh * 0.34;
        const ww = bw * 0.68;
        const wh = fh * 0.56;

        // Subtle sunlit glass vs shaded interior variation
        const v = rand();
        ctx.fillStyle = v > 0.72 ? "#465864" : v > 0.28 ? "#2C353D" : "#5F707B";
        ctx.fillRect(wx, wy, ww, wh);

        // Specular window frame highlight
        ctx.fillStyle = "rgba(255,255,255,0.14)";
        ctx.fillRect(wx, wy, ww, 1.5);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Soft radial ground contact shadow texture for fast zero-shadow-pass foliage shadows. */
function createContactShadowTexture(size: number) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(14, 18, 12, 0.52)");
    g.addColorStop(0.55, "rgba(14, 18, 12, 0.24)");
    g.addColorStop(1, "rgba(14, 18, 12, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return new THREE.CanvasTexture(canvas);
}

function createWoodSoffitTexture(size: number, repeatX: number, repeatY: number) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = seededRand(19);
  if (ctx) {
    const planks = 12;
    const ph = size / planks;
    for (let i = 0; i < planks; i++) {
      const y = i * ph;
      const r = 138 + Math.round((rand() - 0.5) * 26);
      const g = Math.round(r * 0.68);
      const b = Math.round(r * 0.44);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(0, y, size, ph);
      ctx.fillStyle = "rgba(42,26,16,0.38)";
      ctx.fillRect(0, y, size, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGrainTexture(
  size: number,
  baseR: number,
  baseG: number,
  baseB: number,
  variance: number,
  repeatX: number,
  repeatY: number,
  isColor = false,
) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = seededRand(77);
  if (ctx) {
    const img = ctx.createImageData(size, size);
    for (let i = 0; i < img.data.length; i += 4) {
      const d = (rand() - 0.5) * variance;
      img.data[i] = Math.max(0, Math.min(255, Math.round(baseR + d)));
      img.data[i + 1] = Math.max(0, Math.min(255, Math.round(baseG + d)));
      img.data[i + 2] = Math.max(0, Math.min(255, Math.round(baseB + d)));
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export type ArchitecturalMaterialSet = ReturnType<typeof createArchitecturalMaterials>;

export function createArchitecturalMaterials() {
  const travertine = createTravertineTextures(192, 3, 6);
  const podiumPavers = createTravertineTextures(192, 9, 6);
  const cityFacadeTex = createCityFacadeTexture(256);
  const contactShadowTex = createContactShadowTexture(64);
  const woodSoffit = createWoodSoffitTexture(96, 3, 2);
  const waterBump = createGrainTexture(96, 128, 128, 128, 68, 6, 3);
  const asphaltTex = createGrainTexture(96, 34, 36, 38, 22, 18, 2, true);
  const turfTex = createGrainTexture(96, 86, 108, 72, 22, 14, 14, true);

  const limestone = new THREE.MeshStandardMaterial({
    map: travertine.map,
    bumpMap: travertine.bumpMap,
    bumpScale: 0.035,
    roughness: 0.78,
    metalness: 0.02,
  });

  const slab = new THREE.MeshStandardMaterial({
    color: "#F0ECE4",
    roughness: 0.72,
    metalness: 0.04,
  });

  const soffitWood = new THREE.MeshStandardMaterial({
    map: woodSoffit,
    roughness: 0.62,
    metalness: 0.04,
  });

  const bronze = new THREE.MeshStandardMaterial({
    color: "#A47B56",
    roughness: 0.28,
    metalness: 0.78,
    envMapIntensity: 1.45,
  });

  const darkMetal = new THREE.MeshStandardMaterial({
    color: "#222422",
    roughness: 0.36,
    metalness: 0.7,
    envMapIntensity: 1.25,
  });

  // High-speed MeshStandardMaterial glass (avoids costly dual-lobe Physical clearcoat stalls on mobile/laptop)
  const curtainGlass = new THREE.MeshStandardMaterial({
    color: "#76959E",
    roughness: 0.08,
    metalness: 0.65,
    envMapIntensity: 1.75,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
  });

  const balconyGlass = new THREE.MeshStandardMaterial({
    color: "#ADC5CC",
    roughness: 0.1,
    metalness: 0.55,
    envMapIntensity: 1.5,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
  });

  const lobbyGlass = new THREE.MeshStandardMaterial({
    color: "#BDD5DC",
    roughness: 0.08,
    metalness: 0.62,
    envMapIntensity: 1.65,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });

  const podiumStone = new THREE.MeshStandardMaterial({
    color: "#C6BFB2",
    map: podiumPavers.map,
    bumpMap: podiumPavers.bumpMap,
    bumpScale: 0.03,
    roughness: 0.84,
    metalness: 0.02,
  });

  const walkwayStone = new THREE.MeshStandardMaterial({
    color: "#DAD4C9",
    map: podiumPavers.map,
    roughness: 0.8,
    metalness: 0.03,
  });

  const asphalt = new THREE.MeshStandardMaterial({
    map: asphaltTex,
    roughness: 0.86,
    metalness: 0.05,
    envMapIntensity: 0.45,
  });

  const turf = new THREE.MeshStandardMaterial({
    map: turfTex,
    roughness: 0.95,
    metalness: 0,
  });

  const water = new THREE.MeshStandardMaterial({
    color: "#2B6A75",
    roughness: 0.06,
    metalness: 0.82,
    envMapIntensity: 1.85,
    bumpMap: waterBump,
    bumpScale: 0.015,
  });

  const contextBlock = new THREE.MeshStandardMaterial({
    map: cityFacadeTex,
    roughness: 0.88,
    metalness: 0.08,
  });

  const contactShadow = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    depthWrite: false,
  });

  const wireframe = new THREE.MeshBasicMaterial({
    color: "#C48A67",
    wireframe: true,
    transparent: true,
    opacity: 0,
  });

  const dispose = () => {
    travertine.map.dispose();
    travertine.bumpMap.dispose();
    podiumPavers.map.dispose();
    podiumPavers.bumpMap.dispose();
    cityFacadeTex.dispose();
    contactShadowTex.dispose();
    woodSoffit.dispose();
    waterBump.dispose();
    asphaltTex.dispose();
    turfTex.dispose();
    limestone.dispose();
    slab.dispose();
    soffitWood.dispose();
    bronze.dispose();
    darkMetal.dispose();
    curtainGlass.dispose();
    balconyGlass.dispose();
    lobbyGlass.dispose();
    podiumStone.dispose();
    walkwayStone.dispose();
    asphalt.dispose();
    turf.dispose();
    water.dispose();
    contextBlock.dispose();
    contactShadow.dispose();
    wireframe.dispose();
  };

  return {
    waterBump,
    limestone,
    slab,
    soffitWood,
    bronze,
    darkMetal,
    curtainGlass,
    balconyGlass,
    lobbyGlass,
    podiumStone,
    walkwayStone,
    asphalt,
    turf,
    water,
    contextBlock,
    contactShadow,
    wireframe,
    dispose,
  };
}
