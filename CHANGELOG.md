# Changelog

## Unreleased, 21 December 2026

- Replaced the hexagonal hero with interactive Liquid Light and responsive WebP fallbacks. Added Optical Origin with the existing watchdog and skip behavior.
- Replaced process cards with a three-stage diagram and added a responsive chrome signature, confirmed Mumbai address and optional contact icons.
- Updated Cal.com slot parsing and confirmation checks. Kept appointment requests separate from bookings and added tests for calendar failures.
- Centred Liquid Light behind the copy on all viewports, slowed Optical Origin and added magnetic actions for desktop pointers. The smaller footer logo now follows the mouse and still plays on touch.
- Added automatic product and process showcases with swipe support, a technology strip and static reduced-motion layouts.
- Made Playwright use E2E_BASE_URL for both health checks and browser navigation.

All notable changes to the Mindlooms corporate website are documented in this file.

## [2.4.0] — Signature Creative Experience & Interactive Motion Engineering
### Added
- **Kinetic Surface Hero (`src/features/kinetic-surface/`)**: Replaced the hero thread artwork with a single-draw-call `InstancedMesh` field of beveled hexagonal micro-panels (`KineticCanvas.tsx`, `kinetic-shader.ts`) and a matching static SVG fallback (`KineticPoster.tsx`), featuring collective wave motion, damped desktop cursor tilt, non-blocking mobile touch copper ripples (`touch-action: pan-y`), and offscreen/tab-hide suspension.
- **Footer Infinite Transfer + Liquid Chrome (`src/features/infinite-chrome-footer/InfiniteChromeLogo.tsx`)**: Localized metallic chrome & brushed-copper canvas clipped strictly to the official `0 0 592 93` Mindlooms SVG `Path2D` silhouette, circulating along the connected double-o infinity geometry on click/tap before restoring cleanly to `#FFFFFF`.
- **The Meeting Portal (`src/features/meeting-portal/MeetingPortal.tsx`, `src/app/api/booking/`)**: Compact discovery-call entry card opening as a centered spatial dialog on desktop and a native bottom sheet on mobile, supporting live Cal.com v2 slots (`CAL_API_KEY` + `CAL_EVENT_TYPE_ID`), external booking links (`NEXT_PUBLIC_BOOKING_URL`), or honest inquiry-backed scheduling.

### Changed
- **Optical Refraction Reveal (`src/components/motion/PageMotion.tsx`)**: Upgraded SplitText line reveals (`data-hero-lines`, `data-fx="lines"`) to resolve from controlled optical blur and vertical refraction into razor-sharp typography.
- **Intro Continuity (`src/features/brand-reveal/Intro.tsx`)**: Synchronized the aperture handoff (`0.88s`) directly into Kinetic Surface emergence and hero Optical Refraction Reveal.

## [2.3.0] — Mobile Experience, Product Positioning, Legal & SEO Finalization
### Added
- **Mobile Horizontal Hero Deck (`src/features/hero/HeroTracks.tsx`)**: Horizontal snap-deck with Mineral & Copper breathing orbs, morphing pill indicator, and continuous GSAP kinetic ticker on `< lg` while preserving the 2-column desktop strip.
- **Mobile Sticky Card-Stacking & Desktop Cascade (`src/components/motion/PageMotion.tsx`, `src/features/working-process/Process.tsx`)**: Sticky receding card stack on mobile (`data-fx="mobile-stack"`) and 3D perspective cascade + copper loom connector on desktop (`data-desktop-cascade`).
- **Legal Pages (`src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`)**: Added `/privacy-policy` (with `/privacy` redirect) and `/terms`, updated `Footer.tsx`, `sitemap.ts`, and `ContactForm.tsx` privacy notice.

### Changed
- **Adaptive Mobile 3D (`src/features/immersive-experiences/ImmersiveExperience.tsx`, `three/ArchScene.tsx`)**: Enabled real-time WebGL on capable mobile devices with portrait `fov = 52`, full `01/05` → `05/05` sticky scroll completion, and `ArchPoster` + opt-in **Explore in 3D** fallback on low-capability devices.
- **Society Management Mobile & Laptop Fit (`ProductDashboard.tsx`, `ProductWalkthrough.tsx`)**: Fixed mobile header truncation and step card clipping; tightened `lg:` laptop vertical fit (`1366×768`).
- **Mindlooms Property Positioning**: Removed outdated `"In development"` / `"Not live"` / `"Planned"` disclaimers across `/`, `/products`, `/products/society-management`, `/about`, `HeroTracks`, `ProductWalkthrough`, `ProductDashboard`, and `content.ts`, positioning Mindlooms Property as available for demonstrations and guided onboarding while retaining `"Interactive product preview using sample data."`.
- **Canonical URL & SEO (`src/config/site.ts`, `src/app/page.tsx`)**: Fixed production URL fallback to `https://mindlooms.vercel.app` (preventing `localhost:3000` / `example.com` in `robots.txt`, `sitemap.xml`, and canonical links).

## [2.2.1] — Pre-Deployment Security, Performance & QA Audit
### Added
- Cross-origin / Fetch-Metadata protection (`isTrustedOrigin`) in `src/app/api/contact/route.ts` (`403` on untrusted `cross-site` POSTs).
- `docs/PERFORMANCE_REPORT.md`, `docs/SECURITY_AUDIT.md`, and `docs/PRE_DEPLOYMENT_CHECKLIST.md`.

### Verified
- 18-viewport responsive matrix (`320×568`–`2560×1440` + `844×390` landscape): 0 horizontal overflow.
- Autocannon 4-stage HTTP load test (`4,081/4,081` HTTP 200, 0 errors/timeouts).
- Lighthouse Desktop (`97/100/100/100`) & Mobile (`80/100/100/100`).
- `npm audit --omit=dev`: 0 production vulnerabilities.

## [2.2.0] — Architecture, Alive (Flagship 3D Experience Upgrade)
### Changed
- **Modular 3D Architecture (`src/features/immersive-experiences/`)**: Split scene into `config/` (`lighting-presets.ts`, `camera-presets.ts`, `hotspots.config.ts`), `scene/` (`ArchitecturalMaterials.ts`, `BuildingModel.tsx`, `Landscaping.tsx`, `ArchitecturalLighting.tsx`), `components/` (`ExperienceControls.tsx`, `FloorSelector.tsx`), and `three/ArchScene.tsx`.
- **PBR Materials & Architectural Detail**: Added procedural `CanvasTexture` bump maps for limestone concrete, natural stone, and animated reflecting-pool water; articulated corner piers, cantilevered floor slabs, bronze mullions, physical glass balcony railings, rooftop pergola crown, glazed arrival lobby, walkways, benches, and warm landscape bollards.
- **Signature Blueprint Reveal & Multiple Realities**: Added Act 01 wireframe-to-material cross-fade and smooth Day / Golden Hour / Night lighting transitions (`ACESFilmicToneMapping`, soft shadows, dynamic window/bollard illumination).
- **Interactive Explore & Floor Selection**: Added constrained 360° `OrbitControls` (`enableZoom={false}` to preserve page scroll), 4 interactive floor-level bands, 4 world-space hotspots with camera focus, and Reset.

## [2.1.0] — Consolidation, Feature Architecture & Handover
### Changed
- **Homepage consolidation**: Streamlined `/` to 7 primary areas (Hero, Society Management SaaS, Immersive 3D Experiences, consolidated Why Mindlooms, compact 3-stage How We Work, Contact + 4-question FAQ, Footer).
- **Why Mindlooms (`src/features/why-mindlooms/WhyMindlooms.tsx`)**: Merged key philosophy, connected-intelligence engineering, and `"Built in India. Designed for a connected world."` statements.
- **Process (`src/features/working-process/Process.tsx`)**: Compressed from 5 sticky full-height panels into a compact 3-stage grid (`01 Discover`, `02 Design & Engineer`, `03 Refine & Evolve`).
- **FAQ (`src/features/contact/FaqAccordion.tsx`)**: Integrated 4 essential questions with `FAQPage` JSON-LD directly into `ContactSection`.
- **Feature-based architecture**: Reorganized section code into `src/features/` (`brand-reveal`, `hero`, `society-management`, `immersive-experiences`, `why-mindlooms`, `working-process`, `contact`).
- **Protected sections**: Preserved `society-management` and `immersive-experiences` rendering, scroll durations, pinning, 3D geometry, materials, and camera paths unchanged.

### Added
- Comprehensive developer documentation: `README.md`, `AGENTS.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `docs/ARCHITECTURE.md`, `docs/COMPONENT_MAP.md`, `docs/DESIGN_SYSTEM.md`, `docs/ANIMATION_GUIDE.md`, `docs/DEVELOPMENT_GUIDE.md`, `docs/DEPLOYMENT.md`, `docs/QA_REPORT.md`, `docs/ASSET_LICENSES.md`, and `docs/Mindlooms_Developer_Handbook.docx`.
- Consolidated homepage assertions in `tests/e2e/site.spec.ts`.

## [2.0.0] — Mineral & Copper Identity, Official SVG Kit & BEYOND INFINITY
### Changed
- Installed official Mindlooms SVG kit in `public/brand/` and updated `Logo.tsx`, `logo-geometry.ts`, `icon.svg`, and `opengraph-image.tsx`.
- Replaced legacy cobalt-blue and intermediate monochrome tokens with the white-first **Mineral & Copper** palette (`#FFFFFF`, `#111111`, `#FAF9F6`, `#F5F3EF`, `#1C1D1B`, `#A85D3A`, `#85462B`, `#C48A67`, `#D9C5AA`, `#526B60`, `#DCE5DC`).
- Restored realistic architectural materials (limestone, stone, bronze trim, muted-green vegetation, warm interior lighting) in `ArchScene.tsx` and `ArchPoster.tsx`.
- Implemented **BEYOND INFINITY** 5-act SVG mask/aperture opening sequence in `Intro.tsx`.
- Tuned hero viewport fitting across `1024×768` through `1920×1080`.
