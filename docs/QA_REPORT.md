# QA Report

Environment: Debian sandbox, Node 22, Chromium headless (SwiftShader software GL), production build served by the Next.js production server.

## Verified (automated)
- `next typegen`, `tsc --noEmit` (strict), `next build`: pass.
- Playwright + axe: **42 tests pass** (21 × Chromium desktop 1440×900 and Pixel 7 emulation): home content & skip link; 6 routes return 200 with one `h1`; no horizontal overflow at 375px on all pages; intro plays once per tab then skips; reduced motion skips intro; inline form errors + focus on first invalid field; interest preselection; real submission accepted by the database provider; API rejects malformed / honeypot / non-JSON; **axe: 0 serious/critical violations on all 7 routes** (WCAG 2.0/2.1/2.2 A+AA rule tags; run with reduced motion).
- Live API checks (curl): 5 submissions accepted, 6th → 429 with Retry-After; repeated accepted `submissionId` → idempotent success; too-fast submit → rejected. Test rows deleted afterwards.
- Overflow (`scrollWidth == clientWidth`) at load and after full scroll: **320, 390, 768, 1440**.
- Console: no errors/hydration warnings; only the upstream R3F `THREE.Clock` deprecation warning.
- Intro state polled in-browser: `play` → `done` ≈ 1.6 s after hydration (desktop and mobile).
- WebGL scene renders (software GL) at the camera stages captured; hotspots and concept inquiry panel render.
- Screenshots: `docs/screenshots/{desktop,mobile}-*.png` (regenerate: `npm run qa:capture -- desktop|mobile|tablet|small`). One review/refine pass was made from them.

## Performance (measured)
- First-load JS for `/`: **259 KB gzip** (14 scripts; React/Next ≈ 110, GSAP + ScrollTrigger + SplitText ≈ 85, rest app/icons). Budget in `src/config/tokens.ts`: 260 KB — above the ideal; next step is deferring GSAP until idle.
- Three.js/R3F chunk: **238 KB gzip, lazy** — only fetched on capable desktops near the section.
- Hero visual is SVG (no image request); fonts are self-hosted variable woff2; pages are static.
- Zod + react-hook-form (~100 KB) are lazy until the form nears the viewport.

## NOT verified (do not treat as passed)
- Lighthouse scores and field Core Web Vitals (LCP/INP/CLS) — **not measured**; targets only.
- Firefox and WebKit/Safari — browsers not installed; config exists (`E2E_ALL_BROWSERS=1`).
- Physical Android / iOS devices; real GPU frame rates (SwiftShader timings are not representative).
- Widths 430, 1024, 1280, 1920 not individually captured (layout is breakpoint-driven; 320/390/768/1440 checked).
- Manual screen-reader pass (NVDA/VoiceOver) and a manual keyboard walkthrough of every flow; automated axe only.
- Real email delivery (no credentials) — the database provider was verified instead.
- Reduced-motion visual review of every section (functional checks only).

## Known notes
- The scroll-read statement starts at 30% opacity until scrolled (only when motion is allowed).
- Provisional logo geometry (BLOCKERS #1).
