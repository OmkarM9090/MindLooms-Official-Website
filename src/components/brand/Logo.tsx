import Link from "next/link";
import { cn } from "@/lib/cn";
import {
  LOGO_HALO_WIDTH,
  LOGO_PALETTE,
  LOGO_STROKES,
  LOGO_STROKE_WIDTH,
  LOGO_VIEWBOX,
  type LogoVariant,
} from "./logo-geometry";

type MarkProps = {
  variant?: LogoVariant;
  className?: string;
  /** Hook for the intro hand-off animation. */
  brandMark?: boolean;
};

/** The woven M symbol. Decorative by default; pair with a text label for context. */
export function LogoMark({ variant = "light", className, brandMark }: MarkProps) {
  const palette = LOGO_PALETTE[variant];
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={cn("block", className)}
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeLinejoin="bevel"
      {...(brandMark ? { "data-brand-mark": "" } : {})}
    >
      {LOGO_STROKES.map((s) => (
        <g key={s.id} data-logo-stroke={s.id}>
          {s.halo && (
            <path
              d={s.d}
              pathLength={1}
              data-halo=""
              strokeWidth={LOGO_HALO_WIDTH}
              style={{ stroke: "var(--c-logo-gap)" }}
            />
          )}
          <path
            d={s.d}
            pathLength={1}
            data-main=""
            stroke={palette[s.tone]}
            strokeWidth={LOGO_STROKE_WIDTH}
          />
        </g>
      ))}
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display text-[1.375rem] font-semibold leading-none tracking-[-0.045em]",
        className,
      )}
    >
      mindlooms
    </span>
  );
}

/** Header / footer brand lock-up. */
export function BrandLink({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <Link
      href="/"
      aria-label="Mindlooms — home"
      className={cn("inline-flex min-h-11 items-center gap-2.5 rounded-sm", className)}
    >
      <LogoMark brandMark className={cn("h-8 w-8", markClassName)} />
      <Wordmark />
    </Link>
  );
}
