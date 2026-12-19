# Quality Assurance Report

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
