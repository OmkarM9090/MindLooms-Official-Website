import { LogoMark } from "@/components/brand/Logo";
import { site } from "@/config/site";

const AMBITION = [
  { when: "Now", text: "A Mumbai-first society management platform, and immersive 3D websites for real estate." },
  { when: "Next", text: "Bringing the platform to housing communities and developers across India." },
  { when: "Then", text: "Technology products and digital experiences with relevance well beyond one market." },
];

export function Vision() {
  return (
    <section
      id="vision"
      data-theme="dark"
      aria-labelledby="vision-title"
      className="section overflow-hidden"
    >
      {/* Sideways typography — one line of brand, moving with scroll (transform only) */}
      <p
        aria-hidden="true"
        data-sideways
        className="pointer-events-none absolute left-0 top-10 select-none whitespace-nowrap font-display text-[clamp(5rem,16vw,16rem)] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--c-border)]"
      >
        {site.tagline} {site.tagline}
      </p>

      <div className="wrap relative pt-16 lg:pt-28">
        <div className="grid-12 items-center gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow">Vision</p>
            <h2 id="vision-title" data-fx="lines" className="mt-5 text-h1 font-semibold">
              Built in India. Designed for a connected world.
            </h2>
            <p className="lead mt-6 max-w-[52ch]">
              Mindlooms exists to build technology products and digital experiences that are good enough to matter
              beyond where they began. We are early, and we say so — this is an ambition we are building toward, not a
              claim about where we are today.
            </p>

            <ol data-fx="stagger" className="mt-12 max-w-xl">
              {AMBITION.map((a) => (
                <li key={a.when} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-line py-5">
                  <span className="mono-label pt-1 text-accent">{a.when}</span>
                  <span className="text-fg/90">{a.text}</span>
                </li>
              ))}
              <li className="border-t border-line" aria-hidden="true" />
            </ol>
          </div>

          <div className="col-span-12 flex justify-center lg:col-span-5 lg:justify-end">
            <div data-parallax="28" className="w-[min(18rem,70%)] lg:w-[min(24rem,100%)]">
              <LogoMark variant="dark" className="h-auto w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
