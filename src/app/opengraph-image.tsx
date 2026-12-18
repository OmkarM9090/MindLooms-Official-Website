import { ImageResponse } from "next/og";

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
          background: "#F7F8FA",
          padding: 80,
          color: "#101828",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 96 96" fill="none" strokeLinejoin="bevel">
            <path d="M76 88 V14 L44 62" stroke="#4A78FF" strokeWidth="12" />
            <path d="M20 88 V14 L52 62" stroke="#F7F8FA" strokeWidth="19" />
            <path d="M20 88 V14 L52 62" stroke="#1746D1" strokeWidth="12" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -2 }}>mindlooms</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -5, lineHeight: 0.98, maxWidth: 940 }}>
            Technology, thoughtfully woven.
          </div>
          <div style={{ fontSize: 30, color: "#667085" }}>
            Society management software · Immersive 3D websites · Intelligent automation
          </div>
        </div>
        <div style={{ height: 6, width: 220, background: "#1746D1" }} />
      </div>
    ),
    size,
  );
}
