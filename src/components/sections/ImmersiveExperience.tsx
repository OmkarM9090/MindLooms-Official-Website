"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Pause, Play, X } from "lucide-react";
import { ArchPoster } from "@/components/three/ArchPoster";
import type { Hotspot, SceneBridge } from "@/components/three/ArchScene";
import { ButtonLink } from "@/components/ui/Button";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

// The 3D chunk (three + R3F) is only fetched when the section is near the viewport on a capable device.
const ArchScene = dynamic(() => import("@/components/three/ArchScene"), { ssr: false });

const STAGES = [
  { title: "Exterior reveal", text: "The building appears the way a buyer first imagines it — in context, at dusk, before a single brochure page." },
  { title: "The approach", text: "The camera moves with intent: from the street to the entrance, the way a real visitor would arrive." },
  { title: "Amenity exploration", text: "Move through shared spaces — decks, gardens, the clubhouse — and see how they relate to the homes." },
  { title: "Property information", text: "Hotspots reveal details exactly where they matter. Select one to explore." },
  { title: "The inquiry", text: "Every journey ends where the business needs it to: a clear, low-friction conversation with the sales team." },
];

const HOTSPOTS: Array<Hotspot & { title: string; text: string }> = [
  { id: "deck", position: [-3.2, 1.6, 4.4], title: "Amenity deck", text: "Pool, garden terrace and clubhouse — each linked to plans, photography and booking enquiries." },
  { id: "tower", position: [-5.5, 9.5, 1.2], title: "Tower A residences", text: "Unit types, areas and availability appear here, connected to your inventory or CRM." },
  { id: "arrival", position: [5.5, 2.7, 8.2], title: "Arrival & lobby", text: "Where the walkthrough hands over to a clear next step: book a visit or request the brochure." },
];

function detectCapable(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory && nav.deviceMemory <= 2) return false;
  if (!window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function ImmersiveExperience() {
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const invalidate = useRef<(() => void) | null>(null);
  const hotspotEls = useRef<Array<HTMLElement | null>>([]);

  const [stage, setStage] = useState(0);
  const [capable, setCapable] = useState(false);
  const [near, setNear] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [openHotspot, setOpenHotspot] = useState<string | null>(null);
  const [inquiry, setInquiry] = useState<string | null>(null);
  const stageRef = useRef(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => setCapable(detectCapable()));
    return () => cancelAnimationFrame(id);
  }, []);

  // Mount WebGL only while the section is within one viewport of the screen; release it otherwise.
  useEffect(() => {
    const el = track.current;
    if (!el || !capable) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "100% 0px 100% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [capable]);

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
    },
    { scope: track },
  );

  const live = capable && near && !paused && !failed;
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
  const bridge: SceneBridge = {
    progress,
    registerInvalidate,
    hotspots: HOTSPOTS,
    hotspotEls,
    onReady,
    onFail,
  };

  const hotspot = HOTSPOTS.find((h) => h.id === openHotspot);
  const showHotspots = live && ready && stage === 3;

  return (
    <section id="experiences" data-theme="dark" aria-labelledby="exp-title" className="relative bg-bg text-fg">
      <div className="wrap pb-12 pt-24 lg:pb-16 lg:pt-32">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <p className="eyebrow">Immersive experiences · Concept showcase</p>
            <h2 id="exp-title" data-fx="lines" className="mt-5 text-h1 font-semibold">
              Some spaces deserve more than a website.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <p className="lead">
              We turn property websites into cinematic, interactive journeys — real-time 3D, scroll-led storytelling
              and inquiry flows built to convert. The development below is fictional; it shows what we build.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="/contact?interest=immersive-3d">Discuss your project</ButtonLink>
              <ButtonLink href="/experiences" variant="quiet">
                Explore the experience
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>

      <div ref={track} className="lg:motion-safe:h-[430vh]">
        <div className="relative lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-screen">
          {/* Visual stage */}
          <div className="relative aspect-[4/3] w-full overflow-hidden border-y border-line bg-bg sm:aspect-[16/9] lg:motion-safe:absolute lg:motion-safe:inset-0 lg:motion-safe:aspect-auto lg:motion-safe:border-0">
            <ArchPoster className="absolute inset-0 h-full w-full" />
            {live && (
              <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
                <ArchScene bridge={bridge} />
              </div>
            )}

            {/* Hotspots — real buttons, positioned each frame from 3D coordinates */}
            {live && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {HOTSPOTS.map((h, i) => (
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
                    onClick={() => setOpenHotspot(openHotspot === h.id ? null : h.id)}
                    className={cn(
                      "absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-obsidian/60 transition-opacity duration-500",
                      showHotspots ? "pointer-events-auto opacity-100 data-[front='0']:opacity-0" : "opacity-0",
                    )}
                  >
                    <span className={cn("block h-2.5 w-2.5 rounded-full", openHotspot === h.id ? "bg-white" : "bg-azure")} />
                  </button>
                ))}
              </div>
            )}

            {/* Controls — pause or exit at any time */}
            <div className="absolute right-4 top-4 z-20 flex items-center gap-2 lg:right-8 lg:top-24">
              {capable && !failed && (
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-pressed={paused}
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-line bg-bg/90 px-3.5 text-[0.875rem] font-medium text-fg transition-colors hover:bg-surface-2"
                >
                  {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                  {paused ? "Resume 3D" : "Pause 3D"}
                </button>
              )}
              <a
                href="#why"
                className="hidden min-h-11 items-center rounded-sm border border-line bg-bg/90 px-3.5 text-[0.875rem] font-medium text-fg transition-colors hover:bg-surface-2 lg:motion-safe:inline-flex"
              >
                Skip section
              </a>
            </div>

            <p className="mono-label absolute left-4 top-4 z-20 flex items-center gap-2 rounded-xs bg-bg/90 px-2.5 py-1.5 text-muted lg:left-8 lg:top-24">
              <Box size={14} aria-hidden="true" />
              Concept showcase · fictional development
            </p>

            {/* Info card: hotspot details / conversion step */}
            {(hotspot || (stage === 4 && live)) && (
              <div
                role="region"
                aria-label={hotspot ? hotspot.title : "Concept inquiry panel"}
                className="absolute bottom-4 right-4 z-20 hidden w-[min(22rem,calc(100%-2rem))] rounded-md border border-line bg-surface p-5 shadow-float lg:block"
              >
                {hotspot ? (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-display text-h4 font-semibold">{hotspot.title}</p>
                      <button
                        type="button"
                        aria-label="Close details"
                        onClick={() => setOpenHotspot(null)}
                        className="-mr-2 -mt-2 inline-flex h-11 w-11 items-center justify-center rounded-sm hover:bg-surface-2"
                      >
                        <X size={18} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-1 text-[0.9375rem] text-muted">{hotspot.text}</p>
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
                            inquiry === o ? "border-white bg-white text-obsidian" : "border-line-strong hover:border-white",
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

          {/* Stage narrative — a plain ordered list on mobile/static; an animated caption on the pinned desktop stage */}
          <div className="wrap pointer-events-none relative z-10 pb-14 pt-10 lg:motion-safe:absolute lg:motion-safe:inset-x-0 lg:motion-safe:bottom-0 lg:motion-safe:pb-10 lg:motion-safe:pt-0">
            <ol className="pointer-events-auto grid gap-0 lg:motion-safe:relative lg:motion-safe:block lg:motion-safe:max-w-md lg:motion-safe:h-44 lg:motion-safe:rounded-md lg:motion-safe:border lg:motion-safe:border-line lg:motion-safe:bg-bg/85 lg:motion-safe:p-6">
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
                <span key={s.title} className={cn("h-px flex-1 transition-colors duration-500", i <= stage ? "bg-azure" : "bg-line-strong")} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {(failed || (!capable && !paused)) && (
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
