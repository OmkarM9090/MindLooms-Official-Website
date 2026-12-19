import Link from "next/link";
import { cn } from "@/lib/cn";
import {
  LOGO_FULL_VIEWBOX,
  LOGO_PALETTE,
  LOGO_SYMBOL_VIEWBOX,
  SYMBOL_PATHS,
  WORDMARK_PATHS,
  type LogoVariant,
} from "./logo-geometry";

type MarkProps = {
  variant?: LogoVariant;
  className?: string;
  /** Hook for the intro hand-off animation. */
  brandMark?: boolean;
};

/** Official Mindlooms curved symbol (0 0 204 93). Decorative by default; pair with a text label for context. */
export function LogoMark({ variant = "light", className, brandMark }: MarkProps) {
  const fill = LOGO_PALETTE[variant];
  return (
    <svg
      viewBox={LOGO_SYMBOL_VIEWBOX}
      className={cn("block", className)}
      aria-hidden="true"
      focusable="false"
      fill={fill}
      fillRule="evenodd"
      {...(brandMark ? { "data-brand-mark": "" } : {})}
    >
      <path d={SYMBOL_PATHS.leading} />
      <path d={SYMBOL_PATHS.arch} />
      <path d={SYMBOL_PATHS.terminal} />
    </svg>
  );
}

/** Complete official Mindlooms logo lock-up (symbol + lowercase wordmark with connected double-o). */
export function LogoFull({ variant = "light", className }: { variant?: LogoVariant; className?: string }) {
  const fill = LOGO_PALETTE[variant];
  return (
    <svg
      viewBox={LOGO_FULL_VIEWBOX}
      className={cn("block h-7 w-auto", className)}
      aria-hidden="true"
      focusable="false"
      fill={fill}
      fillRule="evenodd"
    >
      <path d={SYMBOL_PATHS.leading} />
      <path d={SYMBOL_PATHS.arch} />
      <path d={SYMBOL_PATHS.terminal} />
      <path d={WORDMARK_PATHS.main} />
      <path d={WORDMARK_PATHS.infinity} />
    </svg>
  );
}

/** Header / footer brand lock-up using the exact official Mindlooms SVG. */
export function BrandLink({
  variant = "light",
  className,
  logoClassName,
}: {
  variant?: LogoVariant;
  className?: string;
  logoClassName?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Mindlooms — home"
      className={cn("inline-flex min-h-11 items-center rounded-sm", className)}
    >
      <LogoFull variant={variant} className={cn("h-[26px] w-auto sm:h-[28px]", logoClassName)} />
    </Link>
  );
}
