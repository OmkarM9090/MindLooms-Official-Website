import { ArrowUpRight } from "lucide-react";
import { commitments, principles } from "@/config/content";

/**
 * Consolidated Why Mindlooms section.
 * Combines core principles with the key philosophy ("built to make businesses work better"),
 * connected-intelligence engineering message, and the India-to-world ambition statement.
 */
export function WhyMindlooms() {
  return (
    <section id="why" aria-labelledby="why-title" className="section">
      <div className="wrap">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">Why Mindlooms</p>
              <h2 id="why-title" data-fx="lines" className="mt-5 text-h1 font-semibold">
                Designed with intent. Engineered for what comes next.
              </h2>
              <p className="lead mt-6">
                We believe the most valuable technology is not just built to work — it is built to make businesses work
                better. From fragmented spreadsheets and disconnected tools to one connected system, we bring software
                engineering, intelligent automation and immersive digital craftsmanship together.
              </p>
              <p className="mt-6 border-l-2 border-copper pl-4 font-display text-[1.0625rem] font-medium text-fg">
                Built in India. Designed for a connected world.
              </p>
            </div>
          </div>

          <ol data-fx="stagger" className="col-span-12 lg:col-span-7 lg:col-start-6">
            {principles.map((p, i) => (
              <li key={p.title} className="group border-t border-line-strong py-6 first:border-t-0 first:pt-0 lg:py-7">
                <div className="grid gap-x-8 gap-y-3 sm:grid-cols-[3rem_1fr]">
                  <span className="mono-label pt-2 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="flex items-start justify-between gap-4 font-display text-h3 font-semibold transition-colors group-hover:text-accent">
                      {p.title}
                      <ArrowUpRight
                        aria-hidden="true"
                        size={22}
                        strokeWidth={1.5}
                        className="mt-2 shrink-0 -translate-x-1 translate-y-1 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                      />
                    </h3>
                    <p className="mt-2.5 max-w-[56ch] text-muted">{p.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 border-t border-line-strong pt-10 lg:mt-24">
          <p className="mono-label text-muted">What you can verify today</p>
          <ul data-fx="stagger" className="mt-6 grid gap-8 md:grid-cols-3 md:gap-10">
            {commitments.map((c) => (
              <li key={c.title}>
                <p className="font-display text-h4 font-semibold">{c.title}</p>
                <p className="mt-2 text-[0.9375rem] text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
