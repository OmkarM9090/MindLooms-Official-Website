"use client";

import { useEffect, useRef } from "react";
import { LogoFull } from "@/components/brand/Logo";
import { INFINITY_TRACK, LOGO_FULL_VIEWBOX } from "@/components/brand/logo-geometry";
import { mq } from "@/config/tokens";
import { createChrome } from "./chrome";

export function InfiniteChromeLogo() {
  const surface = useRef<HTMLCanvasElement>(null);
  const loop = useRef<SVGPathElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const trigger = button.current!;
    const canvas = surface.current!;
    const curve = loop.current!;
    const preference = matchMedia(mq.reduce);
    let frame = 0, start = 0, x = 0, y = 0;
    let hovering = false;
    const events = new AbortController();
    const { signal } = events;
    let material: ReturnType<typeof createChrome> | undefined;
    function stop() {
      cancelAnimationFrame(frame);
      frame = start = 0;
      hovering = false;
      canvas.style.opacity = "0";
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    });
    observer.observe(canvas);
    preference.addEventListener("change", stop);
    document.addEventListener("visibilitychange", stop);

    function draw(now: number) {
      frame = 0;
      const t = Math.min(1, Math.max(0, (now - start) / 1950));
      if (!hovering && t >= 1) return stop();
      material?.(t, x, y, hovering);
      canvas.style.opacity = String(Math.min(1, t * 16, hovering ? 1 : (1 - t) * 6));
      // A stationary mouse keeps the reflection without redrawing it.
      if (t < 1) frame = requestAnimationFrame(draw);
    }

    function play(e: MouseEvent, follow: boolean) {
      if (preference.matches) return;
      const rect = canvas.getBoundingClientRect();
      const keyboard = !follow && e.detail === 0;
      x = keyboard ? 100 : (e.clientX - rect.left) * 592 / rect.width;
      y = keyboard ? 46 : (e.clientY - rect.top) * 93 / rect.height;
      material ??= createChrome(canvas, curve);
      if (!material) return;
      if (!follow || !hovering) start = performance.now();
      hovering = follow;
      if (!frame) frame = requestAnimationFrame(draw);
    }

    const follow = (event: PointerEvent) => {
      if (event.pointerType === "mouse") play(event, true);
    };
    trigger.addEventListener("pointerenter", follow, { signal });
    trigger.addEventListener("pointermove", follow, { signal });
    trigger.addEventListener("pointerleave", () => {
      if (hovering) stop();
    }, { signal });
    trigger.addEventListener("click", (event) => {
      if (!hovering || event.detail === 0) play(event, false);
    }, { signal });

    return () => {
      events.abort();
      stop();
      observer.disconnect();
      preference.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", stop);
    };
  }, []);

  return (
    <button type="button" aria-label="Mindlooms, play the liquid chrome signature"
      ref={button} className="relative block w-full cursor-pointer motion-reduce:cursor-default">
      <LogoFull variant="dark" className="!h-auto !w-full" />
      <svg aria-hidden="true" viewBox={LOGO_FULL_VIEWBOX} className="absolute inset-0 size-full">
        <path ref={loop} d={INFINITY_TRACK} fill="none" />
      </svg>
      <canvas ref={surface} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-150" />
    </button>
  );
}
