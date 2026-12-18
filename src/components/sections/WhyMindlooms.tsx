import { ArrowUpRight } from "lucide-react";
import { commitments, principles } from "@/config/content";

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
                Seven principles shape what we build and how we work — written as commitments, so you can hold us to
                them.
              </p>
            </div>
          </div>

          <ol data-fx="stagger" className="col-span-12 lg:col-span-7 lg:col-start-6">
            {principles.map((p, i) => (
              <li key={p.title} className="group border-t border-line-strong py-7 first:border-t-0 first:pt-0 lg:py-8">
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
                    <p className="mt-3 max-w-[56ch] text-muted">{p.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-20 border-t border-line-strong pt-10 lg:mt-28">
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
