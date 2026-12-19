# Component Map

| Feature / Component | Source Path | Responsibility | Key Dependencies | Parent | Animations / Risks |
| --- | --- | --- | --- | --- | --- |
| `Intro` | `src/features/brand-reveal/Intro.tsx` | **BEYOND INFINITY** 5-act opening reveal | `gsap`, `logo-geometry.ts`, `tokens.ts` | `RootLayout` | **Protected**. 2100ms watchdog + CSS failsafe. |
| `Hero` | `src/features/hero/Hero.tsx` | Primary value prop, CTAs, status strip | `ButtonLink`, `HeroVisual`, `site.ts` | `HomePage` | `data-hero` / `data-hero-lines`; verify `1280×720` fit if editing. |
| `HeroVisual` | `src/features/hero/HeroVisual.tsx` | Woven SVG ribbon sculpture & callouts | `gsap`, `tokens.ts` | `Hero` | Scroll + pointer parallax on desktop (`lg+`). |
| `ProductWalkthrough` | `src/features/society-management/ProductWalkthrough.tsx` | **Protected** 4-step pinned SaaS walkthrough | `gsap`, `ScrollTrigger`, `ProductDashboard` | `HomePage` | **Protected**. `lg:h-[220vh]` + `lg:sticky`. Do not alter. |
| `ProductDashboard` | `src/features/society-management/ProductDashboard.tsx` | Interactive concept UI preview | `lucide-react` | `ProductWalkthrough` | **Protected**. Sample data only. |
| `ImmersiveExperience` | `src/features/immersive-experiences/ImmersiveExperience.tsx` | 5-stage 3D property showcase, Multiple Realities, Explore & Floor state | `gsap`, `ScrollTrigger`, `ArchScene`, `ExperienceControls`, `FloorSelector` | `HomePage` | `lg:motion-safe:h-[290vh]` + `lg:sticky`. |
| `ExperienceControls` | `src/features/immersive-experiences/components/ExperienceControls.tsx` | Day / Golden / Night, Explore, Reset, Pause, Skip controls | `lucide-react` | `ImmersiveExperience` | Accessible `44px` buttons; `aria-pressed` states. |
| `FloorSelector` | `src/features/immersive-experiences/components/FloorSelector.tsx` | Compact 4-band floor level explorer (concept) | `camera-presets.ts` | `ImmersiveExperience` | Highlights 3D level band and focuses camera. |
| `ArchScene` | `src/features/immersive-experiences/three/ArchScene.tsx` | R3F Canvas (`ACESFilmicToneMapping`, shadows, `OrbitControls`, `CameraRig`) | `three`, `@react-three/fiber`, `scene/*` | `ImmersiveExperience` | `frameloop="demand"`, `CatmullRomCurve3` + `OrbitControls` (`enableZoom={false}`). |
| `BuildingModel` / `Landscaping` / `ArchitecturalLighting` / `ArchitecturalMaterials` | `src/features/immersive-experiences/scene/` | Procedural PBR materials, articulated towers, balconies, podium, water, lighting interpolation | `three`, `@react-three/fiber` | `ArchScene` | Uses `InstancedMesh` and `CanvasTexture` bump maps; disposed on unmount. |
| `ArchPoster` | `src/features/immersive-experiences/three/ArchPoster.tsx` | Static SVG fallback for 3D scene | None | `ImmersiveExperience` | Shown on mobile/reduced-motion/no-WebGL. |
| `WhyMindlooms` | `src/features/why-mindlooms/WhyMindlooms.tsx` | Consolidated principles, philosophy & India-to-world line | `content.ts`, `lucide-react` | `HomePage`, `AboutPage` | `data-fx="lines"`, `data-fx="stagger"`. |
| `Process` | `src/features/working-process/Process.tsx` | Compact 3-stage process (`01`–`03`) | `content.ts`, `lucide-react` | `HomePage` | `data-fx="lines"`, `data-fx="stagger"`. |
| `ContactSection` | `src/features/contact/ContactSection.tsx` | Contact details, form wrapper & compact 4-item FAQ | `LazyContactForm`, `FaqAccordion`, `JsonLd` | `HomePage`, `ContactPage` | Preserves `#contact` & `#faq` anchors + `FAQPage` schema. |
| `ContactForm` | `src/features/contact/ContactForm.tsx` | Client-side validation & `/api/contact` submit | `react-hook-form`, `zod`, `contact-schema.ts` | `LazyContactForm` | Focuses first invalid field; anti-bot `elapsed` & honeypot. |
| `FaqAccordion` | `src/features/contact/FaqAccordion.tsx` | Accessible 4-question accordion | `motion/react` (`LazyMotion`) | `ContactSection` | Uses `aria-expanded` / `aria-controls` + height/opacity transition. |
| `Header` & `MobileNav` | `src/components/layout/Header.tsx`, `MobileNav.tsx` | Fixed navigation + native `<dialog>` mobile menu | `BrandLink`, `site.ts`, `motion/react` | `RootLayout` | Uses `bg-bg/95 backdrop-blur-md` when scrolled. |
| `Footer` | `src/components/layout/Footer.tsx` | Dark-carbon footer with white Mindlooms SVG | `BrandLink`, `site.ts` | `RootLayout` | Uses `data-theme="dark"` (`#1C1D1B`). |
| `PageMotion` | `src/components/motion/PageMotion.tsx` | Route-level GSAP + SplitText orchestrator | `gsap`, `ScrollTrigger`, `SplitText` | `RootLayout` | Cleans up `SplitText` & `matchMedia` on route change. |
| `LogoFull` / `LogoMark` | `src/components/brand/Logo.tsx` | Official Mindlooms SVG lockups | `logo-geometry.ts` | `Header`, `Footer`, `Vision`, `TechShowcase` | Derived from `public/brand/*.svg`. |
