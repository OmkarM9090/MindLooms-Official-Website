# Animation Guide

## 1. Optical Origin

The boot script in src/app/layout.tsx checks session storage, reduced motion, device capacity and connection hints before paint. Intro.tsx uses the official LogoFull and the connected double-o as the optical centre. A GSAP timeline draws the lens, resolves the logo, moves a copper reflection inside the original path, then opens a circular SVG mask. At about 1237 ms the ml:intro-done event releases the shader and the masked SplitText lines. The overlay finishes at about 1908 ms (timeline speed 0.76). The 2100 ms watchdog and 2300 ms CSS failsafe remain independent. Escape, Tab, pointer down, mouse wheel and tab hiding bypass the overlay.

## 2. Liquid Light and section motion

- src/features/liquid-light/shader.ts draws one WebGL2 triangle. A time-varying coordinate warp defines the folds. Material derivatives approximate surface normals for reflected area lights, a refracted inner layer, grazing highlights and a clear lip. The lighting is art directed. There is no fluid solver or ray tracing.
- renderer.ts maps pointer movement and taps into canvas space. The impulse changes the local field and fades after the last event, including after cancellation. The canvas allows vertical panning. The full hero receives pointer events. Resize, context restoration, document visibility, intersection and reduced motion govern rendering. The two WebP stills are captures of the same program at time zero.
- PageMotion.tsx uses GSAP SplitText with 4 to 8 px blur, a small stretch, skew and a 65 ms line stagger. The interface opens through a rounded aperture and the architectural view opens vertically. These are entrance masks on the existing presentation frames. Neither changes scroll distances or camera paths.
- PageMotion uses GSAP quickTo for small header and hero button offsets on desktop mouse movement. Why Mindlooms aligns rows horizontally.
- Showcase.tsx enhances the product previews and process diagrams. A seven-second GSAP progress bar advances the visible panel. Button selection, keyboard focus on a stage, hovering a panel link or swiping selects manual mode. Auto restores cycling. The stage must be at least 30% visible with the document in the foreground. The full server-rendered list stays readable with reduced motion or JavaScript disabled. Refresh scroll triggers after collapsing the lists.
- TechnologyStrip.tsx moves two identical lists by exactly one list width. Only the first is exposed to assistive technology. Hover or press to hold. Reduced motion uses one wrapped list.
- MeetingPortal.tsx animates the native dialog panel from the entry bounds on desktop and from below on mobile. Reduced motion bypasses this transform. The FAQ uses Motion disclosure transitions.
- InfiniteChromeLogo.tsx keeps LogoFull visible under a canvas with the same aspect ratio. chrome.ts builds a bevel from a softened copy of the Path2D mask, shades the original alpha, and tracks the reflection through the double-o. The mouse starts a transfer on entry and the highlight follows its position until exit. Once the initial 1950 ms transfer ends, a stationary mouse costs no more frames. Tap or keyboard activation plays a single transfer. Visibility changes stop it and restore the SVG.

## 3. Protected Pinned Sections (DO NOT MODIFY)

- **Society Management (`src/features/society-management/ProductWalkthrough.tsx`)**:
  - Uses CSS `position: sticky` inside `lg:h-[220vh]` (desktop only, `prefers-reduced-motion: no-preference`).
  - `ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom" })` maps scroll progress to the 4 walkthrough steps and vertical copper progress bar. Mobile uses clickable step buttons with no pinning.
- **Immersive 3D Experiences (`src/features/immersive-experiences/ImmersiveExperience.tsx`, `three/ArchScene.tsx`)**:
  - Desktop (`>= 1024px`): Uses CSS `position: sticky` inside `lg:motion-safe:h-[290vh]` with full 5-stage `ScrollTrigger` camera choreography.
  - Mobile uses the existing portrait scene with a 195vh motion-safe track and Explore in 3D fallback.
  - **Act 01 Blueprint Reveal (0–14% scroll)**: `BuildingModel.tsx` cross-fades a copper wireframe envelope (`wireMatRef`) into solid PBR limestone, bronze, and glass.
  - **Cinematic Camera & Multiple Realities**: `ScrollTrigger` drives `progress.current` (0..1) and calls `invalidate()` on `frameloop="demand"`. `CameraRig` interpolates along 5 `CatmullRomCurve3` waypoints (`CAM_WAYPOINTS`, `CAM_TARGETS`) and yields to `OrbitControls` (`enableZoom={false}`) when **Explore building** is active, or smoothly focuses on selected `ARCHITECTURAL_HOTSPOTS` / `FLOOR_BANDS`.
  - **Lighting Interpolation (`ArchitecturalLighting.tsx`)**: Smoothly interpolates sun position, color temperature, sky, fog, exposure (`ACESFilmicToneMapping`), and window/bollard emissive intensity across `day`, `golden`, and `night` modes (and automatically warms toward Golden Hour in Act 04 when in Daylight mode).
  - Adaptive DPR (`[1, 1.5]` dropping to `1` if frames exceed 34ms) and WebGL context-loss fallback to `ArchPoster.tsx`.
