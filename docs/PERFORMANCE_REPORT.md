# Performance Report

## Motion revision, 21 December 2026

One local production Lighthouse mobile simulation measured performance 68, accessibility 100, SEO 100, LCP 5.4 seconds, total blocking time 390 ms and CLS 0. The previous run measured performance 72, LCP 2.37 seconds and blocking time 1144 ms. LCP regressed in this single sample while blocking time improved. Real-device profiling is needed.

Instrumented hero draw submission measured a median 16.6 ms and p95 17.6 ms at 390×844 and median 16.7 ms and p95 17.7 ms at 1280×720. These are CPU submission intervals in local Chromium, not GPU presentation timings. Draws stopped offscreen and resumed after context recovery.


## Liquid Light, 21 December 2026

Local production homepage, Chromium and Lighthouse 13.9.1 mobile simulation on Windows. One valid run per version, with the same Lighthouse defaults and categories. The first post-change trace failed with NO_NAVSTART and was discarded. Use these results as lab comparisons only. A field INP measurement and sustained device performance remain unverified.

| Measure | Original | Liquid Light |
| --- | ---: | ---: |
| Lighthouse performance | 56 | 72 |
| Accessibility / SEO | 100 / 100 | 100 / 100 |
| Largest contentful paint | 6.01 s | 2.37 s |
| First contentful paint | 0.92 s | 1.08 s |
| Total blocking time | 935 ms | 1,144 ms |
| Speed index | 3.75 s | 4.55 s |
| Layout shift | 0 | 0 |
| JS encoded bytes observed at hero capture | 521,972 | 277,572 |

The JS row sums resource timing entries with .js URLs at the hero capture. It excludes later scroll-triggered requests and is not a full bundle size. The responsive WebP stills are 114,862 and 51,836 bytes. The new hero does not need the Three.js runtime to start. The architecture still loads its existing engine.

Blocking time and speed index regressed in this sample. The two longest simulated tasks (699 and 495 ms) were attributed to a shared chunk containing GSAP and ScrollTrigger. Attribution alone does not isolate a specific callback. Profile that chunk and initial layout before extending section animation.

### Interaction sampling

With no video recorder attached, Playwright instrumented hero draw calls for approximately 2.2 seconds per viewport. Each sample covered 132 intervals. At 1280×720 the median was 16.5 ms and p95 was 24 ms. At 390×844 the median was 16.5 ms and p95 was 17.4 ms. Neither sample had intervals over 34 ms. These are CPU submission intervals around 60 Hz, not GPU presentation timings. JS heap reports were coarsely rounded and cannot establish memory growth. Pausing and scrolling away both stopped shader draws. Context restoration resumed them.

## Earlier release measurements

**Environment**: Local Windows production build (`next build` + `next start -p 3002`), Node `v24.21.0`, Next.js `16.4.6` (Turbopack). Lab measurements only; field Core Web Vitals require production RUM.

## 1. Lighthouse Audits (`lighthouse 13.9.1`)

Raw JSON reports saved in `test-results/lighthouse-desktop.json` and `test-results/lighthouse-mobile.json`.

| Profile | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Desktop** (`--preset=desktop`) | **97** | **100** | **100** | **100** | `0.3 s` | `1.0 s` | `10 ms` | `0` | `1.4 s` |
| **Mobile** (4x CPU / slow 4G emulation) | **80** | **100** | **100** | **100** | `0.9 s` | `4.4 s` | `200 ms` | `0` | `3.5 s` |

> **Mobile LCP note**: First-visit mobile emulation triggers the 1.56s **BEYOND INFINITY** opening sequence (`data-intro="play"`) before revealing the hero `<h1>`, which accounts for the elevated lab LCP under 4x CPU / slow-4G throttling. Repeat visits and `prefers-reduced-motion` skip the intro (`data-intro="skip"`).

## 2. Autocannon HTTP Load Benchmarks (`autocannon 9.0.0`)

Executed sequentially against `http://127.0.0.1:3002/` with HTTP pipelining `1`. Raw JSON saved in `test-results/autocannon-stage*.json`.

| Stage | Connections | Duration | Offered Rate | Requests | 2xx | Errors / Timeouts | Avg Latency | p50 | p97.5 | p99 | Max | Throughput |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **01 Baseline** | 1 | 15s | 5 req/s | 75 | 75 | 0 / 0 | 22.3 ms | 11 ms | 154 ms | 178 ms | 193 ms | 0.85 MB/s |
| **02 Normal** | 10 | 20s | 25 req/s | 500 | 500 | 0 / 0 | 48.0 ms | 45 ms | 110 ms | 125 ms | 177 ms | 4.22 MB/s |
| **03 Moderate** | 25 | 30s | 50 req/s | 1500 | 1500 | 0 / 0 | 96.4 ms | 90 ms | 213 ms | 225 ms | 286 ms | 8.45 MB/s |
| **04 Burst** | 50 | 20s | 100 req/s | 2006 | 2006 | 0 / 0 | 184.1 ms | 171 ms | 415 ms | 448 ms | 552 ms | 16.95 MB/s |

- **Result**: `4,081 / 4,081` requests returned `200 OK` (100% success, 0 errors, 0 timeouts). Under Stage 03 moderate load (`50 req/s`), `p50` (`90ms`) and `p99` (`225ms`) remained well within the `<= 100ms` / `<= 500ms` targets.

## 3. Three.js, WebGL & GSAP Optimization Summary

- **On-demand rendering**: `ArchScene` uses `frameloop="demand"` — 0 GPU/CPU frames rendered when idle.
- **Lazy loading & viewport mounting**: `ArchScene` (`three` + `@react-three/fiber`) is dynamically imported (`ssr: false`) on capable devices (non-low-memory, non-data-saver, WebGL-capable, no reduced-motion) within 1 viewport of `#experiences`; low-capability devices render `ArchPoster` with an optional **Explore in 3D** trigger when WebGL is available.
- **Instancing & disposal**: Floor slabs, mullions, window panes, balcony railings, and trees use `InstancedMesh`. Procedural `CanvasTexture` bump maps and materials are disposed on unmount.
- **GSAP lifecycle**: All timelines and `SplitText` instances are scoped via `useGSAP` + `gsap.matchMedia()` and cleaned up on route change.

## 4. Chrome DevTools MCP Production Audit (2026-12-20, Signature Experience)

- **Mobile (`http://127.0.0.1:3100/`, `390×844`, `deviceScaleFactor: 2`):** Accessibility **100**, Best Practices **100**, SEO **100**, Agentic Browsing **100** (`55` passed, `0` failed, `0` console errors, timing `7.71s`).
- **Desktop (`http://127.0.0.1:3100/`, `1440×900`):** Accessibility **100**, Best Practices **100**, SEO **100**, Agentic Browsing **100** (`53` passed, `0` failed, `0` console errors, timing `8.84s`).
- **GPU & Lifecycle Controls:** Kinetic Surface uses 1 `InstancedMesh` draw call (`208` panels desktop / `110` panels mobile) with `IntersectionObserver` + `visibilitychange` `frameloop="never"` suspension; Footer Infinite Chrome uses localized `Path2D` clipping and runs `requestAnimationFrame` only while active (`1.85s`).
