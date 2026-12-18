/**
 * Mindlooms woven-M mark — single source of truth for geometry.
 *
 * ASSET STATUS: the approved vector logo was NOT present in the repository when this
 * site was built (see docs/BLOCKERS.md). This file contains a provisional construction
 * of the woven M (two ribbons that cross once, over/under) so that the site, the Intelligence
 * Loom intro and the favicon all share ONE geometry definition.
 *
 * To install the approved logo: replace LOGO_STROKES with the approved paths (keep the
 * draw order = weave order). Every consumer (header, footer, intro, icon) updates automatically.
 *
 * Draw order is the weave: later strokes pass OVER earlier ones, separated by a "gap" halo.
 */

export const LOGO_VIEWBOX = "0 0 96 96";
export const LOGO_STROKE_WIDTH = 12;
export const LOGO_HALO_WIDTH = 19;

export type LogoStroke = {
  id: string;
  d: string;
  tone: "a" | "b";
  halo: boolean;
};

/** Two ribbons, each a stem + diagonal, crossing once at the valley: the left ribbon passes OVER the right. */
export const LOGO_STROKES: LogoStroke[] = [
  { id: "ribbon-r", d: "M76 88 V14 L44 62", tone: "b", halo: false },
  { id: "ribbon-l", d: "M20 88 V14 L52 62", tone: "a", halo: true },
];

export const LOGO_PALETTE = {
  light: { a: "#1746D1", b: "#4A78FF" },
  /** Reversed variant for obsidian surfaces (cobalt alone is only 2.4:1 on obsidian). */
  dark: { a: "#4A78FF", b: "#A9C0FF" },
} as const;

export type LogoVariant = keyof typeof LOGO_PALETTE;
