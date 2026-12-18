# Decisions

1. **Provisional logo geometry** — approved logo missing; a two-ribbon woven M lives in one file (`logo-geometry.ts`) and drives header, footer, intro, favicon and OG image.
2. **Hero is SVG, not WebGL** — a satin-ribbon weave in SVG is the lightest way to deliver the sculptural object; it is the LCP-safe fallback *and* the final visual. WebGL is spent only on the immersive experience.
3. **Procedural 3D model** — no model/texture download, ~14 draw calls, render-on-demand. Avoids licensing questions; the lazy chunk is 238 KB gzip.
4. **CSS `sticky` instead of GSAP `pin`** for walkthrough, experience and process: no spacer elements, reverse-safe, smoother on mid-range phones.
5. **One PageMotion controller** driven by data attributes: few ScrollTriggers, one cleanup path, server-rendered sections.
6. **No Lenis, no Drei** — native scroll preserved; no Drei helpers needed.
7. **Scroll reveals use opacity only** — never `visibility:hidden` (keyboard/AT access). Found by an e2e failure on mobile.
8. **Contact provider default = `database`** — the repo has PostgreSQL; success is shown only when the insert succeeds. `resend`/`webhook` are drop-in alternatives. CSRF is mitigated by JSON-only + no CORS rather than an Origin check (which can break behind unknown proxies).
9. **CSP keeps `script-src 'unsafe-inline'`** — required by Next's inline bootstrap without a nonce pipeline; everything else is `'self'`. `frame-ancestors` defaults to `'self' https:` for hosted previews; tighten via `CSP_FRAME_ANCESTORS`.
10. **Form chunk is lazy** — zod + RHF load when the form nears the viewport (or immediately on `/contact`).
11. **Showcase slider omitted** — no real assets; card-arc carousel omitted — no content benefits.
12. **Society modules assumed "Planned"** — the brief says "planned ecosystem"; update when facts change.
