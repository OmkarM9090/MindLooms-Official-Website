# Animation Guide

## 1. Signature Reveal — BEYOND INFINITY (`src/features/brand-reveal/Intro.tsx`)

- **Trigger**: Runs once per browser-tab session when `<head>` `bootScript` (`src/app/layout.tsx`) sets `html[data-intro="play"]`. Skipped automatically for `prefers-reduced-motion: reduce`, `saveData`, `2g` connections, low-memory/low-core devices, and repeat visits (`sessionStorage` key `ml-intro`).
- **Sequence (~1.48s)**:
  1. **Stage 1 (0–450ms)**: Warm porcelain `#FAF9F6` surface with a brushed-copper glint sweep + `#reveal-symbol-leading`, `#reveal-symbol-arch`, and `#reveal-symbol-terminal` folding into the Mindlooms symbol.
  2. **Stage 2 (480–900ms)**: `#reveal-wordmark-main` and `#reveal-wordmark-infinity` reveal with a `#A85D3A` copper stroke pulse tracing the connected double-o.
  3. **Stage 3–5 (880–1480ms)**: SVG `<mask>` circular aperture (`[data-aperture-hole]`) expands from `r=0` to `r=1200`, dispatching `ml:intro-done` so **Kinetic Surface** (`uEmerge`) and **Optical Refraction Reveal** settle seamlessly in one continuous shot.
- **Failsafes**: 2100ms JS watchdog (`intro.hardTimeoutMs`), 2.3s CSS animation failsafe (`intro-failsafe` in `globals.css`), `Escape` key / pointer click skip.

## 2. Kinetic Surface, Optical Refraction & Infinite Chrome Footer

- **Kinetic Surface (`src/features/kinetic-surface/`)**: Single-draw-call `InstancedMesh` of beveled hexagonal micro-panels (`KineticCanvas.tsx`, `kinetic-shader.ts`) driven by time-based waves, damped pointer/touch influence, and radial copper specular ripples (`touch-action: pan-y`), pausing offscreen and on tab hide, with `KineticPoster.tsx` SVG fallback.
- **Optical Refraction Reveal (`src/components/motion/PageMotion.tsx`)**: GSAP `SplitText` lines enter from subtle optical blur (`8px` desktop / `4px` mobile), vertical refraction (`scaleY: 1.08`), and skew, resolving cleanly to `blur(0px)` with `clearProps: "filter,transform"`.
- **Footer Infinite Chrome Signature (`src/features/infinite-chrome-footer/InfiniteChromeLogo.tsx`)**: Localized HTML5 `<canvas>` clipped strictly to the official `0 0 592 93` SVG paths via `Path2D(..., "evenodd")`. On click/tap, renders a `1.85s` contact bloom → liquid chrome & brushed copper transfer → figure-8 circulation inside `WORDMARK_PATHS.infinity` → full restoration to `#FFFFFF`.

`PageMotion` wires GSAP + `ScrollTrigger` + `SplitText` via `data-fx` attributes, scoped per route (`pathname`) and wrapped in `gsap.matchMedia()`:
- `data-hero` / `data-hero-lines`: Synchronized post-intro hero entrance.
- `data-fx="lines"`: Masked line-by-line heading reveals (`0.7s`).
- `data-fx="stagger"` / `data-fx="reveal"`: Sequential child or single-element entrances.
- `data-fx="rule"` / `data-fx="draw"` / `data-fx="zoom"`: Hairlines, SVG strokes, and desktop 3D card zoom.

## 3. Protected Pinned Sections (DO NOT MODIFY)

- **Society Management (`src/features/society-management/ProductWalkthrough.tsx`)**:
  - Uses CSS `position: sticky` inside `lg:h-[220vh]` (desktop only, `prefers-reduced-motion: no-preference`).
  - `ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom" })` maps scroll progress to the 4 walkthrough steps and vertical copper progress bar. Mobile uses clickable step buttons with no pinning.
- **Immersive 3D Experiences (`src/features/immersive-experiences/ImmersiveExperience.tsx`, `three/ArchScene.tsx`)**:
  - Desktop (`>= 1024px`): Uses CSS `position: sticky` inside `lg:motion-safe:h-[290vh]` with full 5-stage `ScrollTrigger` camera choreography.
  - Mobile (`< 1024px`): Renders adaptive real-time 3D (`ArchScene`) on capable WebGL devices without pinning, using a lightweight non-pinned `ScrollTrigger` (`0.24`–`0.68`) and portrait framing (`aspect-[4/5]`), or `ArchPoster` with an optional **Explore in 3D** button on low-capability devices.
  - **Act 01 Blueprint Reveal (0–14% scroll)**: `BuildingModel.tsx` cross-fades a copper wireframe envelope (`wireMatRef`) into solid PBR limestone, bronze, and glass.
  - **Cinematic Camera & Multiple Realities**: `ScrollTrigger` drives `progress.current` (0..1) and calls `invalidate()` on `frameloop="demand"`. `CameraRig` interpolates along 5 `CatmullRomCurve3` waypoints (`CAM_WAYPOINTS`, `CAM_TARGETS`) and yields to `OrbitControls` (`enableZoom={false}`) when **Explore building** is active, or smoothly focuses on selected `ARCHITECTURAL_HOTSPOTS` / `FLOOR_BANDS`.
  - **Lighting Interpolation (`ArchitecturalLighting.tsx`)**: Smoothly interpolates sun position, color temperature, sky, fog, exposure (`ACESFilmicToneMapping`), and window/bollard emissive intensity across `day`, `golden`, and `night` modes (and automatically warms toward Golden Hour in Act 04 when in Daylight mode).
  - Adaptive DPR (`[1, 1.5]` dropping to `1` if frames exceed 34ms) and WebGL context-loss fallback to `ArchPoster.tsx`.
