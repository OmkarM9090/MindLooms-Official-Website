"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Check, Cpu, FileCheck2, MapPin, ShieldCheck, Sun, Sunset, Moon, Wrench } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { mq } from "@/config/tokens";
import { cn } from "@/lib/cn";

type LightingPreset = "auto" | "day" | "golden" | "night";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function mixRgb(c1: [number, number, number], c2: [number, number, number], t: number, alpha = 1) {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return alpha < 1 ? `rgba(${r},${g},${b},${alpha.toFixed(3)})` : `rgb(${r},${g},${b})`;
}

/** Smooth 3-stop palette interpolation (0 = daylight, 0.5 = golden hour, 1 = night). */
function mix3Rgb(
  day: [number, number, number],
  golden: [number, number, number],
  night: [number, number, number],
  t: number,
  alpha = 1,
) {
  if (t <= 0.5) return mixRgb(day, golden, t * 2, alpha);
  return mixRgb(golden, night, (t - 0.5) * 2, alpha);
}

/** Hook that stays true only while this panel is active inside Showcase, onscreen, and motion is allowed. */
function useActiveStage(ref: React.RefObject<HTMLDivElement | null>) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const motion = matchMedia(mq.reduce);
    const panel = el.closest("li");
    let inView = false;

    const sync = () => {
      const isCurrent = !panel || panel.hasAttribute("data-current");
      setActive(!motion.matches && !document.hidden && inView && isCurrent);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.08 },
    );
    io.observe(el);

    const mo = panel
      ? new MutationObserver(sync)
      : null;
    if (panel && mo) mo.observe(panel, { attributes: true, attributeFilter: ["data-current"] });

    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      io.disconnect();
      mo?.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [ref]);

  return active;
}

/* ==========================================================================
   STAGE 01 — Mindlooms Property: 3D Cascading Telemetry & Fiber Dispatch
   ========================================================================== */

function PropertyStage() {
  return (
    <div className="relative flex flex-col justify-center px-4 py-5 sm:px-6 sm:py-6">
      {/* Subtle architectural weave lattice echoing the Hero surface above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 80% 75% at 50% 50%, black 35%, transparent 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col">
        {/* Card 1 — Resident Signal */}
        <div
          data-part=""
          className="relative rounded-2xl border border-white/12 bg-[#232521]/92 p-3.5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.12)] sm:p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="relative flex size-2.5 items-center justify-center">
                <span data-pulse="" className="absolute inset-0 rounded-full bg-copper-soft opacity-75" />
                <span className="relative size-2 rounded-full bg-copper-soft" />
              </span>
              <span className="text-[0.9375rem] font-semibold tracking-tight text-[#fafaf8]">
                Leak reported · Kitchen riser
              </span>
            </div>
            <span className="rounded-full border border-white/10 bg-black/35 px-2.5 py-0.5 font-mono text-[11px] text-[#c5c7c1]">
              Unit B-402
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#a6a8a2]">
            <span className="rounded-md border border-copper-soft/25 bg-copper/12 px-2 py-0.5 text-champagne">
              Pressure -1.4 bar
            </span>
            <span className="rounded-md border border-white/8 bg-white/[0.04] px-2 py-0.5">
              IMG_402.jpg
            </span>
            <span className="ml-auto text-[11px] text-[#9b9d97]">09:14:08</span>
          </div>
        </div>

        {/* Illuminated Copper Conduit 1 -> 2 */}
        <div className="relative ml-7 h-6 w-6" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-full overflow-visible">
            <path d="M12 0v24" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <path
              data-trace=""
              pathLength="1"
              d="M12 0v24"
              stroke="var(--color-copper-soft)"
              strokeWidth="2"
            />
            <path
              data-packet=""
              pathLength="1"
              strokeDasharray="0.28 0.72"
              d="M12 0v24"
              stroke="var(--color-champagne)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Card 2 — Automated Dispatch */}
        <div
          data-part=""
          className="relative rounded-2xl border border-copper-soft/35 bg-gradient-to-br from-[#2a2b26]/96 to-[#1f201d]/96 p-3.5 shadow-[0_18px_36px_-14px_rgba(133,70,43,0.34),inset_0_1px_0_rgba(255,255,255,0.16)] sm:ml-4 sm:p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-full border border-copper-soft/45 bg-copper/20 text-champagne">
                <Wrench size={14} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.9375rem] font-semibold tracking-tight text-[#fafaf8]">
                  Assigned · Plumbing desk
                </p>
                <p className="font-mono text-[11px] text-[#b4b6af]">R. Kulkarni · ETA 8 min</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-copper-soft/40 bg-copper/18 px-2.5 py-1 font-mono text-[11px] text-champagne">
              <span className="size-1.5 rounded-full bg-copper-soft" />
              Active
            </span>
          </div>
        </div>

        {/* Illuminated Copper Conduit 2 -> 3 */}
        <div className="relative ml-11 h-6 w-6" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-full overflow-visible">
            <path d="M12 0v24" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <path
              data-trace=""
              pathLength="1"
              d="M12 0v24"
              stroke="var(--color-copper-soft)"
              strokeWidth="2"
            />
            <path
              data-packet=""
              pathLength="1"
              strokeDasharray="0.28 0.72"
              d="M12 0v24"
              stroke="var(--color-sage)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Card 3 — Verified Resolution & Ledger Sync */}
        <div
          data-part=""
          className="relative rounded-2xl border border-sage/30 bg-gradient-to-br from-[#202723]/96 to-[#171b18]/96 p-3.5 shadow-[0_20px_42px_-16px_rgba(82,107,96,0.45),inset_0_1px_0_rgba(220,229,220,0.2)] sm:ml-8 sm:p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-full border border-sage/45 bg-mineral/35 text-sage">
                <Check size={14} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[0.9375rem] font-semibold tracking-tight text-[#fafaf8]">
                  Resolved · Resident verified
                </p>
                <p className="font-mono text-[11px] text-[#a9b3ac]">Ledger updated · #INV-2041</p>
              </div>
            </div>
            <span className="rounded-full border border-sage/35 bg-mineral/30 px-2.5 py-1 font-mono text-[11px] text-sage">
              Done
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   STAGE 02 — Immersive 3D Websites: Volumetric Solar Canvas & Hotspots
   ========================================================================== */

function ArchitectureStage({
  active,
  pointerX,
}: {
  active: boolean;
  pointerX: React.MutableRefObject<number | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [preset, setPreset] = useState<LightingPreset>("auto");
  const [phaseLabel, setPhaseLabel] = useState("Golden Hour");
  const phaseRef = useRef(0.42);
  const presetRef = useRef<LightingPreset>("auto");

  useEffect(() => {
    presetRef.current = preset;
  }, [preset]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let time = 0;
    let last = 0;
    let lastMode = "";

    const renderFrame = (solarT: number, shimmerT: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Atmospheric Sky Gradient (Daylight -> Golden Hour -> Dusk)
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(
        0,
        mix3Rgb([220, 229, 224], [38, 32, 30], [12, 14, 15], solarT),
      );
      sky.addColorStop(
        0.58,
        mix3Rgb([243, 240, 233], [156, 98, 66], [24, 26, 25], solarT),
      );
      sky.addColorStop(
        1,
        mix3Rgb([226, 222, 214], [46, 39, 34], [14, 15, 14], solarT),
      );
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Solar halo bloom behind tower
      const sunX = lerp(w * 0.24, w * 0.82, solarT);
      const sunY = lerp(h * 0.16, h * 0.44, Math.sin(solarT * Math.PI * 0.85));
      const halo = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, w * 0.56);
      const sunAlpha = lerp(0.55, 0.16, Math.max(0, (solarT - 0.55) / 0.45));
      halo.addColorStop(0, mix3Rgb([255, 250, 240], [236, 174, 122], [196, 138, 103], solarT, sunAlpha));
      halo.addColorStop(0.45, mix3Rgb([255, 245, 230], [196, 120, 78], [82, 107, 96], solarT, sunAlpha * 0.35));
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Coordinate system centered on podium
      const cx = w * 0.52;
      const baseY = h * 0.78;
      const scale = Math.min(w / 440, h / 320);

      const iso = (x: number, y: number, z: number): [number, number] => [
        cx + (x - z) * 0.866 * scale,
        baseY + (x + z) * 0.42 * scale - y * scale,
      ];

      // Ground architectural datum grid
      ctx.strokeStyle = mix3Rgb([17, 17, 17], [255, 240, 224], [255, 255, 255], solarT, 0.08);
      ctx.lineWidth = 1;
      for (let g = -160; g <= 160; g += 40) {
        const [x1, y1] = iso(g, -6, -150);
        const [x2, y2] = iso(g, -6, 150);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        const [x3, y3] = iso(-150, -6, g);
        const [x4, y4] = iso(150, -6, g);
        ctx.beginPath();
        ctx.moveTo(x3, y3);
        ctx.lineTo(x4, y4);
        ctx.stroke();
      }

      // Draw helper for isometric box
      const drawPrism = (
        x0: number,
        z0: number,
        dx: number,
        dz: number,
        y0: number,
        dy: number,
        topColor: string,
        leftColor: string,
        rightColor: string,
        rimStroke?: string,
      ) => {
        const t0 = iso(x0, y0 + dy, z0);
        const t1 = iso(x0 + dx, y0 + dy, z0);
        const t2 = iso(x0 + dx, y0 + dy, z0 + dz);
        const t3 = iso(x0, y0 + dy, z0 + dz);

        const b1 = iso(x0 + dx, y0, z0);
        const b2 = iso(x0 + dx, y0, z0 + dz);
        const b3 = iso(x0, y0, z0 + dz);

        // Left-front face (x = x0 + dx? Actually +z is bottom-left, +x is bottom-right)
        ctx.beginPath();
        ctx.moveTo(...t3);
        ctx.lineTo(...t2);
        ctx.lineTo(...b2);
        ctx.lineTo(...b3);
        ctx.closePath();
        ctx.fillStyle = leftColor;
        ctx.fill();

        // Right-front face
        ctx.beginPath();
        ctx.moveTo(...t2);
        ctx.lineTo(...t1);
        ctx.lineTo(...b1);
        ctx.lineTo(...b2);
        ctx.closePath();
        ctx.fillStyle = rightColor;
        ctx.fill();

        // Top face
        ctx.beginPath();
        ctx.moveTo(...t0);
        ctx.lineTo(...t1);
        ctx.lineTo(...t2);
        ctx.lineTo(...t3);
        ctx.closePath();
        ctx.fillStyle = topColor;
        ctx.fill();

        if (rimStroke) {
          ctx.strokeStyle = rimStroke;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(...t3);
          ctx.lineTo(...t2);
          ctx.lineTo(...t1);
          ctx.stroke();
        }
      };

      // Landscape Podium Base
      drawPrism(
        -118,
        -108,
        236,
        216,
        -12,
        12,
        mix3Rgb([238, 234, 226], [116, 94, 80], [38, 41, 39], solarT),
        mix3Rgb([196, 191, 182], [86, 68, 56], [26, 28, 27], solarT),
        mix3Rgb([165, 160, 151], [62, 49, 41], [18, 20, 19], solarT),
        mix3Rgb([255, 255, 255], [217, 197, 170], [196, 138, 103], solarT, 0.35),
      );

      // Infinity Reflection Pool on left podium deck
      const p0 = iso(-96, 0.5, 18);
      const p1 = iso(-24, 0.5, 18);
      const p2 = iso(-24, 0.5, 92);
      const p3 = iso(-96, 0.5, 92);
      const poolGrad = ctx.createLinearGradient(p0[0], p0[1], p2[0], p2[1]);
      poolGrad.addColorStop(0, mix3Rgb([124, 158, 148], [186, 128, 92], [35, 52, 49], solarT));
      poolGrad.addColorStop(1, mix3Rgb([72, 102, 93], [88, 66, 56], [19, 28, 27], solarT));
      ctx.beginPath();
      ctx.moveTo(...p0);
      ctx.lineTo(...p1);
      ctx.lineTo(...p2);
      ctx.lineTo(...p3);
      ctx.closePath();
      ctx.fillStyle = poolGrad;
      ctx.fill();

      // Animated water specular ripples
      ctx.strokeStyle = mix3Rgb([255, 255, 255], [255, 224, 190], [217, 197, 170], solarT, 0.32);
      ctx.lineWidth = 1;
      for (let r = 0; r < 4; r++) {
        const waveShift = Math.sin(shimmerT * 1.8 + r * 1.3) * 4;
        const [rx1, ry1] = iso(-86 + r * 14, 1, 32 + r * 12 + waveShift);
        const [rx2, ry2] = iso(-44 + r * 6, 1, 32 + r * 12 + waveShift);
        ctx.beginPath();
        ctx.moveTo(rx1, ry1);
        ctx.lineTo(rx2, ry2);
        ctx.stroke();
      }

      // Dynamic Cast Shadow from the Main Tower across podium
      const shadowShiftX = lerp(-42, 68, solarT);
      const shadowShiftZ = lerp(26, -34, solarT);
      const s0 = iso(-30, 0.8, -54);
      const s1 = iso(58, 0.8, -54);
      const s2 = iso(58 + shadowShiftX, 0.8, 36 + shadowShiftZ);
      const s3 = iso(-30 + shadowShiftX, 0.8, 36 + shadowShiftZ);
      ctx.beginPath();
      ctx.moveTo(...s0);
      ctx.lineTo(...s1);
      ctx.lineTo(...s2);
      ctx.lineTo(...s3);
      ctx.closePath();
      ctx.fillStyle = mix3Rgb([17, 17, 17], [20, 14, 12], [6, 7, 7], solarT, lerp(0.22, 0.42, solarT));
      ctx.fill();

      // Main 7-Storey Architectural Tower + Crown Penthouse
      const floors = 7;
      const floorH = 21;
      const nightGlow = Math.max(0, (solarT - 0.32) / 0.68);

      for (let f = 0; f < floors; f++) {
        const y = f * floorH;
        const tx0 = -28;
        const tz0 = -52;
        const tdx = 84;
        const tdz = 84;

        // Concrete & limestone structural slab + dark recessed curtain glass
        drawPrism(
          tx0,
          tz0,
          tdx,
          tdz,
          y,
          floorH - 3,
          mix3Rgb([228, 224, 216], [134, 106, 89], [48, 51, 49], solarT),
          mix3Rgb([54, 60, 58], [64, 52, 46], [24, 26, 25], solarT),
          mix3Rgb([34, 38, 36], [42, 34, 30], [16, 17, 17], solarT),
        );

        // Floor slab edge line with warm copper reflection
        drawPrism(
          tx0 - 2,
          tz0 - 2,
          tdx + 4,
          tdz + 4,
          y + floorH - 3,
          3.5,
          mix3Rgb([246, 243, 237], [208, 152, 114], [74, 66, 60], solarT),
          mix3Rgb([214, 208, 198], [166, 108, 76], [58, 49, 43], solarT),
          mix3Rgb([178, 172, 162], [118, 76, 54], [38, 33, 29], solarT),
          mix3Rgb([255, 255, 255], [238, 192, 154], [196, 138, 103], solarT, 0.45),
        );

        // Illuminated Apartment Glass Bays (4 bays on left face, 4 on right face)
        for (let b = 0; b < 4; b++) {
          const seedL = ((f * 7 + b * 3) % 5) / 5;
          const isLitL = seedL > 0.35;
          const winX = tx0 + 8 + b * 18;
          const [w0x, w0y] = iso(winX, y + floorH - 5, tz0 + tdz + 0.4);
          const [w1x, w1y] = iso(winX + 13, y + floorH - 5, tz0 + tdz + 0.4);
          const [w2x, w2y] = iso(winX + 13, y + 3, tz0 + tdz + 0.4);
          const [w3x, w3y] = iso(winX, y + 3, tz0 + tdz + 0.4);

          ctx.beginPath();
          ctx.moveTo(w0x, w0y);
          ctx.lineTo(w1x, w1y);
          ctx.lineTo(w2x, w2y);
          ctx.lineTo(w3x, w3y);
          ctx.closePath();

          if (isLitL && nightGlow > 0.05) {
            ctx.fillStyle = `rgba(232,188,140,${(0.25 + 0.68 * nightGlow).toFixed(2)})`;
          } else {
            ctx.fillStyle = mix3Rgb([138, 164, 160], [164, 118, 92], [32, 36, 35], solarT, 0.72);
          }
          ctx.fill();

          const seedR = ((f * 5 + b * 11) % 6) / 6;
          const isLitR = seedR > 0.4;
          const winZ = tz0 + 8 + b * 18;
          const [r0x, r0y] = iso(tx0 + tdx + 0.4, y + floorH - 5, winZ);
          const [r1x, r1y] = iso(tx0 + tdx + 0.4, y + floorH - 5, winZ + 13);
          const [r2x, r2y] = iso(tx0 + tdx + 0.4, y + 3, winZ + 13);
          const [r3x, r3y] = iso(tx0 + tdx + 0.4, y + 3, winZ);

          ctx.beginPath();
          ctx.moveTo(r0x, r0y);
          ctx.lineTo(r1x, r1y);
          ctx.lineTo(r2x, r2y);
          ctx.lineTo(r3x, r3y);
          ctx.closePath();

          if (isLitR && nightGlow > 0.05) {
            ctx.fillStyle = `rgba(217,172,126,${(0.2 + 0.58 * nightGlow).toFixed(2)})`;
          } else {
            ctx.fillStyle = mix3Rgb([98, 122, 118], [116, 84, 66], [22, 24, 24], solarT, 0.7);
          }
          ctx.fill();
        }
      }

      // Sky Terrace & Penthouse Crown
      const topY = floors * floorH;
      drawPrism(
        -12,
        -36,
        52,
        52,
        topY,
        16,
        mix3Rgb([245, 242, 236], [198, 146, 110], [62, 58, 54], solarT),
        mix3Rgb([72, 84, 79], [96, 74, 62], [32, 34, 33], solarT),
        mix3Rgb([46, 54, 51], [68, 52, 44], [22, 23, 23], solarT),
        mix3Rgb([255, 255, 255], [255, 224, 190], [217, 197, 170], solarT, 0.65),
      );

      ctx.restore();
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      time += dt;

      let targetSolar = 0.5 + 0.48 * Math.sin(time * 0.55);
      if (presetRef.current === "day") targetSolar = 0.06;
      else if (presetRef.current === "golden") targetSolar = 0.48;
      else if (presetRef.current === "night") targetSolar = 0.96;
      else if (pointerX.current !== null) targetSolar = pointerX.current;

      phaseRef.current += (targetSolar - phaseRef.current) * Math.min(1, dt * 6);
      renderFrame(phaseRef.current, time);

      const mode = phaseRef.current < 0.3 ? "Daylight" : phaseRef.current < 0.7 ? "Golden Hour" : "Evening";
      if (mode !== lastMode) {
        lastMode = mode;
        setPhaseLabel(mode);
      }

      if (active) raf = requestAnimationFrame(tick);
    };

    // Draw once immediately even before motion kicks in so SSR/reduced-motion looks sharp
    renderFrame(phaseRef.current, time);
    if (active) raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(() => renderFrame(phaseRef.current, time));
    ro.observe(canvas);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [active, pointerX]);

  return (
    <div className="relative h-[300px] w-full overflow-hidden sm:h-[332px] lg:h-[350px]">
      <canvas ref={canvasRef} className="block size-full" aria-hidden="true" />

      {/* Floating Glass Spatial Callouts */}
      <div
        data-part=""
        className="pointer-events-none absolute right-4 top-8 flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[11px] font-mono text-[#fafaf8] shadow-lg backdrop-blur-md sm:right-8 sm:top-10"
      >
        <span className="relative flex size-2 items-center justify-center">
          <span data-pulse="" className="absolute inset-0 rounded-full bg-champagne opacity-80" />
          <span className="relative size-1.5 rounded-full bg-champagne" />
        </span>
        Sky Terrace · L24
      </div>

      <div
        data-part=""
        className="pointer-events-none absolute bottom-16 left-4 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[11px] font-mono text-[#fafaf8] shadow-lg backdrop-blur-md sm:left-8"
      >
        <MapPin size={12} className="text-copper-soft" aria-hidden="true" />
        Reflection Pool · L01
      </div>

      {/* Live Lighting Mode Dock */}
      <div
        className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1.5 backdrop-blur-md sm:inset-x-4"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-mono text-[11px] text-champagne">{phaseLabel}</span>
        <div className="flex items-center gap-1" role="group" aria-label="Lighting preview">
          {([
            { id: "day", label: "Day", Icon: Sun },
            { id: "golden", label: "Golden", Icon: Sunset },
            { id: "night", label: "Night", Icon: Moon },
          ] as const).map(({ id, label, Icon }) => {
            const pressed = preset === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={pressed}
                onClick={() => setPreset((cur) => (cur === id ? "auto" : id))}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10.5px] transition-colors cursor-pointer",
                  pressed
                    ? "bg-champagne text-ink font-medium"
                    : "text-[#d4d6cf] hover:bg-white/10 hover:text-white",
                )}
              >
                <Icon size={11} aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   STAGE 03 — Workflow Automation: Real-Time Optical Fiber Bus & Nodes
   ========================================================================== */

type Segment = { x1: number; y1: number; x2: number; y2: number; cx1: number; cy1: number; cx2: number; cy2: number };

function AutomationStage({ active }: { active: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const intakeRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const assignRef = useRef<HTMLDivElement>(null);
  const auditRef = useRef<HTMLDivElement>(null);
  const segmentsRef = useRef<{ main: Segment; top: Segment; bottom: Segment } | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const measure = () => {
      const wr = wrap.getBoundingClientRect();
      if (!wr.width || !wr.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(wr.width * dpr);
      canvas.height = Math.round(wr.height * dpr);

      const box = (el: HTMLDivElement | null) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          cx: r.left - wr.left + r.width / 2,
          cy: r.top - wr.top + r.height / 2,
        };
      };

      const a = box(intakeRef.current);
      const b = box(coreRef.current);
      const c = box(assignRef.current);
      const d = box(auditRef.current);
      if (!a || !b || !c || !d) return;

      const makeSeg = (p1: { cx: number; cy: number }, p2: { cx: number; cy: number }): Segment => {
        const mx = (p1.cx + p2.cx) / 2;
        const horizontal = Math.abs(p2.cx - p1.cx) >= Math.abs(p2.cy - p1.cy);
        return horizontal
          ? { x1: p1.cx, y1: p1.cy, x2: p2.cx, y2: p2.cy, cx1: mx, cy1: p1.cy, cx2: mx, cy2: p2.cy }
          : { x1: p1.cx, y1: p1.cy, x2: p2.cx, y2: p2.cy, cx1: p1.cx, cy1: (p1.cy + p2.cy) / 2, cx2: p2.cx, cy2: (p1.cy + p2.cy) / 2 };
      };

      segmentsRef.current = {
        main: makeSeg(a, b),
        top: makeSeg(b, c),
        bottom: makeSeg(b, d),
      };
    };

    const cubicPoint = (s: Segment, t: number): [number, number] => {
      const u = 1 - t;
      return [
        u * u * u * s.x1 + 3 * u * u * t * s.cx1 + 3 * u * t * t * s.cx2 + t * t * t * s.x2,
        u * u * u * s.y1 + 3 * u * u * t * s.cy1 + 3 * u * t * t * s.cy2 + t * t * t * s.y2,
      ];
    };

    let raf = 0;
    let time = 0;
    let last = 0;

    const draw = (t: number) => {
      const wr = wrap.getBoundingClientRect();
      const segs = segmentsRef.current;
      if (!wr.width || !segs) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, wr.width, wr.height);

      // Base architectural copper-and-slate bus rails
      for (const s of [segs.main, segs.top, segs.bottom]) {
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.bezierCurveTo(s.cx1, s.cy1, s.cx2, s.cy2, s.x2, s.y2);
        ctx.strokeStyle = "rgba(196,138,103,0.34)";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw luminous comet trails traveling along main -> branches
      const cycle = (t * 0.68) % 1;
      const drawComet = (s: Segment, progress: number, color: string) => {
        if (progress < 0 || progress > 1) return;
        for (let k = 8; k >= 0; k--) {
          const tp = Math.max(0, progress - k * 0.022);
          const [px, py] = cubicPoint(s, tp);
          const alpha = ((9 - k) / 9) * 0.9;
          const radius = lerp(1.5, 4.2, (9 - k) / 9);
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fillStyle = color.replace("ALPHA", alpha.toFixed(2));
          ctx.fill();
        }
      };

      if (cycle < 0.46) {
        drawComet(segs.main, cycle / 0.46, "rgba(217,197,170,ALPHA)");
      } else {
        const sub = (cycle - 0.46) / 0.54;
        drawComet(segs.top, sub, "rgba(220,229,220,ALPHA)");
        drawComet(segs.bottom, Math.min(1, sub * 1.06), "rgba(196,138,103,ALPHA)");
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      time += dt;
      draw(time);
      if (active) raf = requestAnimationFrame(tick);
    };

    measure();
    draw(0.3);
    if (active) raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(() => {
      measure();
      draw(time);
    });
    ro.observe(wrap);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [active]);

  return (
    <div ref={wrapRef} className="relative flex min-h-[300px] items-center justify-center px-4 py-6 sm:min-h-[332px] sm:px-6 lg:min-h-[350px]">
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 size-full" aria-hidden="true" />

      <div className="relative z-10 grid w-full grid-cols-1 items-center gap-5 sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
        {/* Inbound Node */}
        <div
          ref={intakeRef}
          data-part=""
          className="rounded-2xl border border-white/12 bg-[#232521]/92 p-3.5 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.12)]"
        >
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-copper-soft">Inbound</span>
          <p className="mt-1 text-sm font-semibold text-[#fafaf8]">New project enquiry</p>
          <p className="mt-1 font-mono text-[11px] text-[#a6a8a2]">Source · 3D Tour</p>
        </div>

        {/* Center Processor Core */}
        <div ref={coreRef} data-part="" className="mx-auto flex flex-col items-center">
          <div className="relative flex size-16 items-center justify-center rounded-full border border-copper-soft/50 bg-[#181917] shadow-[0_0_32px_rgba(168,93,58,0.28),inset_0_1px_0_rgba(255,255,255,0.18)]">
            <span data-pulse="" className="absolute inset-0 rounded-full border border-copper-soft/70" />
            <Cpu size={22} strokeWidth={1.6} className="text-champagne" aria-hidden="true" />
          </div>
          <span className="mt-2 rounded-full border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono text-[10.5px] text-champagne">
            Route · 120ms
          </span>
        </div>

        {/* Split Output Targets */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-4">
          <div
            ref={assignRef}
            data-part=""
            className="rounded-2xl border border-sage/30 bg-[#1e2420]/94 p-3.5 shadow-[0_14px_28px_-14px_rgba(82,107,96,0.45),inset_0_1px_0_rgba(220,229,220,0.16)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-sage">Assign</span>
              <ShieldCheck size={14} className="text-sage" aria-hidden="true" />
            </div>
            <p className="mt-1 text-sm font-semibold text-[#fafaf8]">Project owner</p>
            <p className="mt-1 font-mono text-[11px] text-[#aab5ae]">Active · SLA ok</p>
          </div>

          <div
            ref={auditRef}
            data-part=""
            className="rounded-2xl border border-copper-soft/30 bg-[#252320]/94 p-3.5 shadow-[0_14px_28px_-14px_rgba(133,70,43,0.34),inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-champagne">Review</span>
              <FileCheck2 size={14} className="text-champagne" aria-hidden="true" />
            </div>
            <p className="mt-1 text-sm font-semibold text-[#fafaf8]">Decision log</p>
            <p className="mt-1 font-mono text-[11px] text-[#b4b0a8]">Entry #9F3A</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   MAIN EXPORT — Spatial Studio Enclosure Connected to the Hero Above
   ========================================================================== */

const chromeLabels = [
  { title: "PROPERTY ENGINE · TOWER B", badge: "Sample flow" },
  { title: "REALTIME 3D · SKYLINE", badge: "Solar sweep" },
  { title: "ROUTING ENGINE · WORKFLOW", badge: "Live signal" },
] as const;

export function BuildStage({ index }: { index: number }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const active = useActiveStage(stageRef);
  const pointerX = useRef<number | null>(null);

  const rxTo = useRef<gsap.QuickToFunc | null>(null);
  const ryTo = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      if (!tiltRef.current || matchMedia(mq.reduce).matches) return;
      rxTo.current = gsap.quickTo(tiltRef.current, "rotateX", { duration: 0.45, ease: "power3.out" });
      ryTo.current = gsap.quickTo(tiltRef.current, "rotateY", { duration: 0.45, ease: "power3.out" });
    },
    { scope: stageRef },
  );

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    pointerX.current = nx;
    stageRef.current.style.setProperty("--lx", `${(nx * 100).toFixed(1)}%`);
    stageRef.current.style.setProperty("--ly", `${(ny * 100).toFixed(1)}%`);
    rxTo.current?.((0.5 - ny) * 5);
    ryTo.current?.((nx - 0.5) * 6);
  }

  function handlePointerLeave() {
    pointerX.current = null;
    if (stageRef.current) {
      stageRef.current.style.setProperty("--lx", "62%");
      stageRef.current.style.setProperty("--ly", "28%");
    }
    rxTo.current?.(0);
    ryTo.current?.(0);
  }

  const chrome = chromeLabels[index] ?? chromeLabels[0];

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-[38rem]"
      style={{
        perspective: "1100px",
        // Default warm studio highlight coordinates
        ["--lx" as string]: "62%",
        ["--ly" as string]: "28%",
      }}
    >
      {/* Soft porcelain-grounded floor reflection linking to white hero studio surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -bottom-4 top-6 rounded-[32px] opacity-80 blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 85%, rgba(133,70,43,0.18), rgba(17,17,17,0.12) 55%, transparent 80%)",
        }}
      />

      <div
        ref={tiltRef}
        className="relative overflow-hidden rounded-[22px] border border-ink/15 bg-gradient-to-br from-[#1e1f1c] via-[#131412] to-[#0b0c0b] shadow-[0_28px_60px_-24px_rgba(17,17,17,0.34),0_8px_22px_-10px_rgba(133,70,43,0.16),inset_0_1px_0_rgba(255,255,255,0.18)] sm:rounded-[26px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Interactive Specular Studio Key-Light Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(360px circle at var(--lx) var(--ly), rgba(196,138,103,0.18), rgba(217,197,170,0.06) 38%, transparent 72%)",
          }}
        />

        {/* Machined Obsidian Chrome Header */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.08] bg-black/25 px-4 py-2.5 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-copper-soft shadow-[0_0_0_3px_rgba(196,138,103,0.22)]" />
            <span className="font-mono text-[10.5px] tracking-wide text-[#d4d5cf] sm:text-[11px]">
              {chrome.title}
            </span>
          </div>
          <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-champagne">
            {chrome.badge}
          </span>
        </div>

        {/* Interactive Track Stage */}
        {index === 0 && <PropertyStage />}
        {index === 1 && <ArchitectureStage active={active} pointerX={pointerX} />}
        {index === 2 && <AutomationStage active={active} />}
      </div>
    </div>
  );
}
