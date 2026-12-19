"use client";

import { useRef, useState } from "react";
import {
  BarChart3,
  BookOpen,
  Calculator,
  Database,
  Globe,
  MessagesSquare,
  Sheet,
  Stamp,
  type LucideIcon,
} from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type FragmentNode = {
  label: string;
  icon: LucideIcon;
  becomes: string;
  /** desktop (md+) position, mobile position — percentages of the stage */
  d: [number, number];
  m: [number, number];
  /** scattered start offset (px) + rotation */
  from: [number, number, number];
};

const NODES: FragmentNode[] = [
  { label: "Spreadsheets", icon: Sheet, becomes: "Structured records with permissions and history.", d: [14, 14], m: [30, 6], from: [90, 70, -8] },
  { label: "Chat groups", icon: MessagesSquare, becomes: "Notices and conversations tied to the work they are about.", d: [14, 50], m: [70, 6], from: [150, -30, 6] },
  { label: "Paper registers", icon: BookOpen, becomes: "Digital logs that are searchable, auditable and shared.", d: [14, 86], m: [20, 25], from: [110, -90, -10] },
  { label: "Accounts", icon: Calculator, becomes: "Finance that updates itself from the events that cause it.", d: [86, 14], m: [80, 25], from: [-110, 80, 9] },
  { label: "Customer data", icon: Database, becomes: "One view of every person, unit or enquiry.", d: [86, 50], m: [20, 75], from: [-160, -20, -6] },
  { label: "Approvals", icon: Stamp, becomes: "Rules and limits that route decisions to the right person.", d: [86, 86], m: [80, 75], from: [-90, -100, 8] },
  { label: "Website", icon: Globe, becomes: "A front door connected to what happens behind it.", d: [50, 9], m: [30, 94], from: [60, 110, 7] },
  { label: "Reports", icon: BarChart3, becomes: "Answers that are ready when someone asks the question.", d: [50, 91], m: [70, 94], from: [-60, -110, -7] },
];

const OUTCOMES = [
  { k: "Data", v: "Records live in one place, with history and clear ownership." },
  { k: "Automation", v: "Routine steps run themselves; people handle the exceptions." },
  { k: "Software", v: "Products shaped around how the business actually works." },
  { k: "Design", v: "Interfaces clear enough to need very little explanation." },
];

export function TechShowcase() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      const stageEl = stage.current;
      const hubEl = hub.current;
      const svgEl = svg.current;
      if (!stageEl || !hubEl || !svgEl) return;
      const nodes = gsap.utils.toArray<HTMLElement>("[data-node]", stageEl);
      const lines = gsap.utils.toArray<SVGPathElement>("[data-line]", svgEl);

      // Lines are measured from real layout so they stay exact at every breakpoint.
      const layout = () => {
        const w = stageEl.clientWidth;
        const h = stageEl.clientHeight;
        svgEl.setAttribute("viewBox", `0 0 ${w} ${h}`);
        // Elements are anchored by their centre (left/top + translate -50%), so offsetLeft/Top ARE the centres.
        const hx = hubEl.offsetLeft;
        const hy = hubEl.offsetTop;
        nodes.forEach((n, i) => {
          lines[i].setAttribute("d", `M${hx} ${hy} L${n.offsetLeft} ${n.offsetTop}`);
        });
      };
      layout();
      const ro = new ResizeObserver(layout);
      ro.observe(stageEl);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: { trigger: stageEl, start: "top 80%", end: "center 45%", scrub: 0.6 },
        });
        gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
        nodes.forEach((n, i) => {
          const [x, y, r] = NODES[i].from;
          tl.from(n, { x, y, rotation: r, opacity: 0.55, duration: 1 }, i * 0.03);
        });
        tl.to(lines, { strokeDashoffset: 0, duration: 0.7, stagger: 0.04, ease: "power2.out" }, 0.45)
          .from(hubEl, { scale: 0.9, duration: 0.5 }, 0.6)
          .fromTo("[data-outcome]", { opacity: 0.4 }, { opacity: 1, duration: 0.5, stagger: 0.1 }, 0.8);
      });

      return () => ro.disconnect();
    },
    { scope: root },
  );

  return (
    <section id="technology" ref={root} data-theme="white" aria-labelledby="tech-title" className="section overflow-x-clip">
      <div className="wrap">
        <div className="grid-12 gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow">Technology showcase</p>
            <h2 id="tech-title" data-fx="lines" className="mt-5 text-h1 font-semibold">
              From fragmented systems to connected intelligence.
            </h2>
          </div>
          <p className="lead col-span-12 self-end lg:col-span-4 lg:col-start-9">
            Most businesses already have the pieces — in spreadsheets, chat threads, registers and disconnected tools.
            We connect them into one system that people can actually run the business on.
          </p>
        </div>

        <div
          ref={stage}
          className="relative mx-auto mt-14 h-[40rem] w-full max-w-[72rem] md:h-[34rem]"
        >
          <svg ref={svg} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none">
            {NODES.map((n, i) => (
              <path
                key={n.label}
                data-line
                pathLength={1}
                strokeWidth={active === i ? 2 : 1}
                className={cn("transition-[stroke,stroke-width] duration-300", active === i ? "stroke-copper" : "stroke-line-strong")}
              />
            ))}
          </svg>

          <div
            ref={hub}
            className="absolute left-1/2 top-1/2 z-10 flex h-[7.5rem] w-[7.5rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-2 rounded-full border border-copper-dark/40 bg-bg shadow-raise"
          >
            <LogoMark className="h-6 w-auto" />
            <span className="mono-label text-center leading-tight text-fg">One system</span>
          </div>

          {NODES.map((n, i) => {
            const Icon = n.icon;
            return (
              <div
                key={n.label}
                data-node
                style={{ "--dx": `${n.d[0]}%`, "--dy": `${n.d[1]}%`, "--mx": `${n.m[0]}%`, "--my": `${n.m[1]}%` } as React.CSSProperties}
                className="absolute left-[var(--mx)] top-[var(--my)] z-10 -translate-x-1/2 -translate-y-1/2 md:left-[var(--dx)] md:top-[var(--dy)]"
              >
                <button
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => setActive(active === i ? null : i)}
                  className={cn(
                    "flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-sm border bg-bg px-2.5 py-2.5 text-left text-[0.875rem] font-medium transition-colors md:px-4 md:text-[0.9375rem]",
                    active === i ? "border-fg bg-fg text-bg" : "border-line-strong text-fg hover:border-fg",
                  )}
                >
                  <Icon size={18} strokeWidth={1.6} className="shrink-0" aria-hidden="true" />
                  {n.label}
                </button>
              </div>
            );
          })}
        </div>

        <p aria-live="polite" className="mx-auto mt-6 min-h-12 max-w-[72rem] text-center text-[1.0625rem] text-muted">
          {active === null ? (
            "Select any fragment to see what it becomes."
          ) : (
            <>
              <span className="font-medium text-fg">{NODES[active].label}</span> → {NODES[active].becomes}
            </>
          )}
        </p>

        <dl className="mx-auto mt-14 grid max-w-[72rem] gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {OUTCOMES.map((o, i) => (
            <div key={o.k} data-outcome className={cn("lg:px-6", i > 0 && "lg:border-l lg:border-line", i === 0 && "lg:pl-0")}>
              <dt className="mono-label text-accent">0{i + 1} · {o.k}</dt>
              <dd className="mt-3 text-[1rem] text-fg/80">{o.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
