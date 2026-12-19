export type LightingMode = "day" | "golden" | "night";

export type LightingPreset = {
  id: LightingMode;
  label: string;
  sky: string;
  fog: string;
  sunPos: [number, number, number];
  sunColor: string;
  sunIntensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  fillColor: string;
  fillIntensity: number;
  exposure: number;
  windowGlow: number;
  practicalGlow: number;
};

export const LIGHTING_PRESETS: Record<LightingMode, LightingPreset> = {
  day: {
    id: "day",
    label: "Daylight",
    sky: "#27303A",
    fog: "#27303A",
    sunPos: [-24, 34, 22],
    sunColor: "#FFF9F0",
    sunIntensity: 2.75,
    hemiSky: "#DCE6F2",
    hemiGround: "#2C2B28",
    hemiIntensity: 1.05,
    fillColor: "#C5D4E8",
    fillIntensity: 0.75,
    exposure: 1.08,
    windowGlow: 0.12,
    practicalGlow: 0.15,
  },
  golden: {
    id: "golden",
    label: "Golden Hour",
    sky: "#241E1C",
    fog: "#241E1C",
    sunPos: [-34, 11, 16],
    sunColor: "#FFB370",
    sunIntensity: 2.55,
    hemiSky: "#F2C59B",
    hemiGround: "#1C1A18",
    hemiIntensity: 0.85,
    fillColor: "#8EA4C2",
    fillIntensity: 0.45,
    exposure: 1.04,
    windowGlow: 0.65,
    practicalGlow: 0.75,
  },
  night: {
    id: "night",
    label: "Night",
    sky: "#121417",
    fog: "#121417",
    sunPos: [18, 28, -16],
    sunColor: "#9AB0CC",
    sunIntensity: 0.75,
    hemiSky: "#5A6C84",
    hemiGround: "#101112",
    hemiIntensity: 0.55,
    fillColor: "#C48A67",
    fillIntensity: 0.3,
    exposure: 0.98,
    windowGlow: 1.0,
    practicalGlow: 1.0,
  },
};
