"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { mq } from "@/config/tokens";
import { processSteps } from "@/config/content";
import { cn } from "@/lib/cn";
import styles from "./process-journey.module.css";

type StageMeta = {
  shortLabel: string;
  tag: string;
  words: [string, string];
  contrastLine: string;
  metricCodes: [string, string, string];
};

const STAGE_META: readonly StageMeta[] = [
  {
    shortLabel: "Discover",
    tag: "// STAGE 01 — PROBLEM FRAMING",
    words: ["TRACE", "SCOPE"],
    contrastLine: "Not Assumptions.",
    metricCodes: ["01", "02", "03"],
  },
  {
    shortLabel: "Build",
    tag: "// STAGE 02 — ARCHITECTURE & CODE",
    words: ["DESIGN", "BUILD"],
    contrastLine: "Built To Be Tried Early.",
    metricCodes: ["01", "02", "03"],
  },
  {
    shortLabel: "Refine",
    tag: "// STAGE 03 — PRODUCTION & EVOLUTION",
    words: ["SHIP", "EVOLVE"],
    contrastLine: "Shaped By Real Usage.",
    metricCodes: ["01", "02", "03"],
  },
];

/** Deterministic orbital scatter offset per character index (zero hydration mismatch). */
function scatterOffset(index: number) {
  const angle = (index * 137.5 * Math.PI) / 180;
  const dist = 34 + ((index * 19) % 44);
  return {
    x: Math.round(Math.cos(angle) * dist),
    y: Math.round(Math.sin(angle) * dist * 0.82),
    rot: ((index * 29) % 52) - 26,
    scale: 0.64 + ((index * 11) % 5) * 0.11,
  };
}

function KineticLockup({
  words,
  stageIndex,
  active,
  enabled,
}: {
  words: [string, string];
  stageIndex: number;
  active: boolean;
  enabled: boolean;
}) {
  const lockupRef = useRef<HTMLDivElement>(null);
  const fullPhrase = `${words[0]} × ${words[1]}`;

  useGSAP(
    () => {
      if (!enabled || !active || !lockupRef.current) return;
      const chars = Array.from(lockupRef.current.querySelectorAll<HTMLElement>("[data-schar]"));
      const cross = lockupRef.current.querySelector<HTMLElement>("[data-scross]");
      if (!chars.length) return;

      const isDesktop = window.innerWidth >= 1024;
      const tl = gsap.timeline();

      chars.forEach((ch, idx) => {
        const off = scatterOffset(idx + stageIndex * 7);
        tl.fromTo(
          ch,
          {
            x: off.x,
            y: off.y,
            rotation: off.rot,
            scale: off.scale,
            opacity: 0,
            filter: isDesktop ? "blur(5px)" : "blur(2.5px)",
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.82,
            ease: "expo.out",
            clearProps: "filter",
          },
          idx * 0.028,
        );
      });

      if (cross) {
        tl.fromTo(
          cross,
          { scale: 0.35, rotation: -90, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 0.68, ease: "back.out(1.7)" },
          0.18,
        );
      }
    },
    { scope: lockupRef, dependencies: [stageIndex, active, enabled], revertOnUpdate: true },
  );

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!enabled || e.pointerType !== "mouse" || !lockupRef.current) return;
    const chars = lockupRef.current.querySelectorAll<HTMLElement>("[data-schar]");
    for (const ch of chars) {
      const r = ch.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = cx - e.clientX;
      const dy = cy - e.clientY;
      const dist = Math.hypot(dx, dy);
      if (dist < 110 && dist > 0.5) {
        const force = (1 - dist / 110) * 14;
        gsap.to(ch, {
          x: (dx / dist) * force,
          y: (dy / dist) * force,
          rotation: (dx / dist) * 6,
          duration: 0.32,
          ease: "power3.out",
          overwrite: "auto",
        });
      } else {
        gsap.to(ch, {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 0.55,
          ease: "expo.out",
          overwrite: "auto",
        });
      }
    }
  }

  function handlePointerLeave() {
    if (!enabled || !lockupRef.current) return;
    const chars = lockupRef.current.querySelectorAll<HTMLElement>("[data-schar]");
    gsap.to(chars, {
      x: 0,
      y: 0,
      rotation: 0,
      duration: 0.62,
      ease: "elastic.out(1, 0.65)",
      overwrite: "auto",
    });
  }

  return (
    <div
      ref={lockupRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={styles.lockup}
    >
      <span className="sr-only">{fullPhrase}</span>
      <div aria-hidden="true" className={styles.wordRow}>
        <span className={styles.word}>
          {words[0].split("").map((char, idx) => (
            <span key={`${stageIndex}-w0-${idx}`} data-schar="" className={styles.char}>
              {char}
            </span>
          ))}
        </span>
        <span data-scross="" className={styles.cross}>
          ×
        </span>
        <span className={styles.word}>
          {words[1].split("").map((char, idx) => (
            <span key={`${stageIndex}-w1-${idx}`} data-schar="" className={styles.char}>
              {char}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

export function ProcessJourney() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const manualRef = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [manual, setManual] = useState(false);
  const [stage, setStage] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);
  const count = processSteps.length;
  const playing = enabled && visible && !manual;

  useEffect(() => {
    manualRef.current = manual;
  }, [manual]);

  useEffect(() => {
    const motion = matchMedia(mq.reduce);
    let inView = false;
    function sync() {
      setEnabled(!motion.matches);
      setVisible(inView && !document.hidden);
    }
    const el = runwayRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: [0, 0.12] },
    );
    io.observe(el);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      io.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh(true));
    return () => cancelAnimationFrame(id);
  }, [enabled]);

  // Desktop sticky scroll links scroll progress to kinetic stage changes
  useGSAP(
    () => {
      if (!enabled || !runwayRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: runwayRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            setScrollRatio(self.progress);
            if (manualRef.current) return;
            const next = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
            setStage((cur) => (cur === next ? cur : next));
          },
        });
      });
      return () => mm.revert();
    },
    { scope: runwayRef, dependencies: [enabled] },
  );

  // Subtle auto timer when playing & stationary (works seamlessly on mobile + if user pauses mid-section)
  useGSAP(
    () => {
      if (!playing) return;
      gsap.fromTo(
        "[data-pbar]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 4.5,
          ease: "none",
          onComplete: () => {
            if (!manualRef.current) setStage((i) => (i + 1) % count);
          },
        },
      );
    },
    { scope: runwayRef, dependencies: [stage, playing, count], revertOnUpdate: true },
  );

  function selectStage(i: number) {
    setManual(true);
    setStage((i + count) % count);
  }

  return (
    <div
      ref={runwayRef}
      className={cn(styles.runway, enabled && styles.enhancedRunway)}
      data-enhanced={enabled}
      data-active={visible}
      data-playing={playing}
    >
      <div className={styles.stickyFrame}>
        <div className="wrap w-full py-14 lg:py-16">
          {/* Top Editorial Header & Step Selector Row */}
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 id="process-title" data-fx="lines" className="mt-4 max-w-[20ch] text-h1 font-semibold text-[#fafaf8]">
                From the first question to a working product<span className="text-accent">.</span>
              </h2>
            </div>

            {enabled && (
              <div className={styles.stageNav} role="group" aria-label="How we work stages">
                {STAGE_META.map((meta, i) => {
                  const pressed = stage === i;
                  return (
                    <button
                      key={meta.shortLabel}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => selectStage(i)}
                      className={styles.stagePill}
                    >
                      <span className="font-mono text-[11px] text-copper-soft">0{i + 1}</span>
                      <span>{meta.shortLabel}</span>
                      {pressed && <span data-pbar="" className={styles.progressBar} aria-hidden="true" />}
                    </button>
                  );
                })}
                <button
                  type="button"
                  aria-label="Automatic playback for How we work"
                  aria-pressed={!manual}
                  onClick={() => setManual((m) => !m)}
                  className={styles.autoToggle}
                >
                  <span className={styles.autoDot} aria-hidden="true" />
                  Auto
                </button>
              </div>
            )}
          </div>

          {/* Asymmetric Reference Split: Left Scattered Kinetic Statement | Right System Spec Readout */}
          <ol className={cn(styles.gridPanels, "mt-10 lg:mt-14")} aria-live={manual ? "polite" : "off"}>
            {processSteps.map((step, i) => {
              const meta = STAGE_META[i];
              const isCurrent = stage === i;
              return (
                <li
                  key={step.n}
                  id={`stage-${i}`}
                  inert={enabled && !isCurrent}
                  data-current={isCurrent ? "" : undefined}
                  className={styles.panel}
                >
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* LEFT COLUMN: Massive Scattered-to-Assembled Kinetic Words */}
                    <div className="lg:col-span-6">
                      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8d9088]">
                        <span>Stage {step.n} / 03</span>
                        <span className="hidden h-px w-8 bg-white/15 lg:inline-block" aria-hidden="true" />
                        <span className="hidden text-copper-soft lg:inline">
                          {enabled ? "Scroll or hover letters" : step.title}
                        </span>
                      </div>

                      <KineticLockup
                        words={meta.words}
                        stageIndex={i}
                        active={isCurrent && visible}
                        enabled={enabled}
                      />

                      {/* Subtle desktop scroll progress track */}
                      {enabled && (
                        <div className="mt-6 hidden items-center gap-3 lg:flex" aria-hidden="true">
                          <span className="font-mono text-[10.5px] text-[#757870]">SCROLL PROGRESS</span>
                          <div className="relative h-px w-36 bg-white/12">
                            <span
                              className="absolute inset-y-0 left-0 bg-copper-soft transition-[width] duration-300"
                              style={{ width: `${Math.round(Math.max(8, (scrollRatio || (i + 1) / 3) * 100))}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* RIGHT COLUMN: Editorial Spec Profile + Bottom 3-Column Metrics */}
                    <div className="lg:col-span-6">
                      <div className="flex items-center gap-2.5 font-mono text-[11.5px] tracking-wider text-[#9a9d95]">
                        <span className="size-2 rounded-full bg-copper-soft shadow-[0_0_0_4px_rgba(196,138,103,0.18)]" />
                        <span>{meta.tag}</span>
                      </div>

                      <div className="mt-4">
                        <h3 className="font-display text-h2 font-semibold tracking-tight text-[#fafaf8]">
                          {step.title}
                        </h3>
                        <p className="mt-0.5 font-display text-h3 font-light italic tracking-tight text-[#a6a8a2]">
                          {meta.contrastLine}
                        </p>
                      </div>

                      <p className="mt-6 max-w-[46ch] border-l border-copper-soft/50 pl-4 text-base leading-relaxed text-[#c5c7c1] lg:text-[1.0625rem]">
                        {step.text}
                      </p>

                      {/* 3-Column Hairline-Divided Deliverables Readout */}
                      <div className="mt-8 border-t border-white/10 pt-6">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
                          {step.gets.map((item, gi) => (
                            <div
                              key={item}
                              className={cn(
                                gi > 0 && "sm:pl-5",
                                gi < 2 && "sm:pr-5",
                              )}
                            >
                              <span
                                className={cn(
                                  "block font-display text-2xl font-bold tracking-tight",
                                  gi === 1 ? "text-copper-soft" : "text-[#fafaf8]",
                                )}
                              >
                                {meta.metricCodes[gi]}
                              </span>
                              <span className="mt-1.5 block font-mono text-[11.5px] leading-snug text-[#9d9f98]">
                                {item}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
