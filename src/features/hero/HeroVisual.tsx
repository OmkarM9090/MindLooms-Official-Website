"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { intro, motionTokens as T } from "@/config/tokens";

/**
 * Hero sculpture — an original woven lattice of satin ribbons (pure SVG, zero WebGL).
 * Over/under weaving is built with three passes: verticals, horizontals, then verticals re-drawn
 * (clipped) at alternate crossings. This is the static, lightweight fallback AND the final visual:
 * layers drift with scroll and pointer on separate wrappers (no property is driven twice).
 */

const W = 84;
const VERTICALS = [
  { x: 110, tone: "ceramic-black" },
  { x: 300, tone: "ivory" },
  { x: 490, tone: "copper" },
  { x: 680, tone: "ceramic-black" },
] as const;
const HORIZONTALS = [
  { y: 130, tone: "ivory" },
  { y: 320, tone: "ceramic-black" },
  { y: 510, tone: "champagne" },
  { y: 700, tone: "ceramic-black" },
] as const;

const vPath = (x: number) => `M${x} -140 C ${x + 40} 200, ${x - 40} 580, ${x} 920`;
const hPath = (y: number) => `M-140 ${y} C 200 ${y - 40}, 580 ${y + 40}, 920 ${y}`;

/** Crossing cells: ribbon i (vertical) × ribbon j (horizontal). Even parity = vertical over. */
const cells = VERTICALS.flatMap((v, i) =>
  HORIZONTALS.map((h, j) => ({ x: v.x - 66, y: h.y - 66, even: (i + j) % 2 === 0 })),
);

function Ribbon({ id, d, tone, dir }: { id: string; d: string; tone: string; dir: "v" | "h" }) {
  const shift = dir === "v" ? "translate(-17 0)" : "translate(0 -17)";
  const shade = dir === "v" ? "translate(29 0)" : "translate(0 29)";
  return (
    <g id={id}>
      <path d={d} stroke="rgba(12,12,12,0.16)" strokeWidth={W + 2} />
      <path d={d} stroke={`url(#${dir}-${tone})`} strokeWidth={W} />
      <path d={d} stroke="rgba(12,12,12,0.16)" strokeWidth={16} transform={shade} />
      <path d={d} stroke={`url(#s-${dir})`} strokeWidth={20} transform={shift} />
    </g>
  );
}

export function HeroVisual() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      const layers = gsap.utils.toArray<HTMLElement>("[data-layer]", el);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const sculpt = el.querySelector("[data-sculpture]");
        const enter = () =>
          gsap.fromTo(
            sculpt,
            { clipPath: "inset(0 0 0 100%)", scale: 1.04, autoAlpha: 0 },
            { clipPath: "inset(0 0 0 0%)", scale: 1, autoAlpha: 1, duration: 0.85, ease: T.ease.expo },
          );
        gsap.set(sculpt, { autoAlpha: 0 });
        let removeListener = () => {};
        if (document.documentElement.dataset.intro === "play") {
          const go = () => enter();
          window.addEventListener(intro.doneEvent, go, { once: true });
          removeListener = () => window.removeEventListener(intro.doneEvent, go);
        } else enter();

        return removeListener;
      });

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        layers.forEach((layer) => {
          const speed = Number(layer.dataset.layer) || 0;
          gsap.to(layer, {
            y: speed * 90,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: true },
          });
        });
        const inner = gsap.utils.toArray<HTMLElement>("[data-pointer]", el);
        inner.forEach((n, i) => {
          gsap.to(n, {
            y: i % 2 === 0 ? -8 : 8,
            scale: i % 2 === 0 ? 1.02 : 1.015,
            duration: 4.5 + i * 0.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });
      });

      mm.add("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        // Scroll drift — outer wrappers only
        layers.forEach((layer) => {
          const speed = Number(layer.dataset.layer) || 0;
          gsap.to(layer, {
            y: speed * 220,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top top", end: "bottom top", scrub: true },
          });
        });
        // Pointer drift — inner wrappers only (different elements, so no property is shared)
        const inner = gsap.utils.toArray<HTMLElement>("[data-pointer]", el);
        const movers = inner.map((n) => ({
          x: gsap.quickTo(n, "x", { duration: 1.1, ease: "power3.out" }),
          y: gsap.quickTo(n, "y", { duration: 1.1, ease: "power3.out" }),
          k: Number(n.dataset.pointer) || 0,
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(nx * m.k);
            m.y(ny * m.k);
          });
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-45 [mask-image:radial-gradient(ellipse_95%_78%_at_88%_20%,#000_16%,rgba(0,0,0,0.45)_52%,transparent_86%)] lg:opacity-100 lg:[mask-image:none]"
    >
      {/* Layer 1 — warp: the fine threads the loom is strung with */}
      <div data-layer="0.05" className="absolute inset-y-0 right-0 w-full will-change-transform lg:w-[64%]">
        <div data-pointer="10" className="h-full w-full">
          <svg className="h-full w-full [mask-image:linear-gradient(to_right,transparent,#000_30%)]" preserveAspectRatio="none" viewBox="0 0 400 400">
            {Array.from({ length: 36 }, (_, i) => (
              <line
                key={i}
                x1={10 + i * 11}
                x2={10 + i * 11}
                y1="0"
                y2="400"
                stroke={i % 7 === 0 ? "#A85D3A" : "#111111"}
                strokeOpacity={i % 7 === 0 ? 0.36 : 0.08}
                strokeWidth="0.6"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Layer 2 — the woven sculpture */}
      <div
        data-layer="0.1"
        className="absolute inset-y-0 right-[-12%] w-[124%] will-change-transform sm:right-[-6%] sm:w-[104%] lg:right-[-6%] lg:w-[54%]"
      >
        <div data-pointer="18" className="h-full w-full">
          <svg
            data-sculpture
            className="h-full w-full [mask-image:linear-gradient(to_bottom,transparent,#000_16%)] lg:[mask-image:linear-gradient(to_right,transparent,#000_28%)]"
            viewBox="0 0 720 760"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <defs>
              {/* Lengthwise satin falloff — vertical ribbons */}
              <linearGradient id="v-ceramic-black" gradientUnits="userSpaceOnUse" x1="0" y1="-140" x2="0" y2="920">
                <stop offset="0" stopColor="#292B28" />
                <stop offset="0.38" stopColor="#111111" />
                <stop offset="0.62" stopColor="#1C1D1B" />
                <stop offset="1" stopColor="#111111" />
              </linearGradient>
              <linearGradient id="v-ivory" gradientUnits="userSpaceOnUse" x1="0" y1="-140" x2="0" y2="920">
                <stop offset="0" stopColor="#FFFFFF" />
                <stop offset="0.5" stopColor="#F5F3EF" />
                <stop offset="1" stopColor="#FAF9F6" />
              </linearGradient>
              <linearGradient id="v-copper" gradientUnits="userSpaceOnUse" x1="0" y1="-140" x2="0" y2="920">
                <stop offset="0" stopColor="#85462B" />
                <stop offset="0.36" stopColor="#C48A67" />
                <stop offset="0.65" stopColor="#A85D3A" />
                <stop offset="1" stopColor="#85462B" />
              </linearGradient>
              <linearGradient id="s-v" gradientUnits="userSpaceOnUse" x1="0" y1="-140" x2="0" y2="920">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.35" stopColor="#fff" stopOpacity="0.38" />
                <stop offset="0.7" stopColor="#fff" stopOpacity="0.06" />
                <stop offset="1" stopColor="#fff" stopOpacity="0.28" />
              </linearGradient>
              {/* Horizontal ribbons */}
              <linearGradient id="h-ceramic-black" gradientUnits="userSpaceOnUse" x1="-140" y1="0" x2="920" y2="0">
                <stop offset="0" stopColor="#111111" />
                <stop offset="0.4" stopColor="#292B28" />
                <stop offset="0.7" stopColor="#111111" />
                <stop offset="1" stopColor="#1C1D1B" />
              </linearGradient>
              <linearGradient id="h-ivory" gradientUnits="userSpaceOnUse" x1="-140" y1="0" x2="920" y2="0">
                <stop offset="0" stopColor="#F5F3EF" />
                <stop offset="0.5" stopColor="#FFFFFF" />
                <stop offset="1" stopColor="#E3E1DB" />
              </linearGradient>
              <linearGradient id="h-champagne" gradientUnits="userSpaceOnUse" x1="-140" y1="0" x2="920" y2="0">
                <stop offset="0" stopColor="#E3E1DB" />
                <stop offset="0.48" stopColor="#D9C5AA" />
                <stop offset="1" stopColor="#C9C7C0" />
              </linearGradient>
              <linearGradient id="s-h" gradientUnits="userSpaceOnUse" x1="-140" y1="0" x2="920" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
                <stop offset="0.4" stopColor="#fff" stopOpacity="0.08" />
                <stop offset="0.7" stopColor="#fff" stopOpacity="0.42" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="7" />
              </filter>
              <clipPath id="cells-even">
                {cells.filter((c) => c.even).map((c) => (
                  <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="132" height="132" />
                ))}
              </clipPath>
              <clipPath id="cells-odd">
                {cells.filter((c) => !c.even).map((c) => (
                  <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="132" height="132" />
                ))}
              </clipPath>
              {VERTICALS.map((v, i) => (
                <Ribbon key={`v${i}`} id={`rib-v${i}`} d={vPath(v.x)} tone={v.tone} dir="v" />
              ))}
              {HORIZONTALS.map((h, j) => (
                <Ribbon key={`h${j}`} id={`rib-h${j}`} d={hPath(h.y)} tone={h.tone} dir="h" />
              ))}
            </defs>

            <g transform="rotate(-24 360 380)">
              {/* pass 1 — warp (vertical) ribbons */}
              {VERTICALS.map((_, i) => (
                <use key={i} href={`#rib-v${i}`} />
              ))}
              {/* pass 2 — weft ribbons, with their shadow where they cross over */}
              <g clipPath="url(#cells-odd)" filter="url(#soft)" opacity="0.5" transform="translate(7 9)">
                {HORIZONTALS.map((h, j) => (
                  <path key={j} d={hPath(h.y)} stroke="#0C0C0C" strokeWidth={W + 6} />
                ))}
              </g>
              {HORIZONTALS.map((_, j) => (
                <use key={j} href={`#rib-h${j}`} />
              ))}
              {/* pass 3 — warp re-crosses over at alternate cells (the weave) */}
              <g clipPath="url(#cells-even)">
                <g filter="url(#soft)" opacity="0.5" transform="translate(7 9)">
                  {VERTICALS.map((v, i) => (
                    <path key={i} d={vPath(v.x)} stroke="#0C0C0C" strokeWidth={W + 6} />
                  ))}
                </g>
                {VERTICALS.map((_, i) => (
                  <use key={i} href={`#rib-v${i}`} />
                ))}
              </g>
            </g>
          </svg>
        </div>
      </div>

      {/* Layer 3 — annotations: precise, meaningful, desktop only */}
      <div data-layer="0.18" className="absolute inset-0 hidden will-change-transform lg:block">
        <div data-pointer="30" className="relative h-full w-full">
          <Callout className="right-[8%] top-[22%]" n="01" label="Technology" note="Engineered systems" />
          <Callout className="right-[30%] top-[56%]" n="02" label="Intelligence" note="Automation that earns its place" accent />
          <Callout className="right-[10%] top-[78%]" n="03" label="Design" note="Experiences people trust" />
        </div>
      </div>
    </div>
  );
}

function Callout({ className, n, label, note, accent }: { className: string; n: string; label: string; note: string; accent?: boolean }) {
  return (
    <div className={`absolute flex items-center gap-3 ${className}`}>
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-[0.75rem] ${
          accent ? "border-copper bg-copper text-white" : "border-line-strong bg-white text-fg"
        }`}
      >
        {n}
      </span>
      <span className="rounded-xs border border-line bg-white/95 px-3 py-2 shadow-raise">
        <span className="block font-display text-[0.9375rem] font-semibold leading-none tracking-[-0.02em] text-fg">{label}</span>
        <span className="mt-1.5 block text-[0.8125rem] leading-none text-muted">{note}</span>
      </span>
    </div>
  );
}
