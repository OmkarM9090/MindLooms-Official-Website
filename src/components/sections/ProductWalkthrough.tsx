"use client";

import { useCallback, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/Button";
import { ProductDashboard, WALKTHROUGH_STEPS } from "@/components/sections/ProductDashboard";
import { cn } from "@/lib/cn";

const AUDIENCES = [
  {
    who: "Society committees",
    benefit: "One place to see requests, dues and notices — with a clear record of every decision made.",
  },
  {
    who: "Property managers & developers",
    benefit: "Operate several communities consistently, and carry a project from handover into day-to-day management.",
  },
  {
    who: "Security staff",
    benefit: "Fast, guided visitor and gate workflows that replace paper registers and phone calls.",
  },
  {
    who: "Residents",
    benefit: "Raise a request, approve a visitor or read a notice from one app — and see what happened next.",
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
      <div ref={track} className="lg:h-[300vh]">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:pt-[72px]">
          <div className="wrap w-full py-20 lg:py-0">
            <div className="grid-12 items-center gap-y-10">
              <div className="col-span-12 lg:col-span-4">
                <p className="eyebrow">Flagship product · In development</p>
                <h2 id="platform-title" data-fx="lines" className="mt-5 text-[clamp(2rem,1.1rem+2.3vw,3.125rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
                  Better-connected communities start here.
                </h2>
                <p className="lead mt-5 text-[1.0625rem]">
                  A connected operating system for residential communities and property management — from the gate to
                  the ledger. Follow one request through it.
                </p>

                <div className="relative mt-8 pl-6">
                  <span aria-hidden="true" className="absolute bottom-2 left-0 top-2 w-px bg-line" />
                  <span ref={progress} aria-hidden="true" className="absolute bottom-2 left-0 top-2 hidden w-px bg-cobalt lg:block" />
                  <ol className="flex flex-col" aria-label="Walkthrough steps">
                    {WALKTHROUGH_STEPS.map((s, i) => (
                      <li key={s.label}>
                        <button
                          type="button"
                          onClick={() => goTo(i)}
                          aria-current={step === i ? "step" : undefined}
                          className={cn(
                            "group flex min-h-11 w-full items-baseline gap-3 py-2 text-left transition-colors",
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

                <div className="mt-8 hidden flex-wrap items-center gap-x-6 gap-y-3 lg:flex">
                  <ButtonLink href="/contact?interest=society-management">Register pilot interest</ButtonLink>
                  <ButtonLink href="/products/society-management" variant="quiet">
                    Explore the platform
                  </ButtonLink>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-8">
                <div data-fx="zoom" className="[perspective:1400px]">
                  <ProductDashboard step={step} />
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 lg:hidden">
                  <ButtonLink href="/contact?interest=society-management">Register pilot interest</ButtonLink>
                  <ButtonLink href="/products/society-management" variant="quiet">
                    Explore the platform
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Practical benefits by role — an index, not a feature checklist */}
      <div className="wrap pb-24 lg:pb-32 lg:pt-10">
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
