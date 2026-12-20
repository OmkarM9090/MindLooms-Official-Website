"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { intro } from "@/config/tokens";
import { cn } from "@/lib/cn";
import { KineticPoster } from "./KineticPoster";
import type { KineticPointerState } from "./KineticCanvas";

const KineticCanvas = dynamic(() => import("./KineticCanvas"), { ssr: false });

function detectKineticCapable(): { capable: boolean; isMobile: boolean } {
  if (typeof window === "undefined") return { capable: false, isMobile: false };
  const isMobile = window.innerWidth < 1024;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return { capable: false, isMobile };
  if (nav.deviceMemory && nav.deviceMemory <= 2) return { capable: false, isMobile };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return { capable: false, isMobile };
  try {
    const c = document.createElement("canvas");
    const ok = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    return { capable: ok, isMobile };
  } catch {
    return { capable: false, isMobile };
  }
}

/**
 * Kinetic Surface — interactive architectural micro-panel field.
 * Suspends offscreen and on tab-hide; uses non-blocking single-finger touch on mobile (touch-action: pan-y)
 * and damped cursor tracking on desktop, dissolving organically into the white editorial hero.
 */
export function KineticSurface() {
  const root = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<KineticPointerState>({
    nx: 0,
    ny: 0,
    active: false,
    waveTrigger: 0,
    waveNx: 0,
    waveNy: 0,
  });

  const [env, setEnv] = useState<{ capable: boolean; isMobile: boolean }>({ capable: false, isMobile: false });
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [emerged, setEmerged] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setEnv(detectKineticCapable());
      if (document.documentElement.dataset.intro !== "play") {
        setEmerged(true);
      }
    });

    const onIntroDone = () => setEmerged(true);
    window.addEventListener(intro.doneEvent, onIntroDone, { once: true });

    const onResize = () => {
      setEnv(detectKineticCapable());
    };
    window.addEventListener("resize", onResize, { passive: true });

    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener(intro.doneEvent, onIntroDone);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Suspend rendering whenever hero leaves the viewport
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "120px 0px 120px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Attach pointer & touch listeners to the parent Hero section so CTA buttons remain unobstructed
  useEffect(() => {
    const el = root.current;
    const heroSection = el?.parentElement;
    if (!el || !heroSection || !env.capable || failed) return;

    const toNormalized = (clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return { nx: 0, ny: 0, inside: false };
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      const inside = nx >= -1.15 && nx <= 1.15 && ny >= -1.15 && ny <= 1.15;
      return { nx: Math.max(-1, Math.min(1, nx)), ny: Math.max(-1, Math.min(1, ny)), inside };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        // Update localized ripple only while finger moves on surface; never block scroll
        const { nx, ny, inside } = toNormalized(e.clientX, e.clientY);
        if (inside) {
          pointerRef.current.nx = nx;
          pointerRef.current.ny = ny;
          pointerRef.current.active = true;
        }
        return;
      }
      const { nx, ny, inside } = toNormalized(e.clientX, e.clientY);
      pointerRef.current.nx = nx;
      pointerRef.current.ny = ny;
      pointerRef.current.active = inside;
    };

    const onPointerDown = (e: PointerEvent) => {
      const { nx, ny, inside } = toNormalized(e.clientX, e.clientY);
      if (!inside) return;
      pointerRef.current.nx = nx;
      pointerRef.current.ny = ny;
      pointerRef.current.active = true;
      pointerRef.current.waveNx = nx;
      pointerRef.current.waveNy = ny;
      pointerRef.current.waveTrigger += 1;
    };

    const clearPointer = () => {
      pointerRef.current.active = false;
    };

    heroSection.addEventListener("pointermove", onPointerMove, { passive: true });
    heroSection.addEventListener("pointerdown", onPointerDown, { passive: true });
    heroSection.addEventListener("pointerleave", clearPointer, { passive: true });
    window.addEventListener("pointerup", clearPointer, { passive: true });
    window.addEventListener("pointercancel", clearPointer, { passive: true });

    return () => {
      heroSection.removeEventListener("pointermove", onPointerMove);
      heroSection.removeEventListener("pointerdown", onPointerDown);
      heroSection.removeEventListener("pointerleave", clearPointer);
      window.removeEventListener("pointerup", clearPointer);
      window.removeEventListener("pointercancel", clearPointer);
    };
  }, [env.capable, failed]);

  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => setFailed(true), []);

  const mountCanvas = env.capable && !failed;
  const active = mountCanvas && visible && tabVisible;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden touch-pan-y lg:w-[58%]",
        // Soft radial/linear edge dissolve into the #FFFFFF hero surface (no hard rectangular box)
        "[mask-image:radial-gradient(ellipse_82%_60%_at_86%_16%,#000_10%,rgba(0,0,0,0.38)_44%,transparent_76%)]",
        "lg:[mask-image:radial-gradient(ellipse_78%_84%_at_74%_54%,#000_26%,rgba(0,0,0,0.52)_54%,transparent_84%)]",
      )}
    >
      {/* Static architectural panel poster (first paint + reduced-motion / non-WebGL fallback) */}
      <KineticPoster
        className={cn(
          "absolute inset-0 h-full w-full opacity-35 transition-opacity duration-700 lg:opacity-70",
          ready && mountCanvas ? "opacity-0 lg:opacity-0" : "",
        )}
      />

      {mountCanvas && (
        <div
          className={cn(
            "absolute inset-0 opacity-0 transition-opacity duration-700",
            ready ? "opacity-55 lg:opacity-100" : "",
          )}
        >
          <KineticCanvas
            active={active}
            isMobile={env.isMobile}
            emerged={emerged}
            pointerRef={pointerRef}
            onReady={onReady}
            onFail={onFail}
          />
        </div>
      )}
    </div>
  );
}
