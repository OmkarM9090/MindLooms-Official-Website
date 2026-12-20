/**
 * Static precision fallback for Kinetic Surface — derived from the exact beveled hexagonal
 * architectural panel lattice in Mineral, Charcoal, Champagne, and Copper tones.
 * Rendered immediately on SSR/first paint and preserved for reduced-motion or non-WebGL devices.
 */

const COLS = 9;
const ROWS = 8;
const R = 34;
const DX = R * 1.78;
const DY = R * 1.56;

function hexPoints(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k - Math.PI / 6;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

const PANELS = Array.from({ length: ROWS }, (_, row) =>
  Array.from({ length: COLS }, (_, col) => {
    const cx = 60 + col * DX + (row % 2 === 1 ? DX * 0.5 : 0);
    const cy = 54 + row * DY;
    const h = (row * 13 + col * 7) % 19;
    let fill = "#292B28";
    if (h < 5) fill = "#111111";
    else if (h < 11) fill = "#292B28";
    else if (h < 15) fill = "#D6D5D0";
    else if (h < 18) fill = "#ECE9E4";
    else fill = "#A85D3A";
    const accent = h === 18 || h === 7;
    return { key: `${row}-${col}`, cx, cy, fill, accent };
  }),
).flat();

export function KineticPoster({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 460"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="kinetic-copper-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D9C5AA" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#A85D3A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#292B28" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {PANELS.map((p) => (
        <g key={p.key}>
          <polygon
            points={hexPoints(p.cx, p.cy, R * 0.92)}
            fill={p.fill}
            stroke={p.accent ? "#C48A67" : "#41433E"}
            strokeOpacity={p.accent ? 0.55 : 0.25}
            strokeWidth="1"
          />
          <polygon
            points={hexPoints(p.cx - 1.5, p.cy - 1.5, R * 0.72)}
            fill={p.accent ? "url(#kinetic-copper-sheen)" : "none"}
            stroke="#FFFFFF"
            strokeOpacity={p.fill === "#111111" || p.fill === "#292B28" ? 0.08 : 0.35}
            strokeWidth="0.75"
          />
        </g>
      ))}
    </svg>
  );
}
