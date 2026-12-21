import { useId } from "react";
import styles from "./journey.module.css";

// Each plane represents one part of the same workflow, from inputs to interface to review.
export function Blueprint({ stage }: { stage: number }) {
  const id = useId();
  const labels = [
    ["Constraints", "User needs", "Business goals"],
    ["Data", "Workflow", "Interface"],
    ["Performance", "Accessibility", "Usability"],
  ][stage];

  return (
    <svg viewBox="0 0 520 410" className={styles.drawing} data-step={stage} aria-hidden="true">
      <defs>
        <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".9" fill="var(--c-border-strong)" />
        </pattern>
        <linearGradient id={id + "glass"} x2="1" y2="1">
          <stop stopColor="white" />
          <stop offset=".65" stopColor="var(--color-porcelain)" stopOpacity=".95" />
          <stop offset="1" stopColor="var(--color-champagne)" stopOpacity=".76" />
        </linearGradient>
      </defs>
      <rect x="16" y="10" width="488" height="390" fill={`url(#${id})`} />
      <g stroke="var(--c-border-strong)" strokeDasharray="4 5" fill="none">
        <path d="M55 110V317 M227 24V389 M357 87V294 M185 175V369" />
        <path d="M16 291L332 133 M30 132L485 359 M32 225L410 36" />
      </g>
      {labels.map((label, i) => (
        <g data-part="" key={i} className={styles.layer}>
          <g transform={`matrix(1 -.5 1 .5 55 ${286 - i * 80})`}>
            <rect width="172" height="130" rx="9" y="7" x="-7" fill="var(--color-champagne)" stroke="var(--color-copper-soft)" />
            <rect width="172" height="130" rx="9" fill={`url(#${id}glass)`} stroke="var(--color-copper-dark)" />
            <g className={styles.notes} fill="var(--color-ink)" stroke="var(--color-ink)" strokeWidth="4">
              <circle cx="24" cy="24" r="5" fill="var(--color-copper)" stroke="none" />
              <path d="M40 24H122 M18 50H150 M18 65H130 M18 80H146 M18 95H88" opacity=".56" />
            </g>
            <g className={styles.system} fill="none" stroke="var(--color-ink)" strokeWidth="2">
              {i === 0 && [18,64,110].map(x => (
                <g transform={`translate(${x} 26)`} key={x}>
                  <rect width="36" height="74" rx="4" />
                  <path d="M8 16H28 M8 29H28 M8 42H28 M8 55H19" />
                </g>
              ))}
              {i === 1 && <>
                <path d="M32 65H85V30H138 M85 65V100H138" stroke="var(--color-copper)" strokeWidth="4" />
                <circle cx="32" cy="65" r="14" fill="white" />
                <circle cx="138" cy="30" r="14" fill="white" />
                <circle cx="138" cy="100" r="14" fill="white" />
              </>}
              {i === 2 && <>
                <rect x="12" y="12" width="148" height="106" rx="4" />
                <path d="M12 32H160 M49 32V118 M21 48H39 M21 59H39 M21 70H35 M64 88H145 M64 98H121" />
                <rect x="64" y="44" width="80" height="33" fill="var(--color-dark)" />
                <path d="M72 66L88 54L102 62L120 50L138 56" stroke="var(--color-champagne)" />
              </>}
            </g>
          </g>
          <g transform={`translate(341 ${284 - i * 80})`}>
            <path d="M0 0H29L45 -16H158" stroke="var(--color-copper-soft)" fill="none" />
            <circle r="4" fill="var(--color-copper-dark)" />
            <text x="44" y="-25" fill="var(--c-text)" fontSize="15" fontWeight="500">{label}</text>
            <g className={styles.check}>
              <circle r="12" fill="var(--color-mineral)" />
              <path d="M-6 0L-2 4L6 -5" stroke="white" strokeWidth="2" fill="none" />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
