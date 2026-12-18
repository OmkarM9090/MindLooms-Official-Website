# Motion System

## Library ownership
- **CSS/SVG**: hover, focus, sticky stacking, accordion chevrons, step cross-fades, dashboard states.
- **GSAP + ScrollTrigger + SplitText** (`src/lib/gsap.ts`, single registration): intro, hero, all scroll choreography.
- **Motion for React** (`LazyMotion/domAnimation`): mobile menu list entrance, FAQ height/opacity, contact form state transitions. Never on elements GSAP drives.
- **Three.js / R3F**: one scene (the immersive experience). Lenis and Drei were evaluated and **not** used (native scroll is smoother here; no Drei helper was needed).

## Tokens (`src/config/tokens.ts`)
Durations: 0.12 / 0.28 / 0.7 / 1.0 / 1.4 s. Eases: `expo.out` (entrances), `power3.out`, `power2.inOut` (scrubbed/assembly), `none` (scrub). Stagger 0.06 / 0.09 / 0.14. Distances 16 / 28 / 48 px. Only transform + opacity are animated (clip-path only for one-off reveals).

## PageMotion data attributes (`src/components/motion/PageMotion.tsx`)
`data-hero`, `data-hero-lines`, `data-fx="lines | lines-scrub | reveal | stagger | cards | rule | draw | zoom | clip | stack"`, `data-sideways`, `data-parallax`.
Scroll reveals use **opacity only** (never `visibility:hidden`) so content stays focusable and in the accessibility tree.

## The Intelligence Loom (`Intro.tsx`)
Origin (threads emerge) → Convergence (8 curves meet) → Weave (real logo strokes drawn in weave order; halos reveal over/under) → Identity (wordmark mask + tagline) → Continuation (mark flies into the header mark while the overlay dissolves; hero entrance starts on the hand-off event).
Safety: ≈1.6 s after hydration, once per tab (`sessionStorage`), skipped for reduced motion / data-saver / 2G / ≤2 cores / ≤2 GB; click/tap/Escape skips; 3 s JS hard timeout; CSS-only failsafe hides the overlay at 3.4 s even if JS never runs; page content renders independently underneath.

## The ten techniques
| Technique | Status | Where / why |
| --- | --- | --- |
| Layered parallax | Implemented | Hero (3 layers: scroll + pointer on separate wrappers), Vision mark |
| Pinned headings | Implemented | CSS `sticky` headings (philosophy, why, FAQ, product stage) — no JS pin spacers |
| 3D card zoom | Implemented | Product dashboard (scrubbed), card groups (`cards`) |
| Line-by-line reveal | Implemented | All section headings; philosophy statement reads in on scroll |
| Sideways text | Implemented (once) | Vision outline tagline |
| Card arc carousel | Not implemented | No content that benefits |
| Fixed interactive 3D model | Implemented | Experiences stage |
| Stacking cards | Implemented | Process |
| Focus-frame slider | Not implemented | No real project assets exist to show |
| Scroll-triggered product demo | Implemented | Product walkthrough (4 steps, tab/click alternative) |

## Responsive & accessibility behaviour
`gsap.matchMedia()` gates everything: reduced motion → no scroll effects, no intro, content static; < 1024 px or coarse pointer → no pinned stages, zoom, parallax or 3D (illustrated fallback + ordered stage list). All timelines/ScrollTriggers/SplitText instances are created inside `useGSAP`/`matchMedia` contexts and reverted on route change/unmount; listeners are removed in cleanup.
