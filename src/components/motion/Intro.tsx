"use client";

import { useRef } from "react";
import { LogoMark } from "@/components/brand/Logo";
import { LOGO_PALETTE } from "@/components/brand/logo-geometry";
import { intro, motionTokens } from "@/config/tokens";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/config/site";

/**
 * THE INTELLIGENCE LOOM — signature brand introduction.
 * Origin → Convergence → Weave → Identity → Continuation (hand-off into the header mark).
 *
 * Built from the real logo geometry (src/components/brand/logo-geometry.ts), SVG + GSAP only.
 * No artificial wait: the page renders independently underneath; the overlay is removed by
 *   1) timeline completion (~1.6s), 2) tap/click/Escape, 3) a 3s JS hard timeout, and
 *   4) a CSS-only failsafe that hides the overlay even if JavaScript never runs.
 * Plays once per tab session; skipped for reduced motion, data-saver and low-power devices
 * (decided by the inline script in <head>, which sets html[data-intro]).
 */

const THREADS = [
  "M-60 140 C 380 120, 560 520, 790 440",
  "M-60 770 C 340 830, 560 380, 800 452",
  "M1660 120 C 1220 160, 1040 520, 812 444",
  "M1660 780 C 1260 760, 1040 360, 804 458",
  "M420 -60 C 520 260, 700 330, 796 436",
  "M1180 -60 C 1060 260, 900 330, 806 438",
  "M560 960 C 640 700, 740 560, 798 462",
  "M1040 960 C 960 700, 860 580, 802 464",
];

export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const html = document.documentElement;
      if (!el || html.dataset.intro !== "play") return;

      try {
        sessionStorage.setItem(intro.storageKey, "1");
      } catch {
        /* storage unavailable: intro may replay, harmless */
      }

      const q = gsap.utils.selector(el);
      const markEl = el.querySelector<HTMLElement>("[data-intro-mark]")!;
      const threads = q("[data-threads] path");
      const mains = q("[data-logo-stroke] [data-main]");
      const halos = q("[data-logo-stroke] [data-halo]");
      const dash = [...threads, ...mains, ...halos];

      let finished = false;
      let handedOff = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        window.clearTimeout(hardTimeout);
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("keydown", onKey);
        html.dataset.intro = "done";
        if (!handedOff) window.dispatchEvent(new Event(intro.doneEvent));
        tl.kill();
        gsap.killTweensOf([el, markEl]);
      };
      const onVisibility = () => document.hidden && finish();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
      const hardTimeout = window.setTimeout(finish, intro.hardTimeoutMs);
      document.addEventListener("visibilitychange", onVisibility);
      window.addEventListener("keydown", onKey);
      el.addEventListener("pointerdown", finish, { once: true });

      gsap.set(dash, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q("[data-intro-glow]"), { opacity: 0, scale: 0.7, transformOrigin: "50% 50%" });
      gsap.set(q("[data-intro-word] span"), { yPercent: 115, opacity: 1 });
      gsap.set(q("[data-intro-tag]"), { opacity: 0, y: 10 });

      const handoff = () => {
        handedOff = true;
        window.dispatchEvent(new Event(intro.doneEvent));
        const target = document.querySelector<HTMLElement>("[data-brand-mark]");
        const from = markEl.getBoundingClientRect();
        const to = target?.getBoundingClientRect();
        const fly = gsap.timeline({ onComplete: finish });
        fly
          .to(q("[data-intro-word] span, [data-intro-tag]"), { opacity: 0, y: -8, duration: 0.25, ease: "power2.in" }, 0)
          .to(q("[data-intro-bg]"), { opacity: 0, duration: 0.45, ease: "power1.inOut" }, 0.05)
          .to(q("[data-intro-glow]"), { opacity: 0, duration: 0.3 }, 0);
        if (to && to.width > 0) {
          fly
            .to(
              markEl,
              {
                x: to.left + to.width / 2 - (from.left + from.width / 2),
                y: to.top + to.height / 2 - (from.top + from.height / 2),
                scale: to.width / from.width,
                duration: 0.55,
                ease: "expo.inOut",
              },
              0,
            )
            .to(mains.filter((_, i) => i % 2 === 0), { stroke: LOGO_PALETTE.light.a, duration: 0.4 }, 0.1)
            .to(mains.filter((_, i) => i % 2 === 1), { stroke: LOGO_PALETTE.light.b, duration: 0.4 }, 0.1)
            .to(markEl, { "--c-logo-gap": "#F7F8FA", duration: 0.4 }, 0.1);
        } else {
          fly.to(markEl, { opacity: 0, duration: 0.3 }, 0);
        }
      };

      const tl = gsap.timeline({ defaults: { ease: motionTokens.ease.out } });
      tl
        // 1 · Origin — fine threads emerge from the edges
        .to(q("[data-intro-glow]"), { opacity: 1, scale: 1, duration: 0.9, ease: "sine.out" }, 0)
        // 2 · Convergence — threads travel along mathematical curves to a shared point
        .to(threads, { strokeDashoffset: 0, duration: 0.52, ease: "power2.inOut", stagger: { each: 0.02, from: "random" } }, 0.02)
        // 3 · The Weave — real logo strokes are drawn in weave order, halos reveal the over/under
        .to(
          q("[data-logo-stroke]").flatMap((g) => Array.from(g.querySelectorAll("path"))),
          { strokeDashoffset: 0, duration: 0.36, ease: "power2.inOut", stagger: 0.045 },
          0.42,
        )
        .to(threads, { opacity: 0, duration: 0.3, ease: "power1.out" }, 0.78)
        // 4 · Identity — wordmark + tagline
        .to(q("[data-intro-word] span"), { yPercent: 0, duration: 0.5, ease: "expo.out" }, 0.86)
        .to(q("[data-intro-tag]"), { opacity: 1, y: 0, duration: 0.45 }, 0.96)
        // 5 · Continuation — the completed symbol flies into the header mark
        .add(handoff, 1.18);

      return () => {
        finished = true;
        window.clearTimeout(hardTimeout);
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("keydown", onKey);
        el.removeEventListener("pointerdown", finish);
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="intro" data-theme="dark" aria-hidden="true">
      <div data-intro-bg className="absolute inset-0 bg-obsidian" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        focusable="false"
      >
        <defs>
          <radialGradient id="intro-glow-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#4A78FF" stopOpacity="0.2" />
            <stop offset="1" stopColor="#4A78FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle data-intro-glow cx="800" cy="450" r="420" fill="url(#intro-glow-grad)" />
        <g data-threads stroke="#4A78FF" strokeWidth="1.25" strokeLinecap="round">
          {THREADS.map((d) => (
            <path key={d} d={d} pathLength={1} />
          ))}
        </g>
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 pb-[6vh]">
        <div data-intro-mark className="h-[clamp(88px,13vw,148px)] w-[clamp(88px,13vw,148px)] will-change-transform">
          <LogoMark variant="dark" className="h-full w-full" />
        </div>
        <div className="flex flex-col items-center gap-3 text-fg">
          <div data-intro-word className="overflow-hidden pb-1">
            <span className="block font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-none tracking-[-0.045em]">
              mindlooms
            </span>
          </div>
          <p data-intro-tag className="mono-label text-muted">
            {site.tagline}
          </p>
        </div>
      </div>
    </div>
  );
}
