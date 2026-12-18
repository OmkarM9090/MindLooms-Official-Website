/**
 * Mindlooms design tokens (TypeScript mirror).
 * CSS tokens live in src/app/globals.css (@theme). Values here exist for JS consumers
 * (GSAP, Three.js, OG image) and must be kept in sync with the CSS.
 */

export const colors = {
  cobalt: "#1746D1", // Royal Cobalt — primary
  cobaltHover: "#1239A8",
  cobaltActive: "#0E2D87",
  azure: "#4A78FF", // Secondary Blue — motion + decorative accents
  azureSoft: "#A9C0FF",
  obsidian: "#101828",
  obsidian800: "#182230",
  obsidian700: "#1D2939",
  obsidian600: "#344054",
  porcelain: "#F7F8FA",
  white: "#FFFFFF",
  muted: "#667085", // Secondary text (4.5:1+ on white and porcelain)
  mutedOnDark: "#98A2B3",
  success: "#067647",
  warning: "#B54708",
  error: "#B42318",
} as const;

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

/** Media queries shared by GSAP matchMedia and hooks. */
export const mq = {
  reduce: "(prefers-reduced-motion: reduce)",
  noMotionPref: "(prefers-reduced-motion: no-preference)",
  desktop: `(min-width: ${breakpoints.lg}px)`,
  mobile: `(max-width: ${breakpoints.lg - 1}px)`,
  finePointer: "(hover: hover) and (pointer: fine)",
} as const;

export const motionTokens = {
  duration: {
    instant: 0.12,
    fast: 0.28,
    base: 0.7,
    slow: 1.0,
    cinematic: 1.4,
  },
  /** GSAP eases. One language: decisive entry (expo/power3 out), symmetrical for scrubbed state. */
  ease: {
    out: "power3.out",
    expo: "expo.out",
    inOut: "power2.inOut",
    soft: "sine.inOut",
    linear: "none",
  },
  stagger: { tight: 0.06, base: 0.09, loose: 0.14 },
  distance: { sm: 16, md: 28, lg: 48 },
} as const;

export const intro = {
  /** Hard cap after which the intro is removed no matter what (ms). */
  hardTimeoutMs: 3000,
  storageKey: "ml-intro",
  doneEvent: "ml:intro-done",
} as const;

/** Documented performance budget (see docs/QA_REPORT.md). */
export const performanceBudget = {
  lcpMs: 2500,
  inpMs: 200,
  cls: 0.1,
  initialJsKbGzip: 260, // measured 259 KB for "/" (target: trim further by deferring GSAP until idle)
  threeChunkKbGzip: 220,
} as const;
