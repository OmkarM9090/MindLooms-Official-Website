# Quality Assurance Report

## Motion revision, 21 December 2026

Production build, typecheck and lint passed. Playwright passed 52 tests on Chromium desktop and mobile emulation against an isolated PostgreSQL database. The 18 viewport sweep found no horizontal overflow, headline overrun or primary action below the viewport. Checks covered autoplay, manual controls, touch swipe, footer hover and tap, intro, reduced motion and all four product stages. Context loss and recovery passed and the hero stopped drawing offscreen. Recordings and screenshots are in out/motion.

One Lighthouse mobile run measured performance 68, accessibility 100 and SEO 100. LCP was 5.4 seconds, total blocking time 390 ms and layout shift zero. Physical devices and other browser engines remain untested.


## Liquid Light release review, 21 December 2026

Tested against a local Next.js production server with an isolated PostgreSQL 17.7 container and the inquiries table from the project schema. The default local database refused connections. No production contact service or live calendar was used.

| Check | Observed result |
| --- | --- |
| TypeScript, ESLint and production build | All passed. Next generated 15 static pages. |
| Playwright | 48/48 passed with one worker on Chromium desktop and mobile emulation. Includes 14 axe checks for serious and critical issues on seven routes. |
| First visit | Captured the lens, authentic mark, aperture and resolved headline on both form factors. Repeat visits and reduced motion skip the opening. All three headline lines finished with no CSS filter. |
| Liquid Light | Mouse and touch captures show local distortion. Pause and resume, forced WebGL loss and recovery, and zero offscreen draws verified in both profiles. |
| Product | All four stages selected on desktop via scroll and mobile via tabs. Confirmed the four distinct active labels. |
| Architecture | Day and Night captured in both profiles, plus desktop Explore and Exit. Protected source directories unchanged. |
| Journey | Captured the inputs, application layers and review states on desktop and phone. Mobile reads vertically without pinning. |
| Booking | Real inquiry requests saved on the isolated database. Tested the failure branch and malformed timestamp rejection. No live availability, booking, cancellation or rescheduling tested. |
| Footer | Pointer and keyboard activation, copper transfer through the connected double-o and return to the original SVG captured. The owner confirmed the address for public use. Social profiles remain unset. |
| SEO and security | Canonical, two JSON-LD scripts and CSP present on the homepage. No HTTP failures or browser errors in the final two interaction profiles. Contact validation, honeypot and content type checks passed. |

The first run with two simultaneous workers hit two homepage timeouts and missed the short intro state once. Delaying GPU startup until the intro handoff and running the browser tests serially resolved those failures. A new test initially matched two links to the platform. It now selects each named product link. Existing tests and timeouts are unchanged.

### Responsive checks

The reduced-motion sweep measured zero document overflow and zero headline overrun at 320×568, 360×640, 375×812, 390×844, 393×852, 412×915, 430×932, 768×1024, 820×1180, 1024×768, 1180×820, 1280×720, 1366×768, 1440×900, 1536×864, 1920×1080, 2560×1440 and 844×390. The primary action was visible at every size. At 844×390 the landscape adjustment moved the bottom of the button from 553 px to 325 px. The dialog also had no horizontal overflow at 320, 844 and 1024. Motion recordings used 1440×900 and 390×844. These checks do not cover physical devices, WebKit or Firefox.

A supplemental template audit at 1440 and 390 px returned 26 open findings and its consistency check timed out. Fifteen edge alignments, one inset, one caption outside the template margin, five section heights, two density checks and two adjacent sections are listed in out/design-review.txt. The audit expects one or two exact viewport heights per section. This conflicts with the 220vh product and 290vh architecture sequences. The other sections follow their content. No waivers were applied.

The local review lives in out/review.html with recordings, paired screenshots and raw measurements in the ignored out directory. Historical audits below refer to earlier builds.

## Previous builds

## Automated Checks (Executed Against Consolidated Build)

| Check | Command / Script | Result | Scope & Notes |
| --- | --- | --- | --- |
| TypeScript | `npm run typecheck` (`tsc --noEmit`) | **Passed** | 0 errors across all `src/app`, `src/features`, `src/components`, `src/lib` |
| ESLint | `npm run lint` (`eslint .`) | **Passed** | 0 errors |
| Production Build | `npm run build` (`next build`) | **Passed** | All 13 routes compiled and static/dynamic manifests generated |
| Route Status & Headings | `verify-a11y.mjs` (`next start -p 3002`) | **Passed** | All 7 routes (`/`, `/products`, `/products/society-management`, `/experiences`, `/about`, `/contact`, `/privacy`) returned HTTP `200` with `h1Count === 1` |
| WCAG 2.2 AA (axe-core) | `verify-a11y.mjs` (`@axe-core/playwright`) | **Passed** | `0` serious or critical violations across all 7 routes (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) |
| Consolidation Regression | `verify-a11y.mjs` | **Passed** | `#philosophy`, `#technology`, `#vision` absent on `/`; `#platform`, `#experiences`, `#why`, `#process` (3 steps), `#contact`, `#faq` (4 items) present |
| Contact Validation | `verify-a11y.mjs` | **Passed** | Empty submit focuses `#name` and sets `aria-invalid="true"` |
| Intro Lifecycle | `verify-a11y.mjs` & `capture-keyframes.mjs` | **Passed** | `data-intro="play"` → `"done"` on first visit, `"skip"` on subsequent navigation |
| 12-Viewport Overflow & Hero Fit | `verify-viewports.mjs` | **Passed** | `0` horizontal overflow (`320×568` to `1920×1080`); hero CTAs & status strip fit inside `1024×768` through `1920×1080` |
| Visual QA Screenshots | `tests/qa/capture.mjs` (`desktop` & `mobile`) | **Passed** | `0` console errors on mobile; WebGL `THREE.Clock` / `PCFSoftShadowMap` deprecation warnings from `@react-three/fiber` / Three.js internals on desktop |
| 3D Experience Modes & Explore | `verify-3d.mjs` (`next start -p 3002`) | **Passed** | `0` pageerrors/console errors across Blueprint reveal, Daylight, Golden Hour, Night, Floor selection, Explore building, and Reset |
| 18-Viewport Matrix & API Security | `verify-matrix.mjs` (`next start -p 3002`) | **Passed** | `0` overflow across 18 viewports (`320×568`–`2560×1440` + `844×390` landscape); `403`/`415`/`413`/`400`/`422`/`405` API defences verified |
| Lighthouse Audits | `lighthouse 13.9.1` (`test-results/lighthouse-*.json`) | **Passed** | Desktop: `97` Perf / `100` A11y / `100` BP / `100` SEO (`LCP 1.0s`, `CLS 0`). Mobile: `80` Perf / `100` A11y / `100` BP / `100` SEO (`LCP 4.4s` due to 1.56s first-visit intro, `CLS 0`) |
| Autocannon HTTP Load Test | `autocannon 9.0.0` (`test-results/autocannon-stage*.json`) | **Passed** | 4 stages (`5` to `100 req/s`): `4,081/4,081` HTTP 200, `0` errors/timeouts; Stage 03 (`50 req/s`) `p50=90ms`, `p99=225ms` |
| Production Dependency Audit | `npm audit --omit=dev` | **Passed** | `0` production vulnerabilities (`4` moderate dev-only in `drizzle-kit` transitive `esbuild`) |

## Blocked / Unverified Checks

- **Database Health & Live Submission**: PostgreSQL is not running in the local verification environment; `/api/health` returned `500`, and `tests/e2e/site.spec.ts` `webServer` (port `3000` occupied by an external process) could not run `POST /api/contact` end-to-end DB insertion.
- **Cross-Browser & Lighthouse**: `E2E_ALL_BROWSERS=1` (Firefox, WebKit), Lighthouse CLI audits, and physical mobile device testing have not been executed.
- **Video Screen Recording**: Browser video recording was unavailable (Chrome DevTools MCP could not attach); key-frame PNGs were captured via Playwright instead.

## Mobile & SEO Finalization Verification (2026-12-20)

| Check | Tool / Command | Result | Scope & Notes |
| --- | --- | --- | --- |
| TypeScript & Lint | `npm run typecheck`, `npm run lint` | **Passed** | 0 errors after all mobile, 3D, copy, and SEO changes |
| Production Build | `npm run build` | **Passed** | All 13 routes compiled (`next build`) |
| 10-Viewport Mobile/Tablet Matrix | Chrome DevTools MCP (`verify_after.mjs`) | **Passed** | `0` horizontal overflow across `320×568`, `360×640`, `375×812`, `390×844`, `393×852`, `412×915`, `430×932`, `768×1024`, `820×1180`, `1024×1366` |
| Mobile Header & Society Card | Chrome DevTools MCP (`390×844`) | **Passed** | Frosted white scrolled header (`oklab(... / 0.95)`); full `"Sample Society · Tower B"` title visible without truncation; zero request card clipping |
| Mobile Adaptive 3D | Chrome DevTools MCP (`390×844`) | **Passed** | `<canvas>` mounted (`390×486`) on capable mobile; Day/Golden/Night, Explore, and FloorSelector verified |
| Production Mobile Lighthouse | Chrome DevTools MCP (`390×844`) | **Passed** | Accessibility **100**, Best Practices **100**, SEO **100** (`54` passed, `0` failed, `0` console errors) |
| Desktop Baseline Comparison | Chrome DevTools MCP (`1280×720`–`1920×1080`) | **Passed** | Desktop layout, typography, hero artwork, and pinned sections preserved |
| Final 9-Route & Storage Audit | Chrome DevTools MCP (`verify_final_audit.mjs`) | **Passed** | All 9 routes (`/`, `/products`, `/products/society-management`, `/experiences`, `/about`, `/contact`, `/privacy-policy`, `/terms`, `/privacy`) returned `h1Count === 1`, `0` overflow; `0` cookies, `0` `localStorage`, `0` external scripts/requests; Mobile & Desktop Lighthouse **100** A11y / **100** BP / **100** SEO (`0` failed) |
| Signature Experience Suite | Chrome DevTools MCP (`verify_signature_experience.mjs`) | **Passed** | Verified Kinetic Surface (`835×900` desktop, `390×844` mobile), Optical Refraction Reveal (`h1Filter: "none"`), Footer Infinite Chrome (`aria-pressed: "true" → "false"`), Meeting Portal modal/bottom-sheet, existing 3D building (`390×486`), `0` console errors; Mobile (`55/55`) & Desktop (`53/53`) Lighthouse **100** A11y / **100** BP / **100** SEO / **100** Agentic Browsing |
