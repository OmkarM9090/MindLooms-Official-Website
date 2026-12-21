"use client";

import { useRef } from "react";
import { LogoFull } from "@/components/brand/Logo";
import { INFINITY_TRACK, LOGO_FULL_VIEWBOX, WORDMARK_PATHS } from "@/components/brand/logo-geometry";
import { colors, intro } from "@/config/tokens";
import { gsap, useGSAP } from "@/lib/gsap";

/** Optical Origin. The opening is decorative and never waits for WebGL. */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el || html.dataset.intro !== "play") return;
    const events = new AbortController();
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    let handedOff = false;
    function handoff() {
      if (handedOff) return;
      handedOff = true;
      try {
        sessionStorage.setItem(intro.storageKey, "1");
      } catch { /* Session storage may be blocked. */ }
      window.dispatchEvent(new Event(intro.doneEvent));
    }
    function cleanup() {
      clearTimeout(timeout);
      events.abort();
      timeline.kill();
    }
    function finish() {
      cleanup();
      html.dataset.intro = "done";
      handoff();
    }
    const timeout = window.setTimeout(finish, intro.hardTimeoutMs);
    const { signal } = events;
    document.addEventListener("visibilitychange", () => document.hidden && finish(), { signal });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" || e.key === "Tab") finish();
    }, { signal });
    el.addEventListener("pointerdown", finish, { signal });
    window.addEventListener("wheel", finish, { signal, passive: true });

    // The hole and copper meniscus share the optical centre of the connected double-o.
    const lockup = el.querySelector<HTMLElement>("[data-intro-logo]")!;
    const x = el.clientWidth / 2 + lockup.offsetWidth * (447 / 592 - .5);
    const y = el.clientHeight / 2;
    const radius = Math.hypot(x, y) + 30;
    gsap.set("[data-hole], [data-lens]", { attr: { cx: x, cy: y } });
    gsap.set("[data-reflection]", { strokeDasharray: ".26 1", strokeDashoffset: .26 });

    timeline
      .fromTo("[data-lens]", { attr: { r: 1 }, opacity: 0 }, {
        attr: { r: lockup.offsetWidth * .37 }, opacity: .85, duration: .48,
      }, 0)
      .fromTo(lockup, { opacity: 0, clipPath: "ellipse(0% 0% at 75% 50%)", scaleY: 1.36, filter: "blur(7px)" },
        { opacity: 1, scaleY: 1, filter: "blur(0px)", clipPath: "ellipse(85% 150% at 75% 50%)", duration: .54 }, .085)
      .fromTo("[data-metal]", { xPercent: -100 }, { xPercent: 100, duration: .65, ease: "sine.inOut" }, .09)
      .to("[data-reflection]", { strokeDashoffset: -1, duration: .5, ease: "sine.inOut" }, .41)
      .to("[data-lens]", { attr: { r: lockup.offsetWidth * .033 }, duration: .4, ease: "power2.inOut" }, .42)
      .to(lockup, { scale: 1.13, transformOrigin: "75% 50%", opacity: 0, duration: .26, ease: "power2.in" }, .82)
      .to("[data-hole], [data-lens]", { attr: { r: radius }, duration: .62, ease: "power3.inOut" }, .83)
      .call(handoff, [], .94)
      .eventCallback("onComplete", finish);
    return cleanup;
  }, { scope: root });

  return (
    <div ref={root} className="intro" aria-hidden="true">
      <svg className="absolute inset-0 size-full">
        <defs>
          <mask id="origin-aperture">
            <rect width="100%" height="100%" fill="white" />
            <circle data-hole cx="0" cy="0" r="0" fill="black" />
          </mask>
          <linearGradient id="origin-glass" x2="1" y2=".65">
            <stop stopColor={colors.copperSoft} />
            <stop offset=".25" stopColor="white" />
            <stop offset=".5" stopColor={colors.champagne} />
            <stop offset=".71" stopColor="white" />
            <stop offset="1" stopColor={colors.copper} />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="white" mask="url(#origin-aperture)" />
        <g fill="none" stroke="url(#origin-glass)">
          <circle data-lens cx="0" cy="0" r="0" strokeWidth="14" strokeOpacity=".24" />
          <circle data-lens cx="0" cy="0" r="0" strokeWidth="1.5" />
        </g>
      </svg>
      <div className="relative grid size-full place-items-center">
        <div data-intro-logo className="relative w-[min(28rem,78vw)]">
          <LogoFull className="!h-auto !w-full" />
          <svg viewBox={LOGO_FULL_VIEWBOX} className="absolute inset-0 size-full">
            <defs>
              <clipPath id="origin-loop"><path d={WORDMARK_PATHS.infinity} /></clipPath>
              <linearGradient id="origin-metal">
                <stop stopColor="white" stopOpacity="0" />
                <stop offset=".38" stopColor={colors.champagne} />
                <stop offset=".48" stopColor="white" />
                <stop offset=".55" stopColor={colors.copperSoft} />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path data-reflection clipPath="url(#origin-loop)" d={INFINITY_TRACK} fill="none"
              pathLength="1" stroke={colors.copper} strokeWidth="14" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 [mask:url(/brand/mindlooms-logo-black.svg)_center/contain_no-repeat]">
            <svg viewBox={LOGO_FULL_VIEWBOX} className="size-full">
              <rect data-metal width="592" height="93" fill="url(#origin-metal)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
