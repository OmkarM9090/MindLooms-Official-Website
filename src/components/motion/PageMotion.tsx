"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { intro, motionTokens as T } from "@/config/tokens";

/**
 * PageMotion — the page-wide scroll choreography controller.
 *
 * Server-rendered sections declare intent with data attributes; this single client module
 * wires GSAP + ScrollTrigger for all of them (one registration, one cleanup, few triggers).
 * Content is fully visible without JS; GSAP only sets hidden "from" states after hydration.
 *
 *   data-hero / data-hero-lines  first-viewport entrance (waits for the intro hand-off)
 *   data-fx="lines"        line-by-line masked heading reveal
 *   data-fx="lines-scrub"  statement that "reads in" line by line as you scroll
 *   data-fx="reveal"       single element rise (opacity only: never visibility:hidden, so content stays focusable / readable by AT)
 *   data-fx="stagger"      direct children rise in sequence
 *   data-fx="cards"        children enter with a 3D zoom (depth + stagger)
 *   data-fx="rule"         hairline draws in
 *   data-fx="draw"         SVG paths (.draw) draw with scroll
 *   data-fx="zoom"         scrubbed 3D card zoom (desktop)
 *   data-fx="clip"         masked clip reveal for visuals
 *   data-fx="stack"        stacked cards: earlier cards recede as the next one arrives (desktop)
 *   data-sideways          oversized typography that drifts horizontally with scroll
 *   data-parallax="n"      scrubbed vertical drift in px (desktop, fine pointer)
 */

function afterIntro(cb: () => void): () => void {
  if (document.documentElement.dataset.intro !== "play") {
    cb();
    return () => {};
  }
  const handler = () => cb();
  window.addEventListener(intro.doneEvent, handler, { once: true });
  return () => window.removeEventListener(intro.doneEvent, handler);
}

const q = <E extends HTMLElement = HTMLElement>(sel: string) => gsap.utils.toArray<E>(sel);
const start = (el: Element, at = "top 86%") => ({ trigger: el, start: at, once: true });

export function PageMotion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const splits: SplitText[] = [];
      const cleanups: Array<() => void> = [];

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;

          const events = new AbortController();
          if (desktop) {
            const controls = q("header .btn-primary, .home-hero .btn");
            for (const button of controls) {
              const x = gsap.quickTo(button, "x", { duration: .38, ease: "power3.out" });
              const y = gsap.quickTo(button, "y", { duration: .38, ease: "power3.out" });
              const reset = () => { x(0); y(0); };
              button.addEventListener("pointermove", (e) => {
                if (e.pointerType !== "mouse") return;
                const box = button.getBoundingClientRect();
                x((e.clientX - box.left - box.width / 2) * .08);
                y((e.clientY - box.top - box.height / 2) * .18);
              }, { signal: events.signal });
              button.addEventListener("pointerleave", reset, { signal: events.signal });
              button.addEventListener("blur", reset, { signal: events.signal });
            }
          }

          /* ---------- First viewport (Optical Refraction Reveal + coordinated hero entrance) ---------- */
          const heroItems = q("[data-hero]:not([data-hero-lines])");
          const heroLines = q("[data-hero-lines]");
          const blurAmt = desktop ? "8px" : "4px";
          if (heroItems.length || heroLines.length) {
            gsap.set(heroItems, { autoAlpha: 0, y: T.distance.md });
            cleanups.push(
              afterIntro(() => {
                const tl = gsap.timeline({ defaults: { ease: T.ease.expo } });
                heroLines.forEach((el) => {
                  gsap.set(el, { autoAlpha: 1 });
                  splits.push(SplitText.create(el, {
                    type: "lines",
                    mask: "lines",
                    linesClass: "split-line",
                    autoSplit: true,
                    onSplit: (self) =>
                      gsap.fromTo(
                        self.lines,
                        {
                          yPercent: 78,
                          scaleY: 1.08,
                          skewX: desktop ? -2 : -1.2,
                          opacity: 0,
                          filter: `blur(${blurAmt})`,
                          transformOrigin: "0% 100%",
                        },
                        {
                          yPercent: 0,
                          scaleY: 1,
                          skewX: 0,
                          opacity: 1,
                          filter: "blur(0px)",
                          duration: desktop ? 0.88 : 0.76,
                          stagger: 0.065,
                          ease: T.ease.expo,
                          clearProps: "filter,transform",
                        },
                      ),
                  }));
                });
                tl.to(heroItems, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.045 }, 0.08);
              }),
            );
          }

          /* ---------- Headings: Optical Refraction Reveal ---------- */
          q('[data-fx="lines"]').forEach((el) => {
            splits.push(
              SplitText.create(el, {
                type: "lines",
                mask: "lines",
                linesClass: "split-line",
                autoSplit: true,
                onSplit: (self) =>
                  gsap.fromTo(
                    self.lines,
                    {
                      yPercent: 76,
                      scaleY: 1.07,
                      skewX: desktop ? -1.8 : -1,
                      opacity: 0,
                      filter: `blur(${blurAmt})`,
                      transformOrigin: "0% 100%",
                    },
                    {
                      yPercent: 0,
                      scaleY: 1,
                      skewX: 0,
                      opacity: 1,
                      filter: "blur(0px)",
                      duration: desktop ? 0.86 : 0.74,
                      stagger: 0.065,
                      ease: T.ease.expo,
                      clearProps: "filter,transform",
                      scrollTrigger: start(el, "top 88%"),
                    },
                  ),
              }),
            );
          });

          /* ---------- Statements that read in as you scroll ---------- */
          q('[data-fx="lines-scrub"]').forEach((el) => {
            splits.push(
              SplitText.create(el, {
                type: "lines",
                linesClass: "split-line",
                autoSplit: true,
                onSplit: (self) =>
                  gsap.fromTo(
                    self.lines,
                    { opacity: 0.3 },
                    {
                      opacity: 1,
                      ease: "none",
                      stagger: 0.6,
                      scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 48%", scrub: 0.5 },
                    },
                  ),
              }),
            );
          });

          /* ---------- Simple entrances (used sparingly) ---------- */
          q('[data-fx="reveal"]').forEach((el) => {
            gsap.from(el, { opacity: 0, y: T.distance.sm, duration: T.duration.base, scrollTrigger: start(el) });
          });

          q('[data-fx="stagger"]').forEach((el) => {
            gsap.from(Array.from(el.children), {
              opacity: 0,
              y: T.distance.sm,
              duration: 0.65,
              stagger: T.stagger.base,
              scrollTrigger: start(el, "top 85%"),
            });
          });

          /* ---------- Cards: depth + stagger (3D zoom-in) ---------- */
          q('[data-fx="cards"]').forEach((el) => {
            gsap.from(Array.from(el.children), {
              opacity: 0,
              y: T.distance.md,
              scale: 0.96,
              rotationX: desktop ? 6 : 0,
              transformPerspective: 1000,
              transformOrigin: "50% 100%",
              duration: 0.75,
              stagger: T.stagger.base,
              ease: T.ease.expo,
              scrollTrigger: start(el, "top 84%"),
            });
          });

          /* ---------- Hairlines ---------- */
          q('[data-fx="rule"]').forEach((el) => {
            gsap.from(el, { scaleX: 0, transformOrigin: "left center", duration: 0.85, ease: T.ease.expo, scrollTrigger: start(el, "top 92%") });
          });

          /* ---------- SVG path drawing tied to scroll ---------- */
          q<SVGElement & HTMLElement>('[data-fx="draw"]').forEach((el) => {
            const paths = Array.from(el.querySelectorAll<SVGPathElement>(".draw"));
            if (!paths.length) return;
            gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
            gsap.to(paths, {
              strokeDashoffset: 0,
              ease: "none",
              stagger: 0.25,
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
            });
          });

          /* ---------- Masked clip reveal ---------- */
          q('[data-fx="clip"]').forEach((el) => {
            gsap.from(el, {
              clipPath: "inset(0 0 100% 0)",
              duration: 1.3,
              ease: T.ease.expo,
              scrollTrigger: start(el, "top 88%"),
            });
          });

          // Only mask the presentation frames, leaving both sticky tracks and their controls intact.
          q('#platform [data-fx="zoom"]').forEach((el) => {
            gsap.from(el, {
              clipPath: "inset(22% 46% round 6rem)", duration: .95, ease: "power3.inOut",
              clearProps: "clipPath", scrollTrigger: start(el, "top 92%"),
            });
          });
          q("#experiences > div:nth-child(2) > div > div:first-child").forEach((el) => {
            gsap.from(el, {
              clipPath: "inset(12% 0%)", duration: 1.1, ease: "power3.inOut",
              clearProps: "clipPath", scrollTrigger: start(el, "top 90%"),
            });
          });
          q('[data-fx="align"]').forEach((el) => {
            gsap.from(Array.from(el.children), {
              x: desktop ? 38 : 12, stagger: .065, duration: .8, clearProps: "transform",
              scrollTrigger: start(el),
            });
          });

          /* ---------- Sideways typography (transform only) ---------- */
          q("[data-sideways]").forEach((el) => {
            gsap.fromTo(
              el,
              { xPercent: 4 },
              {
                xPercent: -34,
                ease: "none",
                scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 },
              },
            );
          });

          if (!desktop) {
            q('[data-fx="zoom"]').forEach((el) => {
              gsap.fromTo(
                el,
                { scale: 0.94, y: 28 },
                {
                  scale: 1,
                  y: 0,
                  ease: "none",
                  scrollTrigger: { trigger: el, start: "top 92%", end: "top 45%", scrub: 0.4 },
                },
              );
            });
          }

          /* ---------- Desktop-only depth effects ---------- */
          if (desktop) {
            q('[data-fx="stack"]').forEach((el) => {
              const cards = Array.from(el.children) as HTMLElement[];
              cards.slice(0, -1).forEach((card, i) => {
                gsap.to(card, {
                  scale: 0.94,
                  ease: "none",
                  scrollTrigger: { trigger: cards[i + 1], start: "top 80%", end: "top 22%", scrub: true },
                });
              });
            });
            q('[data-fx="zoom"]').forEach((el) => {
              gsap.fromTo(
                el,
                { scale: 0.9, rotationX: 9, y: 70, transformPerspective: 1400, transformOrigin: "50% 100%" },
                {
                  scale: 1,
                  rotationX: 0,
                  y: 0,
                  ease: "none",
                  scrollTrigger: { trigger: el, start: "top 98%", end: "top 38%", scrub: 0.5 },
                },
              );
            });
            q("[data-parallax]").forEach((el) => {
              const amount = Number(el.dataset.parallax) || 40;
              gsap.fromTo(
                el,
                { y: -amount },
                {
                  y: amount,
                  ease: "none",
                  scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
                },
              );
            });
          }

          return () => {
            events.abort();
            splits.forEach((s) => s.revert());
          };
        },
      );

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh, { once: true });
      document.fonts?.ready.then(refresh).catch(() => {});

      return () => {
        cleanups.forEach((fn) => fn());
        window.removeEventListener("load", refresh);
        mm.revert();
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
