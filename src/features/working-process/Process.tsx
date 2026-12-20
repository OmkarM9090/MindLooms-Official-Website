import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { processSteps } from "@/config/content";

/**
 * Compact 3-stage working process (Discover -> Design & Engineer -> Refine & Evolve).
 * Responsive 3-column grid on desktop, stacked naturally on mobile (no full-height pinning).
 */
export function Process() {
  return (
    <section
      id="process"
      data-theme="white"
      aria-labelledby="process-title"
      className="border-t border-line py-16 lg:flex lg:min-h-[calc(100svh-4.5rem)] lg:items-center lg:py-6 xl:py-16"
    >
      <div className="wrap w-full">
        <div className="grid-12 gap-y-4">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow">How we work</p>
            <h2 id="process-title" data-fx="lines" className="mt-3 text-h1 font-semibold lg:mt-2.5 lg:text-[clamp(1.875rem,1.2rem+2vw,3rem)]">
              From the first question to a product that evolves.
            </h2>
          </div>
          <p className="lead col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
            Three focused stages, each with concrete deliverables you can review.
          </p>
        </div>

        <div className="relative mt-8 lg:mt-5 xl:mt-10">
          {/* Desktop copper loom connector across stages 01 -> 02 -> 03 */}
          <div
            data-fx="rule"
            aria-hidden="true"
            className="mb-4 hidden h-px w-full bg-gradient-to-r from-copper via-copper-soft/70 to-line lg:block xl:mb-5"
          />

          <ol data-fx="mobile-stack" data-desktop-cascade className="grid gap-6 lg:grid-cols-3 lg:gap-5 xl:gap-6">
            {processSteps.map((s, i) => (
              <li
                key={s.n}
                style={{ "--stack-i": i } as CSSProperties}
                className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-line bg-surface p-6 shadow-float will-change-transform max-lg:sticky max-lg:top-[calc(5rem+var(--stack-i)*0.75rem)] lg:p-5 lg:shadow-raise lg:transition-[transform,border-color,box-shadow] lg:duration-300 lg:hover:-translate-y-1.5 lg:hover:border-copper-soft/60 lg:hover:shadow-float xl:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 hidden h-[2px] origin-left scale-x-0 bg-copper transition-transform duration-500 ease-[var(--ease-loom)] group-hover:scale-x-100 lg:block"
                />
                <div>
                  <p
                    aria-hidden="true"
                    className="font-display text-[clamp(2.25rem,3.4vw,3.25rem)] font-semibold leading-none tracking-[-0.05em] text-copper-dark"
                  >
                    {s.n}
                  </p>
                  <h3 className="mt-3 font-display text-h3 font-semibold lg:mt-3.5">
                    <span className="sr-only">{s.n} — </span>
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
                </div>

                <div className="mt-5 border-t border-line pt-3.5 xl:mt-7 xl:pt-5">
                  <p className="mono-label text-muted">What you get</p>
                  <ul className="mt-2 flex flex-col gap-1.5 xl:mt-3 xl:gap-2.5">
                    {s.gets.map((g) => (
                      <li key={g} className="flex items-start gap-2.5 text-[0.9375rem]">
                        <Check size={17} strokeWidth={1.75} className="mt-0.5 shrink-0 text-mineral" aria-hidden="true" />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
