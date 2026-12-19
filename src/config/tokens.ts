/**
 * Mindlooms design tokens — Mineral & Copper (TypeScript mirror).
 * CSS tokens live in src/app/globals.css (@theme). Values here exist for JS consumers
 * (GSAP, Three.js, OG image) and must be kept in sync with the CSS.
 */

export const colors = {
  // Base surfaces
  bgMain: "#FFFFFF",
  black: "#111111",
  warmPorcelain: "#F5F3EF",
  elevatedLight: "#FAF9F6",
  deepCarbon: "#1C1D1B",
  elevatedDark: "#292B28",

  // Complementary creative colours
  copper: "#A85D3A",
  copperDark: "#85462B",
  copperSoft: "#C48A67",
  champagne: "#D9C5AA",
  mineralGreen: "#526B60",
  softSage: "#DCE5DC",

  // Typography
  textPrimary: "#111111",
  textSecondary: "#414440",
  textMuted: "#62645F",
  textInverse: "#FAFAF8",
  textInverseSecondary: "#C5C7C1",

  // Borders
  borderLight: "#E3E1DB",
  borderLightStrong: "#C9C7C0",
  borderDark: "#41433E",

  // Semantic states (functional only)
  success: "#166534",
  warning: "#92400E",
  error: "#991B1B",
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
    instant: 0.14,
    fast: 0.24,
    base: 0.55,
    slow: 0.8,
    cinematic: 1.55,
  },
  /** GSAP eases. Controlled, precise, architectural. */
  ease: {
    out: "power3.out",
    expo: "expo.out",
    inOut: "power2.inOut",
    soft: "sine.inOut",
    linear: "none",
  },
  stagger: { tight: 0.05, base: 0.08, loose: 0.12 },
  distance: { sm: 12, md: 24, lg: 40 },
} as const;

export const intro = {
  /** Hard cap after which the intro is removed no matter what (ms). */
  hardTimeoutMs: 2100,
  storageKey: "ml-intro",
  doneEvent: "ml:intro-done",
} as const;

/** Documented performance budget (see docs/QA_REPORT.md). */
export const performanceBudget = {
  lcpMs: 2500,
  inpMs: 200,
  cls: 0.1,
  initialJsKbGzip: 260,
  threeChunkKbGzip: 220,
} as const;
