"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LOGO_FULL_VIEWBOX, SYMBOL_PATHS, WORDMARK_PATHS } from "@/components/brand/logo-geometry";
import { cn } from "@/lib/cn";

const VIEWBOX_W = 592;
const VIEWBOX_H = 93;
const INFINITY_PATH_D =
  "M 426.5 31 C 414 31, 412 61, 427 61 C 436 61, 443 48, 448 42 C 454 34, 461 31, 467 31 C 481 31, 483 61, 467 61 C 458 61, 452 52, 447 45 C 441 37, 434 31, 426.5 31 Z";

const DURATION_MS = 1850;

/**
 * Infinite Chrome Signature — renders the exact approved Mindlooms SVG logo
 * (0 0 592 93) as a localized liquid-chrome & brushed-copper metallic canvas clipped
 * strictly to the official logo paths via Path2D(..., "evenodd").
 *
 * Choreography (1.85s):
 *   0.00–0.12: Contact activation bloom at the clicked/tapped coordinate
 *   0.10–0.46: Liquid chrome material emergence & transfer across symbol + wordmark
 *   0.40–0.74: Continuous circulation inside the connected double-o infinity geometry
 *   0.70–1.00: Return transfer through trailing letters & clean restoration to resting white
 */
export function InfiniteChromeLogo({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const infinityPathRef = useRef<SVGPathElement>(null);

  const visibleRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const rafRef = useRef(0);
  const drawRef = useRef<(now: number) => void>(() => {});

  // Interactive state refs (zero React re-renders per frame)
  const animRef = useRef<{
    playing: boolean;
    startTime: number;
    contactX: number;
    contactY: number;
    hoverX: number;
    hoverAlpha: number;
    targetHoverAlpha: number;
  }>({
    playing: false,
    startTime: 0,
    contactX: 296,
    contactY: 46,
    hoverX: 296,
    hoverAlpha: 0,
    targetHoverAlpha: 0,
  });

  const pathsRef = useRef<{
    all: Path2D[];
    infinity: Path2D;
    infinityLen: number;
  } | null>(null);

  const [activeLabel, setActiveLabel] = useState(false);

  const ensurePaths = useCallback(() => {
    if (pathsRef.current) return pathsRef.current;
    const dList = [
      SYMBOL_PATHS.leading,
      SYMBOL_PATHS.arch,
      SYMBOL_PATHS.terminal,
      WORDMARK_PATHS.main,
      WORDMARK_PATHS.infinity,
    ];
    const all = dList.map((d) => new Path2D(d));
    const infinity = new Path2D(WORDMARK_PATHS.infinity);
    const infinityLen = infinityPathRef.current?.getTotalLength() ?? 210;
    pathsRef.current = { all, infinity, infinityLen };
    return pathsRef.current;
  }, []);

  const drawFrame = useCallback(
    (now: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const st = animRef.current;
      const { all, infinity, infinityLen } = ensurePaths();

      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(canvas.width / VIEWBOX_W, canvas.height / VIEWBOX_H);

      // Smooth hover decay
      st.hoverAlpha += (st.targetHoverAlpha - st.hoverAlpha) * 0.14;

      let t = 0;
      if (st.playing) {
        t = Math.min(1, (now - st.startTime) / DURATION_MS);
        if (t >= 1) {
          st.playing = false;
          setActiveLabel(false);
        }
      }

      // Clip strictly to the exact Mindlooms silhouette (all 5 official paths)
      const clipComposite = new Path2D();
      for (const p of all) clipComposite.addPath(p);
      ctx.clip(clipComposite, "evenodd");

      // Resting base: pure approved white
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, VIEWBOX_W, VIEWBOX_H);

      // Desktop subtle hover metallic sheen inside silhouette
      if (st.hoverAlpha > 0.01 && !st.playing) {
        const hg = ctx.createRadialGradient(st.hoverX, 46, 6, st.hoverX, 46, 120);
        hg.addColorStop(0, `rgba(217, 197, 170, ${0.55 * st.hoverAlpha})`);
        hg.addColorStop(0.45, `rgba(168, 93, 58, ${0.32 * st.hoverAlpha})`);
        hg.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = hg;
        ctx.fillRect(0, 0, VIEWBOX_W, VIEWBOX_H);
      }

      // Complete Infinite Chrome Signature transfer
      if (st.playing) {
        const fadeIn = Math.min(1, t / 0.12);
        const fadeOut = t > 0.8 ? Math.max(0, 1 - (t - 0.8) / 0.2) : 1;
        const env = fadeIn * fadeOut;

        // 1. Liquid Chrome full-silhouette metallic base wave
        const waveX = st.contactX <= 220
          ? -40 + t * (VIEWBOX_W + 120)
          : st.contactX >= 480
            ? VIEWBOX_W + 40 - t * (VIEWBOX_W + 120)
            : (t < 0.45 ? st.contactX - (t / 0.45) * st.contactX : ((t - 0.45) / 0.55) * VIEWBOX_W);

        const chromeGrad = ctx.createLinearGradient(waveX - 180, 0, waveX + 180, VIEWBOX_H);
        chromeGrad.addColorStop(0, `rgba(255, 255, 255, 0)`);
        chromeGrad.addColorStop(0.22, `rgba(65, 68, 64, ${0.72 * env})`);
        chromeGrad.addColorStop(0.4, `rgba(217, 197, 170, ${0.95 * env})`);
        chromeGrad.addColorStop(0.5, `rgba(255, 255, 255, ${0.98 * env})`);
        chromeGrad.addColorStop(0.62, `rgba(168, 93, 58, ${0.92 * env})`);
        chromeGrad.addColorStop(0.78, `rgba(41, 43, 40, ${0.78 * env})`);
        chromeGrad.addColorStop(1, `rgba(255, 255, 255, 0)`);

        ctx.fillStyle = chromeGrad;
        ctx.fillRect(0, 0, VIEWBOX_W, VIEWBOX_H);

        // 2. Anisotropic specular chrome ribbons rippling inside geometry
        const bandOffset = Math.sin(t * Math.PI * 3) * 28;
        const specGrad = ctx.createLinearGradient(0, 8 + bandOffset, 0, 86 - bandOffset * 0.5);
        specGrad.addColorStop(0, `rgba(250, 250, 248, ${0.35 * env})`);
        specGrad.addColorStop(0.32, `rgba(41, 43, 40, ${0.55 * env})`);
        specGrad.addColorStop(0.5, `rgba(255, 255, 255, ${0.82 * env})`);
        specGrad.addColorStop(0.68, `rgba(196, 138, 103, ${0.58 * env})`);
        specGrad.addColorStop(1, `rgba(250, 250, 248, ${0.25 * env})`);
        ctx.globalCompositeOperation = "overlay";
        ctx.fillStyle = specGrad;
        ctx.fillRect(0, 0, VIEWBOX_W, VIEWBOX_H);
        ctx.globalCompositeOperation = "source-over";

        // 3. Stage 1: Contact activation pulse at exact tap/click origin
        if (t < 0.35) {
          const p = t / 0.35;
          const r = 10 + p * 140;
          const cg = ctx.createRadialGradient(st.contactX, st.contactY, 2, st.contactX, st.contactY, r);
          cg.addColorStop(0, `rgba(255, 255, 255, ${(1 - p) * 0.95})`);
          cg.addColorStop(0.35, `rgba(196, 138, 103, ${(1 - p) * 0.85})`);
          cg.addColorStop(1, "rgba(168, 93, 58, 0)");
          ctx.fillStyle = cg;
          ctx.fillRect(0, 0, VIEWBOX_W, VIEWBOX_H);
        }

        // 4. Stage 4: Double-o infinity circulation inside the authentic double-o geometry
        if (t > 0.32 && t < 0.82 && infinityPathRef.current) {
          const infT = (t - 0.32) / 0.5;
          const infEnv = Math.sin(infT * Math.PI);
          ctx.save();
          ctx.clip(infinity, "evenodd");

          // Subtle copper-chrome saturation across the connected double-o
          ctx.fillStyle = `rgba(168, 93, 58, ${0.34 * infEnv})`;
          ctx.fillRect(400, 20, 96, 52);

          // Luminous specular node circulating along the exact figure-8 curve
          const pt = infinityPathRef.current.getPointAtLength((infT * 1.35 * infinityLen) % infinityLen);
          const ig = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, 26);
          ig.addColorStop(0, `rgba(255, 255, 255, ${0.98 * infEnv})`);
          ig.addColorStop(0.4, `rgba(217, 197, 170, ${0.92 * infEnv})`);
          ig.addColorStop(0.75, `rgba(168, 93, 58, ${0.65 * infEnv})`);
          ig.addColorStop(1, "rgba(168, 93, 58, 0)");
          ctx.fillStyle = ig;
          ctx.fillRect(400, 20, 96, 52);
          ctx.restore();
        }
      }

      ctx.restore();

      // Keep running only while playing or hover alpha is transitioning
      if (visibleRef.current && (st.playing || Math.abs(st.hoverAlpha - st.targetHoverAlpha) > 0.01)) {
        rafRef.current = requestAnimationFrame((ts) => drawRef.current(ts));
      } else {
        rafRef.current = 0;
      }
    },
    [ensurePaths],
  );

  useEffect(() => {
    drawRef.current = drawFrame;
  }, [drawFrame]);

  const scheduleDraw = useCallback(() => {
    if (!visibleRef.current || reducedMotionRef.current) return;
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame((ts) => drawRef.current(ts));
    }
  }, []);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = wrapRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) scheduleDraw();
        else if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }
      },
      { rootMargin: "80px 0px" },
    );
    io.observe(el);

    const onVis = () => {
      if (document.hidden && rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      } else if (!document.hidden && visibleRef.current) {
        scheduleDraw();
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scheduleDraw]);

  const toViewBoxPoint = (clientX: number, clientY: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return { x: 296, y: 46 };
    return {
      x: Math.max(0, Math.min(VIEWBOX_W, ((clientX - rect.left) / rect.width) * VIEWBOX_W)),
      y: Math.max(0, Math.min(VIEWBOX_H, ((clientY - rect.top) / rect.height) * VIEWBOX_H)),
    };
  };

  const triggerSignature = (clientX?: number, clientY?: number) => {
    if (reducedMotionRef.current) return;
    const pt =
      typeof clientX === "number" && typeof clientY === "number"
        ? toViewBoxPoint(clientX, clientY)
        : { x: 100, y: 46 };
    const st = animRef.current;
    // Prevent uncontrolled stacking: restart cleanly from current click point
    st.contactX = pt.x;
    st.contactY = pt.y;
    st.playing = true;
    st.startTime = performance.now();
    setActiveLabel(true);
    scheduleDraw();
  };

  return (
    <button
      ref={wrapRef}
      type="button"
      onClick={(e) => triggerSignature(e.clientX, e.clientY)}
      onPointerMove={(e) => {
        if (e.pointerType === "touch" || reducedMotionRef.current) return;
        const pt = toViewBoxPoint(e.clientX, e.clientY);
        animRef.current.hoverX = pt.x;
        animRef.current.targetHoverAlpha = 1;
        scheduleDraw();
      }}
      onPointerLeave={() => {
        animRef.current.targetHoverAlpha = 0;
        scheduleDraw();
      }}
      aria-label="Mindlooms — activate Infinite Chrome brand signature"
      aria-pressed={activeLabel}
      className={cn(
        "group relative inline-flex min-h-11 items-center rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg",
        className,
      )}
    >
      {/* Official SVG resting fallback & infinity curve reference */}
      <svg
        viewBox={LOGO_FULL_VIEWBOX}
        className="block h-8 w-auto sm:h-10"
        fill="#FFFFFF"
        fillRule="evenodd"
        aria-hidden="true"
      >
        <path d={SYMBOL_PATHS.leading} />
        <path d={SYMBOL_PATHS.arch} />
        <path d={SYMBOL_PATHS.terminal} />
        <path d={WORDMARK_PATHS.main} />
        <path d={WORDMARK_PATHS.infinity} />
        <path ref={infinityPathRef} d={INFINITY_PATH_D} fill="none" stroke="none" />
      </svg>

      {/* Clipped Liquid Chrome + Infinite Transfer canvas sitting strictly inside the exact logo paths */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
    </button>
  );
}
