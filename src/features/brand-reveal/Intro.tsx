"use client";

import { useRef } from "react";
import { LOGO_FULL_VIEWBOX, SYMBOL_PATHS, WORDMARK_PATHS } from "@/components/brand/logo-geometry";
import { intro, motionTokens } from "@/config/tokens";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * BEYOND INFINITY — signature opening experience using the official Mindlooms reveal SVG.
 *
 * Act 01 (0–250ms):   White/porcelain surface awakens with a momentary brushed-copper glint.
 * Act 02 (250–600ms): `symbol-leading`, `symbol-arch`, and `symbol-terminal` fold into the exact Mindlooms symbol.
 * Act 03 (600–950ms): `wordmark-main` + `wordmark-infinity` reveal with a continuous motion trace around the double-o.
 * Act 04 (950–1300ms): Spatial aperture centered on the infinity connection expands to reveal the live website beneath.
 * Act 05 (1300–1650ms): Aperture clears the viewport; hero settles in one continuous shot.
 *
 * Watchdog: 2100ms JS hard timeout + CSS failsafe + tap/Escape skip. Plays once per tab session.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const html = document.documentElement;
      if (!el || html.dataset.intro !== "play") return;

      const q = gsap.utils.selector(el);
      const glint = el.querySelector<HTMLElement>("[data-intro-glint]")!;
      const logoSvg = el.querySelector<SVGSVGElement>("[data-intro-logo]")!;
      const symLead = el.querySelector<SVGPathElement>("#reveal-symbol-leading")!;
      const symArch = el.querySelector<SVGPathElement>("#reveal-symbol-arch")!;
      const symTerm = el.querySelector<SVGPathElement>("#reveal-symbol-terminal")!;
      const wordMain = el.querySelector<SVGPathElement>("#reveal-wordmark-main")!;
      const wordInf = el.querySelector<SVGPathElement>("#reveal-wordmark-infinity")!;
      const infPulse = el.querySelector<SVGPathElement>("[data-infinity-pulse]")!;
      const apertureHole = el.querySelector<SVGCircleElement>("[data-aperture-hole]")!;

      let finished = false;
      let handedOff = false;

      const markSessionSeen = () => {
        try {
          sessionStorage.setItem(intro.storageKey, "1");
        } catch {
          /* storage unavailable */
        }
      };

      const finish = () => {
        if (finished) return;
        finished = true;
        markSessionSeen();
        window.clearTimeout(hardTimeout);
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("keydown", onKey);
        html.dataset.intro = "done";
        if (!handedOff) window.dispatchEvent(new Event(intro.doneEvent));
        tl.kill();
        gsap.killTweensOf([el, glint, logoSvg, symLead, symArch, symTerm, wordMain, wordInf, infPulse, apertureHole]);
      };

      const onVisibility = () => document.hidden && finish();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
      const hardTimeout = window.setTimeout(finish, intro.hardTimeoutMs);
      document.addEventListener("visibilitychange", onVisibility);
      window.addEventListener("keydown", onKey);
      el.addEventListener("pointerdown", finish, { once: true });

      // Deterministic initial states
      gsap.set(glint, { xPercent: -110, opacity: 0 });
      gsap.set(logoSvg, { opacity: 1, scale: 1 });
      gsap.set(symLead, { x: -34, y: 20, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(symArch, { y: -26, scale: 0.92, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set(symTerm, { x: 28, y: 18, opacity: 0, transformOrigin: "50% 50%" });
      gsap.set([wordMain, wordInf], { y: 14, opacity: 0 });
      gsap.set(infPulse, { strokeDasharray: "0.24 1", strokeDashoffset: 1, opacity: 0 });
      gsap.set(apertureHole, { attr: { r: 0 } });

      const handoff = () => {
        handedOff = true;
        markSessionSeen();
        window.dispatchEvent(new Event(intro.doneEvent));
      };

      const tl = gsap.timeline({
        defaults: { ease: motionTokens.ease.out },
        onComplete: finish,
      });

      tl
        // Act 01 (0–250ms): Brushed copper reflection sweeps across the warm porcelain surface
        .to(glint, { opacity: 0.75, duration: 0.08 }, 0)
        .to(glint, { xPercent: 120, duration: 0.45, ease: "power2.inOut" }, 0.02)
        .to(glint, { opacity: 0, duration: 0.14 }, 0.34)

        // Act 02 (220–600ms): Three symbol paths fold and interlock into the exact Mindlooms symbol
        .to(symLead, { x: 0, y: 0, opacity: 1, duration: 0.34, ease: "expo.out" }, 0.22)
        .to(symArch, { y: 0, scale: 1, opacity: 1, duration: 0.36, ease: "expo.out" }, 0.28)
        .to(symTerm, { x: 0, y: 0, opacity: 1, duration: 0.34, ease: "expo.out" }, 0.34)

        // Act 03 (600–950ms): Wordmark + continuous infinity loop trace on connected double-o
        .to(wordMain, { y: 0, opacity: 1, duration: 0.32, ease: "expo.out" }, 0.58)
        .to(wordInf, { y: 0, opacity: 1, duration: 0.32, ease: "expo.out" }, 0.62)
        .to(infPulse, { opacity: 1, duration: 0.06 }, 0.68)
        .to(infPulse, { strokeDashoffset: 0, duration: 0.34, ease: "power2.inOut" }, 0.68)
        .to(infPulse, { opacity: 0, duration: 0.12 }, 0.94)

        // Act 04–05 (950–1600ms): Aperture expands from the infinity connection to reveal the live website
        .add(handoff, 0.98)
        .to(logoSvg, { scale: 1.06, opacity: 0, duration: 0.32, ease: "power2.in" }, 0.96)
        .to(apertureHole, { attr: { r: 1200 }, duration: 0.58, ease: "expo.inOut" }, 0.98);

      return () => {
        finished = true;
        window.clearTimeout(hardTimeout);
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("keydown", onKey);
        el.removeEventListener("pointerdown", finish);
        q("*");
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="intro" aria-hidden="true">
      {/* Surface with expanding circular spatial aperture mask */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <mask id="beyond-infinity-mask">
            <rect width="1600" height="900" fill="#FFFFFF" />
            {/* Centered near the connected double-o infinity loop */}
            <circle data-aperture-hole cx="905" cy="450" r="0" fill="#000000" />
          </mask>
        </defs>
        <rect width="1600" height="900" fill="#FAF9F6" mask="url(#beyond-infinity-mask)" />
      </svg>

      {/* Act 01: Momentary brushed-copper reflection */}
      <div
        data-intro-glint
        className="pointer-events-none absolute inset-y-0 left-0 w-[45vw] -skew-x-12 bg-gradient-to-r from-transparent via-copper-soft/20 to-transparent will-change-transform"
      />

      {/* Act 02–03: Exact official animation-ready Mindlooms SVG */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
        <svg
          data-intro-logo
          viewBox={LOGO_FULL_VIEWBOX}
          className="h-auto w-[min(26rem,78vw)] will-change-transform"
          fill="#111111"
          fillRule="evenodd"
        >
          <path id="reveal-symbol-leading" d={SYMBOL_PATHS.leading} />
          <path id="reveal-symbol-arch" d={SYMBOL_PATHS.arch} />
          <path id="reveal-symbol-terminal" d={SYMBOL_PATHS.terminal} />
          <path id="reveal-wordmark-main" d={WORDMARK_PATHS.main} />
          <path id="reveal-wordmark-infinity" d={WORDMARK_PATHS.infinity} />
          {/* Continuous copper motion accent tracing the connected double-o */}
          <path
            data-infinity-pulse
            pathLength={1}
            d="M 426.5 31 C 414 31, 412 61, 427 61 C 436 61, 443 48, 448 42 C 454 34, 461 31, 467 31 C 481 31, 483 61, 467 61 C 458 61, 452 52, 447 45 C 441 37, 434 31, 426.5 31 Z"
            fill="none"
            stroke="#A85D3A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
