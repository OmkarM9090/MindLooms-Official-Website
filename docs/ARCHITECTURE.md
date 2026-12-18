# Architecture

```
src/app            routes, metadata, sitemap/robots/OG image, api/contact, api/health
src/components/brand     logo geometry (single source), LogoMark, Wordmark
src/components/layout    Header, MobileNav (native <dialog>), Footer, PageHero
src/components/sections  landing sections (server by default; client only where needed)
src/components/motion    Intro, PageMotion (data-attribute choreography)
src/components/three     ArchScene (R3F, lazy), ArchPoster (SVG fallback)
src/components/forms     ContactForm (RHF + Zod + Motion)
src/components/ui        Button, JsonLd
src/config               tokens, site/nav/contact config, long-form content
src/lib                  gsap registration, seo, contact schema/delivery, rate limit
src/db                   Drizzle schema (inquiries)
tests/e2e, tests/qa      Playwright + axe, visual capture script
docs/                    this documentation
```

## Rendering strategy
All pages are statically prerendered. Client components: Header/MobileNav, Intro, PageMotion, HeroVisual, ProductWalkthrough, TechShowcase, ImmersiveExperience, FaqList, ContactForm. `template.tsx` remounts `PageMotion` per navigation so triggers are rebuilt and cleaned up.

## 3D loading
`ImmersiveExperience` mounts WebGL only when: viewport ≥ 1024, motion allowed, not data-saver / low-memory, WebGL available, section within one viewport, user has not paused, context not lost. The three.js chunk (`next/dynamic`, `ssr:false`) is fetched at that moment. Rendering is on-demand (frames only while the camera moves), DPR ≤ 1.5 (auto-drops to 1 on slow frames), no textures/HDR/models. Leaving range or pausing unmounts the Canvas (R3F disposes resources).

## Contact flow
Browser (RHF + shared Zod schema) → `POST /api/contact` → JSON-only, size cap, schema validation, honeypot, min-fill time, duplicate-id guard, per-IP rate limit → provider (`database` | `resend` | `webhook`) → success shown **only** if the provider accepted. No PII in logs.

## Security
CSP, HSTS, nosniff, referrer and permissions policies via `next.config.ts`; `poweredByHeader` off; JSON-LD escaped; no third-party scripts; secrets server-side only.
