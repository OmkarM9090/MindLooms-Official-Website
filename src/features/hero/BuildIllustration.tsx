import { useId } from "react";

function Requests() {
  return ["Leak reported", "Repair assigned", "Resolved"].map((label, i) => (
    <g key={label} transform={`translate(${50 + i * 52} ${40 + i * 86})`}>
      <g data-part="">
        <rect width="342" height="68" rx="15" fill="var(--color-dark-elevated)" stroke="var(--c-border-strong)" />
        <circle cx="34" cy="34" r="17" fill="var(--color-dark)" stroke="var(--color-copper-soft)" />
        <path data-trace="" pathLength="1" d="M27 34l5 5 10-11" stroke="var(--color-champagne)" strokeWidth="2" fill="none" />
        <text x="68" y="41" fontSize="20" fill="var(--c-text)">{label}</text>
        <path d="M285 30h36m-36 9h24" stroke="var(--c-border-strong)" strokeWidth="3" />
        {i < 2 && <path d="M34 68v52q0 10 10 10h8" stroke="var(--color-copper-soft)" fill="none" />}
      </g>
    </g>
  ));
}

function Building() {
  return (
    <>
      <g fill="none" stroke="var(--c-border-strong)">
        <path d="M30 247l250 72 235-95-250-71zM46 218l293 87M161 184l275 81M135 286l257-103M211 307l271-102" />
        <path strokeDasharray="4 4" d="M116 266V49M319 310V11M432 238V33" />
      </g>
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} transform={`translate(116 ${207 - 31 * i})`}>
          <g data-part="" stroke="var(--color-champagne)" strokeLinejoin="round">
            <path d="M0 0l203 48v32L0 32z" fill="var(--color-dark-elevated)" />
            <path d="M203 48L316 1v32l-113 47z" fill="var(--color-ink)" />
            {Array.from({ length: 7 }, (_, n) => (
              <path key={n} d="M0 0l23 5v18L0 18z" transform={`translate(${6 + n * 28} ${6 + n * 6.6})`}
                fill={i === 3 && n === 4 ? "var(--color-champagne)" : "var(--color-copper-soft)"}
                opacity={i === 3 && n === 4 ? 1 : .26} />
            ))}
            {Array.from({ length: 4 }, (_, n) => (
              <path key={n} d="M0 0l21-9v17L0 17z" transform={`translate(${210 + n * 27} ${51 - n * 11.25})`}
                fill="var(--color-champagne)" opacity=".36" />
            ))}
            <path d="M0 0l113-44L316 1 203 48z" fill="var(--color-mineral)" />
            <path d="M0 0l203 48L316 1" strokeWidth="4" fill="none" />
          </g>
        </g>
      ))}
    </>
  );
}

function Automation() {
  return (
    <>
      <path d="M70 160H270V64H459M270 160v96H459" stroke="var(--color-copper-soft)" fill="none" strokeDasharray="5 5" />
      <path data-trace="" pathLength="1" d="M70 160H270V64H459" fill="none" strokeWidth="3" stroke="var(--color-champagne)" />
      {[[70, 160, "Enquiry"], [270, 160, "Route"], [459, 64, "Assign"], [459, 256, "Review"]].map(([x, y, label], i) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <g data-part="">
            <circle r="48" fill="var(--color-dark-elevated)" stroke="var(--c-border-strong)" />
            <circle r="36" fill="var(--color-dark)" stroke="var(--color-copper-soft)" />
            <path d={["M-18-12H18V12H-18ZM-18-12L0 2 18-12", "M-18 0H0V-16H16M0 0V16H16", "M-16 0L-5 11 16-11", "M-16-10H16M-16 0H16M-16 10H5"][i]}
              strokeWidth="2.5" stroke="var(--color-champagne)" fill="none" />
            <text y="73" textAnchor="middle" fontSize="19" fill="var(--c-text)">{label}</text>
          </g>
        </g>
      ))}
    </>
  );
}

export function BuildIllustration({ index }: { index: number }) {
  const id = useId();
  return (
    <svg viewBox="0 0 540 340" className="mx-auto w-full max-w-[36rem]" aria-hidden="true">
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".9" fill="var(--c-border-strong)" />
        </pattern>
        <radialGradient id={id + "light"}>
          <stop stopColor="var(--color-copper)" stopOpacity=".26" />
          <stop offset="1" stopColor="var(--color-copper)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="540" height="340" fill={`url(#${id})`} />
      <rect width="540" height="340" fill={`url(#${id}light)`} />
      {index === 0 ? <Requests /> : index === 1 ? <Building /> : <Automation />}
    </svg>
  );
}
