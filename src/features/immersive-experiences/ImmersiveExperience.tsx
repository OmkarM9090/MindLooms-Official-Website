"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Compass, X } from "lucide-react";
import { ArchPoster } from "./three/ArchPoster";
import type { CameraFocus, SceneBridge } from "./three/ArchScene";
import { ExperienceControls } from "./components/ExperienceControls";
import { FloorSelector } from "./components/FloorSelector";
import type { FloorBand } from "./config/camera-presets";
import { ARCHITECTURAL_HOTSPOTS } from "./config/hotspots.config";
import type { LightingMode } from "./config/lighting-presets";
import { ButtonLink } from "@/components/ui/Button";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

// The 3D chunk (three + R3F) is only fetched when the section is near the viewport on a capable device.
const ArchScene = dynamic(() => import("./three/ArchScene"), { ssr: false });

const STAGES = [
  {
    title: "The blueprint",
    text: "Architectural structure emerges from wireframe geometry into limestone, bronze and glass.",
  },
  {
    title: "The arrival",
    text: "An aerial approach establishes scale, surrounding landscape and the street-level entrance.",
  },
  {
    title: "Amenity exploration",
    text: "Move through the landscaped podium, reflecting pool and courtyard terraces.",
  },
  {
    title: "Architecture & levels",
    text: "Select a hotspot or floor level to inspect residences, facade depth and amenities.",
  },
  {
    title: "The signature shot",
    text: "Golden-hour light settles across the towers, handing over to a low-friction sales inquiry.",
  },
];

function hasWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function detectCapable(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory && nav.deviceMemory <= 2) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return hasWebGL();
}

export function ImmersiveExperience() {
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const invalidate = useRef<(() => void) | null>(null);
  const hotspotEls = useRef<Array<HTMLElement | null>>([]);

  const [stage, setStage] = useState(0);
  const [capable, setCapable] = useState(false);
  const [webglSupported, setWebglSupported] = useState(false);
  const [force3D, setForce3D] = useState(false);
  const [near, setNear] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const [lightingMode, setLightingMode] = useState<LightingMode>("day");
  const [exploreMode, setExploreMode] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState<FloorBand | null>(null);
  const [openHotspot, setOpenHotspot] = useState<string | null>(null);
  const [inquiry, setInquiry] = useState<string | null>(null);
  const stageRef = useRef(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setWebglSupported(hasWebGL());
      setCapable(detectCapable());
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const canRender3D = capable || force3D;

  // Mount WebGL only while the section is within one viewport of the screen; release it otherwise.
  useEffect(() => {
    const el = track.current;
    if (!el || !canRender3D) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "100% 0px 100% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [canRender3D]);

  useGSAP(
    () => {
      const el = track.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            progress.current = self.progress;
            const s = Math.min(STAGES.length - 1, Math.floor(self.progress * STAGES.length));
            if (s !== stageRef.current) {
              stageRef.current = s;
              setStage(s);
            }
            invalidate.current?.();
          },
        });
      });
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 12%",
          end: "bottom bottom",
          onUpdate: (self) => {
            progress.current = self.progress;
            const s = Math.min(STAGES.length - 1, Math.floor(self.progress * STAGES.length));
            if (s !== stageRef.current) {
              stageRef.current = s;
              setStage(s);
            }
            invalidate.current?.();
          },
        });
      });
    },
    { scope: track },
  );

  const live = canRender3D && near && !paused && !failed;
  useEffect(() => {
    if (live) return;
    const id = requestAnimationFrame(() => setReady(false));
    return () => cancelAnimationFrame(id);
  }, [live]);

  const onReady = useCallback(() => setReady(true), []);
  const registerInvalidate = useCallback((fn: (() => void) | null) => {
    invalidate.current = fn;
  }, []);
  const onFail = useCallback(() => setFailed(true), []);

  const hotspot = ARCHITECTURAL_HOTSPOTS.find((h) => h.id === openHotspot) ?? null;

  const cameraFocus: CameraFocus = hotspot
    ? { position: hotspot.focusPos, target: hotspot.focusTarget }
    : selectedFloor
      ? { position: selectedFloor.focusPos, target: selectedFloor.focusTarget }
      : null;

  const handleSelectHotspot = (id: string) => {
    setSelectedFloor(null);
    setOpenHotspot((prev) => (prev === id ? null : id));
  };

  const handleSelectFloor = (band: FloorBand | null) => {
    setOpenHotspot(null);
    setSelectedFloor(band);
  };

  const handleResetView = () => {
    setOpenHotspot(null);
    setSelectedFloor(null);
    setExploreMode(false);
    invalidate.current?.();
  };

  const bridge: SceneBridge = {
    progress,
    registerInvalidate,
    hotspots: ARCHITECTURAL_HOTSPOTS,
    hotspotEls,
    lightingMode,
    exploreMode,
    cameraFocus,
    selectedFloor,
    onReady,
    onFail,
  };

  const showHotspots = live && ready && (stage === 3 || exploreMode || Boolean(openHotspot));

  return (
    <section id="experiences" data-theme="dark" aria-labelledby="exp-title" className="relative bg-bg text-fg">
      <div className="wrap pb-8 pt-16 lg:pb-16 lg:pt-32">
        <div className="grid-12 items-end gap-y-6 lg:gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <p className="eyebrow">Immersive experiences · Concept showcase</p>
            <h2 id="exp-title" data-fx="lines" className="mt-4 text-h1 font-semibold lg:mt-5">
              Some spaces deserve more than a website.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <p className="lead">
              We build immersive property websites with interactive 3D, architectural storytelling and thoughtfully
              designed inquiry flows. The development below is fictional and shows what we build.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-8">
              <ButtonLink href="/contact?interest=immersive-3d">Discuss your project</ButtonLink>
              <ButtonLink href="/experiences" variant="quiet">
                Explore the experience
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      <div ref={track} className="max-lg:motion-safe:h-[195vh] lg:motion-safe:h-[290vh]">
        <div className="relative max-lg:motion-safe:sticky max-lg:motion-safe:top-[4.25rem] lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-screen">
          {/* Visual stage */}
          <div className="relative aspect-[4/5] max-h-[62svh] w-full overflow-hidden border-y border-line bg-bg sm:aspect-[16/10] lg:motion-safe:absolute lg:motion-safe:inset-0 lg:motion-safe:aspect-auto lg:motion-safe:max-h-none lg:motion-safe:border-0">
            <ArchPoster className="absolute inset-0 h-full w-full" />
            {live && (
              <div
                className={cn(
                  "absolute inset-0 transition-opacity duration-700",
                  ready ? "opacity-100" : "opacity-0",
                  exploreMode ? "cursor-grab active:cursor-grabbing" : "pointer-events-none",
                )}
              >
                <ArchScene bridge={bridge} />
              </div>
            )}

            {/* Hotspots — real buttons, positioned each frame from 3D coordinates */}
            {live && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {ARCHITECTURAL_HOTSPOTS.map((h, i) => (
                  <button
                    key={h.id}
                    ref={(el) => {
                      hotspotEls.current[i] = el;
                    }}
                    type="button"
                    tabIndex={showHotspots ? 0 : -1}
                    aria-hidden={!showHotspots}
                    aria-label={`${h.title} — show details`}
                    aria-expanded={openHotspot === h.id}
                    onClick={() => handleSelectHotspot(h.id)}
                    className={cn(
                      "absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-bg/80 transition-opacity duration-500",
                      showHotspots ? "pointer-events-auto opacity-100 data-[front='0']:opacity-0" : "opacity-0",
                    )}
                  >
                    <span
                      className={cn(
                        "block h-2.5 w-2.5 rounded-full transition-colors",
                        openHotspot === h.id ? "bg-white" : "bg-copper-soft",
                      )}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Top controls: Multiple Realities, Explore, Reset, Pause, Skip */}
            <div className="absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-between gap-2 lg:inset-x-auto lg:bottom-auto lg:right-8 lg:top-24 lg:justify-end">
              <ExperienceControls
                lightingMode={lightingMode}
                onLightingChange={setLightingMode}
                exploreMode={exploreMode}
                onToggleExplore={() => setExploreMode((e) => !e)}
                hasFocus={Boolean(cameraFocus)}
                onResetView={handleResetView}
                paused={paused}
                onTogglePause={() => setPaused((p) => !p)}
                canWebgl={canRender3D && !failed}
              />
              {!canRender3D && webglSupported && !failed && (
                <button
                  type="button"
                  onClick={() => setForce3D(true)}
                  className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm border border-copper-soft/70 bg-bg/90 px-3.5 text-[0.875rem] font-medium text-fg backdrop-blur-sm transition-colors hover:bg-surface-2"
                >
                  <Box size={15} className="text-copper-soft" aria-hidden="true" />
                  Explore in 3D
                </button>
              )}
            </div>

            {/* Concept label + Explore hint */}
            <div className="absolute left-4 top-4 z-20 hidden flex-col gap-2 sm:flex lg:left-8 lg:top-24">
              <p className="mono-label flex items-center gap-2 rounded-xs bg-bg/90 px-2.5 py-1.5 text-muted backdrop-blur-sm">
                <Box size={14} aria-hidden="true" />
                Concept showcase · fictional development
              </p>
              {exploreMode && live && (
                <p className="mono-label inline-flex items-center gap-2 rounded-xs border border-copper-soft/50 bg-bg/90 px-2.5 py-1.5 text-fg">
                  <Compass size={13} className="text-copper-soft" aria-hidden="true" />
                  Drag to orbit 360° · scroll stays free
                </p>
              )}
              {live && ready && (
                <div className="mt-1">
                  <FloorSelector selectedFloor={selectedFloor} onSelectFloor={handleSelectFloor} />
                </div>
              )}
            </div>

            {/* Info card: hotspot details, selected floor level, or stage-4 conversion */}
            {(hotspot || selectedFloor || (stage === 4 && live)) && (
              <div
                role="region"
                aria-label={hotspot ? hotspot.title : selectedFloor ? selectedFloor.label : "Concept inquiry panel"}
                className="absolute bottom-4 right-4 z-20 hidden w-[min(23rem,calc(100%-2rem))] rounded-md border border-line bg-surface p-5 shadow-float lg:block"
              >
                {hotspot ? (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="mono-label text-accent">{hotspot.tag}</p>
                        <p className="mt-1 font-display text-h4 font-semibold">{hotspot.title}</p>
                      </div>
                      <button
                        type="button"
                        aria-label="Close details"
                        onClick={() => setOpenHotspot(null)}
                        className="-mr-2 -mt-2 inline-flex h-11 w-11 items-center justify-center rounded-sm hover:bg-surface-2"
                      >
                        <X size={18} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-2 text-[0.9375rem] text-muted">{hotspot.text}</p>
                  </>
                ) : selectedFloor ? (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="mono-label text-accent">{selectedFloor.levelRange} · Concept</p>
                        <p className="mt-1 font-display text-h4 font-semibold">{selectedFloor.label}</p>
                      </div>
                      <button
                        type="button"
                        aria-label="Clear level selection"
                        onClick={() => setSelectedFloor(null)}
                        className="-mr-2 -mt-2 inline-flex h-11 w-11 items-center justify-center rounded-sm hover:bg-surface-2"
                      >
                        <X size={18} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-2 text-[0.9375rem] text-muted">{selectedFloor.summary}</p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-h4 font-semibold">Book a private walkthrough</p>
                    <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose an enquiry type">
                      {["Book a site visit", "Request brochure", "Talk to sales"].map((o) => (
                        <button
                          key={o}
                          type="button"
                          aria-pressed={inquiry === o}
                          onClick={() => setInquiry(o)}
                          className={cn(
                            "min-h-11 rounded-sm border px-3.5 text-[0.9375rem] transition-colors",
                            inquiry === o ? "border-fg bg-fg text-bg" : "border-line-strong hover:border-fg",
                          )}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                    <p aria-live="polite" className="mt-4 min-h-10 text-[0.875rem] text-muted">
                      {inquiry
                        ? `Concept preview: “${inquiry}” — on a real project this opens your enquiry flow and lands in your CRM or inbox.`
                        : "Concept preview. Choose an option to see how the final step of the journey works."}
                    </p>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile active stage caption (updates live as the sticky 3D scene progresses 01 -> 05) */}
          <div className="wrap pt-4 lg:hidden">
            <div className="flex items-center justify-between gap-3 rounded-md border border-line bg-surface/90 px-3.5 py-2.5">
              <div className="min-w-0">
                <p className="mono-label text-[0.6875rem] text-accent">
                  0{stage + 1} / 05 · {STAGES[stage].title}
                </p>
                <p className="mt-0.5 text-[0.8125rem] leading-snug text-muted">{STAGES[stage].text}</p>
              </div>
            </div>
            <div aria-hidden="true" className="mt-2.5 flex gap-1.5">
              {STAGES.map((s, i) => (
                <span key={s.title} className={cn("h-0.5 flex-1 transition-colors duration-300", i <= stage ? "bg-copper-soft" : "bg-line-strong")} />
              ))}
            </div>
          </div>

          {/* Mobile floor selector + active hotspot/floor details */}
          {live && ready && (
            <div className="wrap pt-3 lg:hidden">
              <FloorSelector selectedFloor={selectedFloor} onSelectFloor={handleSelectFloor} />
              {(hotspot || selectedFloor) && (
                <div
                  role="region"
                  aria-label={hotspot ? hotspot.title : selectedFloor!.label}
                  className="mt-4 rounded-md border border-line bg-surface p-4 shadow-raise"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="mono-label text-accent">
                        {hotspot ? hotspot.tag : `${selectedFloor!.levelRange} · Concept`}
                      </p>
                      <p className="mt-1 font-display text-h4 font-semibold">
                        {hotspot ? hotspot.title : selectedFloor!.label}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Close details"
                      onClick={() => {
                        setOpenHotspot(null);
                        setSelectedFloor(null);
                      }}
                      className="-mr-2 -mt-2 inline-flex h-11 w-11 items-center justify-center rounded-sm hover:bg-surface-2"
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>
                  <p className="mt-2 text-[0.9375rem] text-muted">
                    {hotspot ? hotspot.text : selectedFloor!.summary}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Stage narrative — hidden on mobile when sticky live stage caption is shown; animated caption on pinned desktop */}
          <div className="wrap pointer-events-none relative z-10 hidden pb-12 pt-8 motion-reduce:block lg:block lg:motion-safe:absolute lg:motion-safe:inset-x-0 lg:motion-safe:bottom-0 lg:motion-safe:pb-10 lg:motion-safe:pt-0">
            <ol className="pointer-events-auto grid gap-0 lg:motion-safe:relative lg:motion-safe:block lg:motion-safe:h-44 lg:motion-safe:max-w-md lg:motion-safe:rounded-md lg:motion-safe:border lg:motion-safe:border-line lg:motion-safe:bg-bg/85 lg:motion-safe:p-6">
              {STAGES.map((s, i) => (
                <li
                  key={s.title}
                  aria-current={stage === i ? "step" : undefined}
                  className={cn(
                    "border-t border-line py-5",
                    "lg:motion-safe:absolute lg:motion-safe:inset-6 lg:motion-safe:border-0 lg:motion-safe:p-0",
                    "lg:motion-safe:transition-[opacity,transform] lg:motion-safe:duration-500 lg:motion-safe:ease-[var(--ease-loom)]",
                    stage === i
                      ? "lg:motion-safe:translate-y-0 lg:motion-safe:opacity-100"
                      : "lg:motion-safe:pointer-events-none lg:motion-safe:translate-y-3 lg:motion-safe:opacity-0",
                  )}
                >
                  <p className="mono-label text-accent">
                    0{i + 1} / 05
                  </p>
                  <h3 className="mt-2 font-display text-h4 font-semibold">{s.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <div aria-hidden="true" className="mt-4 hidden gap-1.5 lg:motion-safe:flex lg:motion-safe:max-w-md">
              {STAGES.map((s, i) => (
                <span key={s.title} className={cn("h-px flex-1 transition-colors duration-500", i <= stage ? "bg-copper-soft" : "bg-line-strong")} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {(failed || (!canRender3D && !paused)) && (
        <p className="wrap pb-12 pt-2 text-[0.9375rem] text-muted lg:motion-safe:sr-only">
          {failed
            ? "Interactive 3D is unavailable on this device, so the illustrated version is shown."
            : "The interactive 3D version loads on larger screens. "}
          <Link href="/experiences" className="link-underline text-fg">
            See how immersive experiences work
          </Link>
          .
        </p>
      )}
    </section>
  );
}
