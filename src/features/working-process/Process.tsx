import { Check } from "lucide-react";
import { processSteps } from "@/config/content";

/**
 * Compact 3-stage working process (Discover -> Design & Engineer -> Refine & Evolve).
 * Responsive 3-column grid on desktop, stacked naturally on mobile (no full-height pinning).
 */
export function Process() {
  return (
    <section id="process" data-theme="white" aria-labelledby="process-title" className="section border-t border-line">
      <div className="wrap">
        <div className="grid-12 gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow">How we work</p>
            <h2 id="process-title" data-fx="lines" className="mt-5 text-h1 font-semibold">
              From the first question to a product that evolves.
            </h2>
          </div>
          <p className="lead col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
            Three focused stages, each with concrete deliverables you can review.
          </p>
        </div>

        <ol data-fx="stagger" className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-3">
          {processSteps.map((s) => (
            <li
              key={s.n}
              className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6 shadow-raise lg:p-8"
            >
              <div>
                <p
                  aria-hidden="true"
                  className="font-display text-[clamp(2.5rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.05em] text-copper-dark"
                >
                  {s.n}
                </p>
                <h3 className="mt-4 font-display text-h3 font-semibold">
                  <span className="sr-only">{s.n} — </span>
                  {s.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{s.text}</p>
              </div>

              <div className="mt-8 border-t border-line pt-5">
                <p className="mono-label text-muted">What you get</p>
                <ul className="mt-3 flex flex-col gap-2.5">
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
    </section>
  );
}
