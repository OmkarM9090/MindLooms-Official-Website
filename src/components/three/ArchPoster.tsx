/**
 * Static architectural elevation of the concept development.
 * Serves as the initial paint, the no-WebGL / reduced-motion / mobile presentation,
 * and the cross-fade base while the 3D scene loads. Pure SVG, no assets to download.
 */
export function ArchPoster({ className }: { className?: string }) {
  const floorsA = Array.from({ length: 22 }, (_, i) => 560 - i * 20);
  const floorsB = Array.from({ length: 15 }, (_, i) => 560 - i * 20);
  return (
    <svg
      role="img"
      aria-label="Line illustration of a fictional residential development: two towers on a landscaped podium. Concept showcase."
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id="poster-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#101828" />
          <stop offset="1" stopColor="#182230" />
        </linearGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#poster-sky)" />
      {/* ground + site grid */}
      <g stroke="#2A3649" strokeWidth="1">
        {Array.from({ length: 14 }, (_, i) => (
          <line key={i} x1={i * 100 - 50} y1="600" x2={i * 100 - 50 + (i - 6) * 40} y2="700" />
        ))}
        <line x1="0" y1="600" x2="1200" y2="600" />
        <line x1="0" y1="640" x2="1200" y2="640" />
      </g>
      {/* podium */}
      <rect x="180" y="560" width="840" height="40" stroke="#667085" fill="#182230" />
      <line x1="180" y1="566" x2="1020" y2="566" stroke="#4A78FF" strokeWidth="2" />
      {/* tower A */}
      <rect x="360" y="120" width="200" height="440" stroke="#98A2B3" fill="#1D2939" />
      {floorsA.map((y) => (
        <line key={y} x1="360" x2="560" y1={y} y2={y} stroke="#344054" />
      ))}
      <g stroke="#FFD79A" strokeOpacity="0.55" strokeWidth="5">
        {[[390, 420], [450, 340], [510, 480], [420, 260], [480, 200], [390, 160], [510, 300]].map(([x, y]) => (
          <line key={`${x}${y}`} x1={x} x2={x + 26} y1={y} y2={y} />
        ))}
      </g>
      <line x1="352" y1="120" x2="568" y2="120" stroke="#4A78FF" strokeWidth="3" />
      {/* tower B */}
      <rect x="640" y="260" width="170" height="300" stroke="#98A2B3" fill="#182230" />
      {floorsB.map((y) => (
        <line key={y} x1="640" x2="810" y1={y} y2={y} stroke="#344054" />
      ))}
      <g stroke="#BFD3FF" strokeOpacity="0.5" strokeWidth="5">
        {[[660, 500], [720, 420], [770, 340], [680, 300]].map(([x, y]) => (
          <line key={`${x}${y}`} x1={x} x2={x + 24} y1={y} y2={y} />
        ))}
      </g>
      <line x1="632" y1="260" x2="818" y2="260" stroke="#4A78FF" strokeWidth="3" />
      {/* pool + trees */}
      <rect x="230" y="556" width="150" height="6" fill="#1746D1" />
      {[210, 260, 880, 930, 980, 150, 1070, 1120].map((x, i) => (
        <g key={x} stroke="#3F5A59">
          <line x1={x} y1="600" x2={x} y2={575 - (i % 3) * 8} />
          <circle cx={x} cy={558 - (i % 3) * 8} r="15" fill="#1B2D2E" />
        </g>
      ))}
    </svg>
  );
}
