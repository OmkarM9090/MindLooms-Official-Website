import { ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroTracks } from "./HeroTracks";
import { HeroVisual } from "./HeroVisual";
import { primaryCta, site } from "@/config/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="home-hero relative isolate grid min-h-svh place-items-center overflow-hidden bg-bg text-center">
        <HeroVisual />
        <div className="wrap relative py-24">
          <p data-hero className="eyebrow max-sm:text-[clamp(.625rem,3vw,.8125rem)]">
            {site.brandLabel}
          </p>
          <h1 id="hero-title" data-hero data-hero-lines className="mx-auto mt-6 font-semibold">
            Technology, thoughtfully woven.
          </h1>
          <p data-hero className="lead mx-auto mt-6 max-w-[32rem] text-balance text-fg-secondary max-sm:max-w-[32ch] max-sm:text-base">
            We build software for daily operations and interactive 3D websites for real estate.
          </p>
          <div data-hero className="mt-8 flex flex-wrap items-center justify-center gap-3 max-sm:flex-col">
            <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
            <ButtonLink href="#build" variant="secondary" arrow={false}>
              Explore what we build
              <ArrowDown size={17} strokeWidth={1.75} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
      <HeroTracks />
    </section>
  );
}
