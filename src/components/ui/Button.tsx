import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "quiet";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  quiet: "btn-quiet",
};

type CommonProps = {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonLinkProps = CommonProps & { href: string; external?: boolean; onClick?: () => void };

/** Navigation CTA — always a real link (keyboard + SEO friendly). */
export function ButtonLink({
  href,
  variant = "primary",
  arrow = true,
  external,
  className,
  children,
  onClick,
}: ButtonLinkProps) {
  const classes = cn("btn", variantClass[variant], className);
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="arrow" size={18} strokeWidth={1.75} aria-hidden="true" />}
    </>
  );
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}

type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { loading?: boolean };

export function Button({
  variant = "primary",
  arrow,
  loading,
  className,
  children,
  disabled,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn("btn", variantClass[variant], className)}
      disabled={disabled}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <span className="btn-spinner" aria-hidden="true" />}
      {children}
      {arrow && !loading && <ArrowRight className="arrow" size={18} strokeWidth={1.75} aria-hidden="true" />}
    </button>
  );
}
