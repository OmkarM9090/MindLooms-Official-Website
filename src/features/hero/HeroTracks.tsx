"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { intro, motionTokens as T } from "@/config/tokens";
import { cn } from "@/lib/cn";

const TRACKS = [
  {
    href: "#platform",
    num: "01",
    eyebrow: "01 · Flagship product · Mindlooms Property",
    mobileStatus: "Flagship product",
    title: "Mindlooms Property",
    mobileDetail: "Gate · Ledger · Automations",
    dark: false,
  },
  {
    href: "#experiences",
    num: "02",
    eyebrow: "02 · Taking project inquiries",
    mobileStatus: "Taking project inquiries",
    title: "Immersive 3D websites",
    mobileDetail: "WebGL · Day & Night · 360° Orbit",
    dark: true,
  },
] as const;

export function HeroTracks() {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-mobile-card]", el);
        const blobs = gsap.utils.toArray<HTMLElement>("[data-organic-blob]", el);
        const ticker = el.querySelector<HTMLElement>("[data-kinetic-ticker]");

        gsap.set(cards, { x: 40, autoAlpha: 0, scale: 0.96 });

        const play = () => {
          gsap.to(cards, {
            x: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: T.ease.expo,
          });

          // Subtle gentle horizontal nudge hint on card 02 peek
          if (scroller.current) {
            gsap.fromTo(
              scroller.current,
              { scrollLeft: 24 },
              { scrollLeft: 0, duration: 0.9, delay: 0.35, ease: T.ease.expo },
            );
          }

          // Organic breathing Mineral & Copper bubbles inside each card
          blobs.forEach((blob, i) => {
            gsap.to(blob, {
              scale: i % 2 === 0 ? 1.18 : 1.14,
              x: i % 2 === 0 ? -12 : 10,
              y: i % 2 === 0 ? 10 : -12,
              rotation: i % 2 === 0 ? 14 : -14,
              duration: 3.4 + i * 0.6,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          });

          // Continuous kinetic loom ticker
          if (ticker) {
            gsap.to(ticker, {
              xPercent: -50,
              duration: 18,
              repeat: -1,
              ease: "none",
            });
          }
        };

        if (document.documentElement.dataset.intro === "play") {
          window.addEventListener(intro.doneEvent, play, { once: true });
          return () => window.removeEventListener(intro.doneEvent, play);
        }
        play();
      });
    },
    { scope: root },
  );

  const handleScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const idx = el.scrollLeft > el.clientWidth * 0.32 ? 1 : 0;
    if (idx !== activeIdx) setActiveIdx(idx);
  };

  const scrollToCard = (idx: number) => {
    const el = scroller.current;
    if (!el) return;
    const target = el.children[idx] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({ left: target.offsetLeft - 20, behavior: "smooth" });
    }
    setActiveIdx(idx);
  };

  return (
    <div ref={root} data-hero className="relative z-10">
      {/* MOBILE (< lg): Horizontal snap-deck with organic Mineral/Copper bubbles + kinetic ticker */}
      <div className="lg:hidden">
        <div
          ref={scroller}
          onScroll={handleScroll}
          className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TRACKS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              data-mobile-card
              className={cn(
                "group relative flex min-h-[132px] w-[82vw] max-w-[330px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-lg border p-4 shadow-raise transition-transform duration-200 active:scale-[0.98]",
                t.dark
                  ? "border-dark-elevated bg-dark text-white"
                  : "border-line bg-surface text-ink",
              )}
            >
              {/* Organic morphing Mineral / Copper bubble */}
              <span
                data-organic-blob
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-[44%_56%_62%_38%/48%_42%_58%_52%] blur-xl will-change-transform",
                  t.dark ? "bg-copper/35" : "bg-mineral/20",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -bottom-10 right-8 h-20 w-20 rounded-full blur-xl",
                  t.dark ? "bg-copper-soft/20" : "bg-copper/12",
                )}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "mono-label inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.6875rem]",
                    t.dark
                      ? "border-white/15 bg-white/5 text-champagne"
                      : "border-line bg-white text-mineral",
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      t.dark ? "bg-copper-soft" : "bg-mineral",
                    )}
                    aria-hidden="true"
                  />
                  {t.num} · {t.mobileStatus}
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                    t.dark
                      ? "border-white/20 bg-white/10 text-white"
                      : "border-line bg-white text-fg",
                  )}
                >
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </span>
              </div>

              <div className="relative z-10 mt-3">
                <span className="block font-display text-[1.1875rem] font-semibold leading-tight tracking-[-0.025em]">
                  {t.title}
                </span>
                <span
                  className={cn(
                    "mono-label mt-1.5 block text-[0.6875rem]",
                    t.dark ? "text-champagne/80" : "text-copper-dark",
                  )}
                >
                  {t.mobileDetail}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Morphing pill indicator + kinetic loom ticker */}
        <div className="mt-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-0.5" role="tablist" aria-label="Featured capabilities">
            {TRACKS.map((t, i) => (
              <button
                key={t.num}
                type="button"
                role="tab"
                aria-selected={activeIdx === i}
                aria-label={`Show ${t.title}`}
                onClick={() => scrollToCard(i)}
                className="flex h-7 min-w-7 items-center justify-center px-1"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300",
                    activeIdx === i ? "w-7 bg-ink" : "w-2 bg-line-strong",
                  )}
                />
              </button>
            ))}
          </div>

          <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
            <div data-kinetic-ticker className="flex w-max items-center gap-4 whitespace-nowrap will-change-transform">
              {[0, 1].map((dup) => (
                <span key={dup} className="mono-label flex items-center gap-3 text-[0.6875rem] text-muted">
                  <span>01 Society Platform</span>
                  <span className="text-copper" aria-hidden="true">✦</span>
                  <span>02 Immersive 3D</span>
                  <span className="text-mineral" aria-hidden="true">✦</span>
                  <span>Swipe to explore</span>
                  <span className="text-copper" aria-hidden="true">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP (lg+): Locked original 2-column strip */}
      <div className="hidden gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid lg:max-w-[52rem]">
        {TRACKS.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group flex min-h-[76px] flex-col justify-center gap-1 bg-surface px-5 py-3.5 transition-colors hover:bg-white lg:min-h-[80px]"
          >
            <span className="mono-label text-muted">{t.eyebrow}</span>
            <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.02em] group-hover:text-accent">
              {t.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
