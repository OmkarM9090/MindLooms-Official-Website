import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { primaryCta, site } from "@/config/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-bg">
      <div className="wrap relative z-10 flex flex-col justify-between pb-8 pt-24 lg:min-h-[100svh] lg:pb-[clamp(1.25rem,3vh,2.25rem)] lg:pt-[clamp(5.25rem,8vh,7.5rem)]">
        <div className="grid-12 flex-1 content-center gap-y-6 py-4 lg:py-[clamp(0.75rem,2vh,1.75rem)]">
          <div className="col-span-12 lg:col-span-7">
            <p data-hero className="eyebrow">
              {site.brandLabel}
            </p>
            <h1
              id="hero-title"
              data-hero
              data-hero-lines
              className="mt-4 text-display font-semibold lg:mt-[clamp(0.875rem,2vh,1.5rem)]"
            >
              Technology, thoughtfully woven.
            </h1>
            <p data-hero className="lead mt-5 max-w-[34rem] text-fg/80 lg:mt-[clamp(1rem,2.2vh,1.75rem)]">
              We build intelligent software products and immersive digital experiences for the way businesses evolve.
            </p>
            <div data-hero className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 lg:mt-[clamp(1.25rem,2.8vh,2.25rem)]">
              <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
              <ButtonLink href="#platform" variant="secondary" arrow={false}>
                Explore what we build
                <ArrowDownRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* What we do — stated plainly, with honest status */}
        <div data-hero className="relative z-10 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:max-w-[52rem]">
          <Link
            href="#platform"
            className="group flex min-h-[76px] flex-col justify-center gap-1 bg-surface px-5 py-3.5 transition-colors hover:bg-white lg:min-h-[80px]"
          >
            <span className="mono-label text-muted">01 · In development · pilot interest open</span>
            <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.02em] group-hover:text-accent">
              Society management platform
            </span>
          </Link>
          <Link
            href="#experiences"
            className="group flex min-h-[76px] flex-col justify-center gap-1 bg-surface px-5 py-3.5 transition-colors hover:bg-white lg:min-h-[80px]"
          >
            <span className="mono-label text-muted">02 · Taking project inquiries</span>
            <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.02em] group-hover:text-accent">
              Immersive 3D websites
            </span>
          </Link>
        </div>
      </div>

      {/* On desktop the sculpture sits behind the content; on small screens it is its own band below it. */}
      <HeroVisual />
    </section>
  );
}
