"use client";

import { useCallback, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/Button";
import { ProductDashboard, WALKTHROUGH_STEPS } from "./ProductDashboard";
import { cn } from "@/lib/cn";

const AUDIENCES = [
  {
    who: "Society committees",
    benefit: "One place to see requests, dues and notices, with a clear record of every decision made.",
  },
  {
    who: "Property managers & developers",
    benefit: "Operate several communities consistently and carry a project from handover into daily management.",
  },
  {
    who: "Security staff",
    benefit: "Fast, guided visitor and gate workflows that replace paper registers and phone calls.",
  },
  {
    who: "Residents",
    benefit: "Raise a request, approve a visitor or read a notice from one app, and see what happened next.",
  },
];

/**
 * Scroll-triggered product walkthrough.
 * Desktop: the stage is pinned with CSS `position: sticky` (no JS pin spacers → smoother, reverse-safe);
 * GSAP ScrollTrigger only reads progress. Mobile: no pinning — the same steps are controlled by tabs.
 */
export function ProductWalkthrough() {
  const [step, setStep] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const stepRef = useRef(0);

  const update = useCallback((i: number) => {
    if (stepRef.current !== i) {
      stepRef.current = i;
      setStep(i);
    }
  }, []);

  useGSAP(
    () => {
      const el = track.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(progress.current, { scaleY: 0, transformOrigin: "top" });
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            update(Math.min(WALKTHROUGH_STEPS.length - 1, Math.floor(self.progress * WALKTHROUGH_STEPS.length)));
            gsap.set(progress.current, { scaleY: self.progress });
          },
        });
      });
    },
    { scope: track },
  );

  const goTo = (i: number) => {
    const el = track.current;
    if (el && window.matchMedia("(min-width: 1024px)").matches) {
      const scrollable = el.offsetHeight - window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY + (scrollable * (i + 0.5)) / WALKTHROUGH_STEPS.length;
      window.scrollTo({ top, behavior: "smooth" });
    }
    update(i);
  };

  return (
    <section id="platform" aria-labelledby="platform-title" className="relative bg-bg">
      <div ref={track} className="lg:h-[220vh]">
        <div className="lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center lg:pt-[72px]">
          <div className="wrap w-full py-14 lg:py-4">
            <div className="grid-12 items-center gap-y-8 lg:gap-y-10">
              <div className="col-span-12 lg:col-span-4">
                <p className="eyebrow">Mindlooms Property</p>
                <h2 id="platform-title" data-fx="lines" className="mt-4 text-[clamp(1.875rem,1.1rem+2.1vw,3rem)] font-semibold leading-[1.06] tracking-[-0.035em] lg:mt-3 lg:leading-[1.04] xl:mt-5">
                  Housing society management, as one connected system.
                </h2>
                <p className="lead mt-4 text-[1rem] sm:text-[1.0625rem] lg:mt-3 xl:mt-5">
                  Manage visitors, security, accounts, maintenance and resident communication through one intelligent
                  platform designed for modern residential communities.
                </p>

                {/* Mobile compact stage selector */}
                <div className="mt-6 grid grid-cols-2 gap-2 lg:hidden" role="tablist" aria-label="Walkthrough stages">
                  {WALKTHROUGH_STEPS.map((s, i) => (
                    <button
                      key={s.label}
                      type="button"
                      role="tab"
                      aria-selected={step === i}
                      onClick={() => update(i)}
                      className={cn(
                        "flex min-h-11 items-center gap-2 rounded-sm border px-3 py-2 text-left text-[0.875rem] font-medium transition-colors",
                        step === i
                          ? "border-ink bg-ink text-white"
                          : "border-line bg-surface text-fg hover:border-line-strong",
                      )}
                    >
                      <span className={cn("mono-label text-[0.6875rem]", step === i ? "text-copper-soft" : "text-muted")}>
                        0{i + 1}
                      </span>
                      <span className="truncate">{s.short}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-[0.9375rem] text-muted lg:hidden">{WALKTHROUGH_STEPS[step].summary}</p>

                <div className="relative mt-8 hidden pl-6 lg:mt-5 lg:block xl:mt-8">
                  <span aria-hidden="true" className="absolute bottom-2 left-0 top-2 w-px bg-line" />
                  <span ref={progress} aria-hidden="true" className="absolute bottom-2 left-0 top-2 hidden w-px bg-copper lg:block" />
                  <ol className="flex flex-col" aria-label="Walkthrough steps">
                    {WALKTHROUGH_STEPS.map((s, i) => (
                      <li key={s.label}>
                        <button
                          type="button"
                          onClick={() => goTo(i)}
                          aria-current={step === i ? "step" : undefined}
                          className={cn(
                            "group flex min-h-10 w-full items-baseline gap-3 py-1.5 text-left transition-colors xl:min-h-11 xl:py-2",
                            step === i ? "text-fg" : "text-muted hover:text-fg",
                          )}
                        >
                          <span className="mono-label w-5 shrink-0">0{i + 1}</span>
                          <span>
                            <span className="block font-display text-[1.0625rem] font-semibold tracking-[-0.02em]">{s.label}</span>
                            <span
                              className={cn(
                                "grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-loom)]",
                                step === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                              )}
                            >
                              <span className="overflow-hidden text-[0.9375rem] text-muted">{s.summary}</span>
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
                <p className="sr-only" aria-live="polite">
                  Step {step + 1} of 4: {WALKTHROUGH_STEPS[step].label}
                </p>

                <div className="mt-8 hidden flex-wrap items-center gap-x-5 gap-y-2 lg:mt-5 lg:flex xl:mt-8">
                  <ButtonLink href="/products/society-management">Explore the platform</ButtonLink>
                  <ButtonLink href="/contact?interest=society-management" variant="quiet">
                    Request a demo
                  </ButtonLink>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-8">
                <div data-fx="zoom" className="[perspective:1400px]">
                  <ProductDashboard step={step} />
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 lg:hidden">
                  <ButtonLink href="/products/society-management">Explore the platform</ButtonLink>
                  <ButtonLink href="/contact?interest=society-management" variant="quiet">
                    Request a demo
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Practical benefits by role — an index, not a feature checklist */}
      <div className="wrap pb-16 lg:pb-24 lg:pt-8">
        <h3 data-fx="reveal" className="mono-label text-muted">
          Who it is built for
        </h3>
        <div data-fx="stagger" className="mt-6 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a) => (
            <div key={a.who} className="border-t border-line-strong py-6 pr-6">
              <p className="font-display text-h4 font-semibold">{a.who}</p>
              <p className="mt-3 text-[0.9375rem] text-muted">{a.benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
