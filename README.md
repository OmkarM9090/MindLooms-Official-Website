# Mindlooms — Corporate Website

Corporate web application for **Mindlooms**, an India-origin technology company building proprietary software products (starting with a society management platform) and interactive 3D digital experiences.

## Technology Stack

- **Framework**: Next.js `16.4.6` (App Router, Turbopack)
- **UI**: React `19.2.6`, TypeScript `5.9.3` (strict)
- **Styling**: Tailwind CSS `4.1.17` (`@tailwindcss/postcss`)
- **Animation**: GSAP `3.15.1` (`ScrollTrigger`, `SplitText`, `@gsap/react` `2.1.2`), Motion `15.0.3` (FAQ & MobileNav)
- **3D / WebGL**: Three.js `0.187.0`, `@react-three/fiber` `9.8.2` (lazy-loaded on capable desktop viewports)
- **Forms & Validation**: `react-hook-form` `7.93.0`, `@hookform/resolvers` `7.0.22`, `zod` `4.6.7`
- **Database**: Drizzle ORM `0.45.2`, `pg` `8.20.0`, `drizzle-kit` `0.31.10` (PostgreSQL)
- **Icons & Fonts**: `lucide-react` `1.94.0`, `geist` `1.10.0`, `@fontsource-variable/inter` `5.3.2` + `src/app/fonts/Inter-Variable.woff2`
- **Testing**: Playwright `1.66.1`, `@axe-core/playwright` `4.14.1`, ESLint `9.39.4`

## Prerequisites & Setup

- **Node.js**: `>= 20.x` (tested on Node `24.21.0`)
- **Package manager**: `npm`
- **PostgreSQL**: Required for `/api/health` and `CONTACT_PROVIDER=database`

```bash
npm install
cp .env.example .env        # configure DATABASE_URL and site/contact variables
npx drizzle-kit push        # creates the inquiries table (also auto-created on first inquiry)
npm run dev                 # starts dev server at http://localhost:3000
```

## Available Scripts (`package.json`)

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Create production build (`next build`) |
| `npm run start` | Run production server (`next start`) |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run ESLint (`eslint .`) |
| `npm run test:e2e` | Run Playwright + axe WCAG 2.2 AA suite (`playwright test`) |
| `npm run qa:capture -- desktop` | Capture section screenshots to `docs/screenshots` (`desktop`, `mobile`, `tablet`, `small`) |

## Folder Structure

```text
src/
  app/                      App Router pages, metadata, API routes (/api/contact, /api/health)
  components/
    brand/                  Official Mindlooms SVG lockups & symbol (logo-geometry.ts, Logo.tsx)
    layout/                 Header, Footer, MobileNav, PageHero
    motion/                 PageMotion (global ScrollTrigger + SplitText controller)
    sections/               Reusable/subpage sections (CtaBand, Vision, Philosophy, TechShowcase)
    ui/                     Button, JsonLd
  features/
    brand-reveal/           BEYOND INFINITY opening sequence (Intro.tsx)
    hero/                   Hero section & woven Mineral & Copper SVG visual
    society-management/     PROTECTED — Pinned product walkthrough & dashboard
    immersive-experiences/  PROTECTED — Pinned 3D architectural scene & poster fallback
    why-mindlooms/          Consolidated company principles & positioning
    working-process/        Compact 3-stage process (Discover, Design & Engineer, Refine & Evolve)
    contact/                Contact section, lazy form, validation & 4-question FAQ accordion
  config/                   site.ts, content.ts, tokens.ts
  db/                       Drizzle schema & PostgreSQL pool
  lib/                      gsap.ts, contact-schema.ts, contact-delivery.ts, rate-limit.ts, seo.ts, cn.ts
public/brand/               Official Mindlooms SVG kit
tests/                      Playwright E2E tests (tests/e2e) and QA capture script (tests/qa)
docs/                       Architecture, design system, animation, deployment & handbook DOCX
```

## Important Routes

- `/` — Homepage (7 areas: Hero, Society Management, Immersive 3D, Why Mindlooms, How We Work, Contact + FAQ, Footer)
- `/products` & `/products/society-management` — Product overview and platform details
- `/experiences` — Immersive 3D real estate experiences
- `/about` — Company overview and vision
- `/contact` — Dedicated contact & inquiry page
- `/privacy` — Privacy notice
- `/api/contact` (`POST`) & `/api/health` (`GET`) — Inquiry delivery and database health check

## Documentation

- [AGENTS.md](./AGENTS.md) — Guardrails for AI coding agents
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Contributor workflow & standards
- [CHANGELOG.md](./CHANGELOG.md) — Release and refactor history
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Application architecture & data flow
- [docs/COMPONENT_MAP.md](./docs/COMPONENT_MAP.md) — Feature and component reference
- [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) — Mineral & Copper palette, typography & tokens
- [docs/ANIMATION_GUIDE.md](./docs/ANIMATION_GUIDE.md) — BEYOND INFINITY, GSAP, ScrollTrigger & Three.js
- [docs/DEVELOPMENT_GUIDE.md](./docs/DEVELOPMENT_GUIDE.md) — How to modify sections, copy, tokens & routes
- [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) — Production build, environment & deployment
- [docs/QA_REPORT.md](./docs/QA_REPORT.md) — Verified build, viewport & accessibility results
- [docs/ASSET_LICENSES.md](./docs/ASSET_LICENSES.md) — Fonts, SVG brand kit, icons & 3D assets
- [docs/Mindlooms_Developer_Handbook.docx](./docs/Mindlooms_Developer_Handbook.docx) — Complete onboarding handbook

## Known Limitations

- The SVG logo kit in `public/brand/` is a raster-derived vector trace; replace paths in `src/components/brand/logo-geometry.ts` if a designer vector master is supplied.
- Contact inquiry persistence (`CONTACT_PROVIDER=database`) requires a running PostgreSQL instance; email delivery (`resend`) is unverified without credentials.
- Rate limiting in `src/lib/rate-limit.ts` is per-instance in memory.
- Firefox, WebKit, and Lighthouse CI runs have not been executed yet. See [docs/BLOCKERS.md](./docs/BLOCKERS.md).
