export type LightingMode = "day" | "golden" | "night";

export type LightingPreset = {
  id: LightingMode;
  label: string;
  sky: string;
  skyZenith: string;
  skyHorizon: string;
  fog: string;
  sunPos: [number, number, number];
  sunColor: string;
  sunIntensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  fillColor: string;
  fillIntensity: number;
  envIntensity: number;
  exposure: number;
  windowGlow: number;
  practicalGlow: number;
};

export const LIGHTING_PRESETS: Record<LightingMode, LightingPreset> = {
  day: {
    id: "day",
    label: "Daylight",
    sky: "#CFDCE6",
    skyZenith: "#6B96BD",
    skyHorizon: "#DFE7EE",
    fog: "#DAE3EA",
    sunPos: [-26, 36, 22],
    sunColor: "#FFF6E8",
    sunIntensity: 3.1,
    hemiSky: "#D6E6F4",
    hemiGround: "#787D72",
    hemiIntensity: 0.88,
    fillColor: "#B8CEE2",
    fillIntensity: 0.65,
    envIntensity: 1.05,
    exposure: 1.04,
    windowGlow: 0.05,
    practicalGlow: 0.1,
  },
  golden: {
    id: "golden",
    label: "Golden Hour",
    sky: "#BA8A6C",
    skyZenith: "#37435E",
    skyHorizon: "#EC9F6E",
    fog: "#C28662",
    sunPos: [-36, 9.5, 18],
    sunColor: "#FFA55C",
    sunIntensity: 3.0,
    hemiSky: "#F0B68A",
    hemiGround: "#544A40",
    hemiIntensity: 0.72,
    fillColor: "#7589AD",
    fillIntensity: 0.38,
    envIntensity: 0.88,
    exposure: 1.0,
    windowGlow: 0.78,
    practicalGlow: 0.88,
  },
  night: {
    id: "night",
    label: "Night",
    sky: "#090D14",
    skyZenith: "#04060A",
    skyHorizon: "#131926",
    fog: "#0D121B",
    sunPos: [20, 28, -16],
    sunColor: "#7C97BF",
    sunIntensity: 0.42,
    hemiSky: "#2C3A52",
    hemiGround: "#080A0C",
    hemiIntensity: 0.36,
    fillColor: "#A67758",
    fillIntensity: 0.18,
    envIntensity: 0.32,
    exposure: 0.96,
    windowGlow: 1.0,
    practicalGlow: 1.0,
  },
};
