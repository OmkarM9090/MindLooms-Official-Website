import { ImageResponse } from "next/og";
import { LOGO_FULL_VIEWBOX, SYMBOL_PATHS, WORDMARK_PATHS } from "@/components/brand/logo-geometry";

export const alt = "Mindlooms — Technology, thoughtfully woven.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          padding: 80,
          color: "#111111",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg width="318" height="50" viewBox={LOGO_FULL_VIEWBOX} fill="#111111" fillRule="evenodd">
            <path d={SYMBOL_PATHS.leading} />
            <path d={SYMBOL_PATHS.arch} />
            <path d={SYMBOL_PATHS.terminal} />
            <path d={WORDMARK_PATHS.main} />
            <path d={WORDMARK_PATHS.infinity} />
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 100, fontWeight: 700, letterSpacing: -4.5, lineHeight: 0.98, maxWidth: 940 }}>
            Technology, thoughtfully woven.
          </div>
          <div style={{ fontSize: 30, color: "#62645F" }}>
            Society management software · Immersive 3D websites · Intelligent automation
          </div>
        </div>
        <div style={{ height: 4, width: 220, background: "#A85D3A" }} />
      </div>
    ),
    size,
  );
}
