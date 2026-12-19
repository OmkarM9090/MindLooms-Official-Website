import { Check } from "lucide-react";
import { processSteps } from "@/config/content";

/**
 * Progressive stacked layout using CSS `position: sticky` (smooth, no JS pinning).
 * PageMotion adds a gentle scale-back to earlier cards on desktop via data-fx="stack".
 */
export function Process() {
  return (
    <section id="process" data-theme="white" aria-labelledby="process-title" className="section">
      <div className="wrap">
        <div className="grid-12 gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow">How we work</p>
            <h2 id="process-title" data-fx="lines" className="mt-5 text-h1 font-semibold">
              From the first question to a product that evolves.
            </h2>
          </div>
          <p className="lead col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
            Five stages, each with something concrete you can review. Here is what working with Mindlooms involves.
          </p>
        </div>

        <ol data-fx="stack" className="mt-14 flex flex-col gap-4 lg:mt-20 lg:gap-0">
          {processSteps.map((s, i) => (
            <li
              key={s.n}
              style={{ top: `calc(5.5rem + ${i * 0.875}rem)` }}
              className="origin-top rounded-lg border border-line bg-surface p-6 shadow-raise md:sticky md:p-10 lg:mb-6 lg:p-12"
            >
              <div className="grid gap-8 lg:grid-cols-[minmax(0,10rem)_1fr_minmax(0,20rem)] lg:gap-12">
                <p
                  aria-hidden="true"
                  className="font-display text-[clamp(3.5rem,7vw,6rem)] font-semibold leading-none tracking-[-0.06em] text-copper-dark"
                >
                  {s.n}
                </p>
                <div>
                  <h3 className="font-display text-h2 font-semibold">
                    <span className="sr-only">{s.n} — </span>
                    {s.title}
                  </h3>
                  <p className="lead mt-4 max-w-[44ch] text-[1.0625rem]">{s.text}</p>
                </div>
                <div>
                  <p className="mono-label text-muted">What you get</p>
                  <ul className="mt-4 flex flex-col gap-3">
                    {s.gets.map((g) => (
                      <li key={g} className="flex items-start gap-3 text-[0.9375rem]">
                        <Check size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-mineral" aria-hidden="true" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
