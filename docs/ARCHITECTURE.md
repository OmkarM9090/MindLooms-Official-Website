# Application Architecture

## Overview

The Mindlooms corporate website is a **Next.js 16 (App Router)** application using React 19, TypeScript (strict), Tailwind CSS 4, GSAP (`ScrollTrigger` + `SplitText`), Motion for React, Three.js / React Three Fiber, and Drizzle ORM + PostgreSQL.

## Component Hierarchy & Homepage Composition

```mermaid
flowchart TD
  RootLayout["RootLayout (src/app/layout.tsx)"] --> Intro["Intro (src/features/brand-reveal/Intro.tsx)"]
  RootLayout --> Header["Header (src/components/layout/Header.tsx)"]
  RootLayout --> PageMotion["PageMotion (src/components/motion/PageMotion.tsx)"]
  RootLayout --> HomePage["HomePage (src/app/page.tsx)"]
  RootLayout --> Footer["Footer (src/components/layout/Footer.tsx)"]

  HomePage --> Hero["1. Hero (src/features/hero/Hero.tsx)"]
  HomePage --> Soc["2. ProductWalkthrough [PROTECTED] (src/features/society-management/)"]
  HomePage --> Imm["3. ImmersiveExperience [PROTECTED] (src/features/immersive-experiences/)"]
  HomePage --> Why["4. WhyMindlooms (src/features/why-mindlooms/WhyMindlooms.tsx)"]
  HomePage --> Proc["5. Process (src/features/working-process/Process.tsx)"]
  HomePage --> Contact["6. ContactSection + FAQ (src/features/contact/ContactSection.tsx)"]
```

## Feature Boundaries & Client/Server Split

- **Server Components by default**: `RootLayout`, `HomePage`, `Hero`, `WhyMindlooms`, `Process`, `ContactSection`, `Footer`, and all route pages (`src/app/*/page.tsx`) render on the server.
- **Client Components (`"use client"`)**: Used only where browser APIs, GSAP, Three.js, or interactive state are required:
  - `Intro.tsx`, `PageMotion.tsx`, `Header.tsx`, `MobileNav.tsx`
  - `HeroVisual.tsx`, `ProductWalkthrough.tsx`, `ImmersiveExperience.tsx`, `ArchScene.tsx`
  - `LazyContactForm.tsx`, `ContactForm.tsx`, `FaqAccordion.tsx`
- **Lazy-loaded heavy bundles**:
  - `ArchScene.tsx` (Three.js + `@react-three/fiber`) is dynamically imported (`ssr: false`) only when `#experiences` is within one viewport on capable desktop devices.
  - `ContactForm.tsx` (`react-hook-form` + `zod`) is dynamically imported (`ssr: false`) via `LazyContactForm.tsx` when approaching the viewport (or `eager` on `/contact`).

## Contact Request Data Flow

```mermaid
sequenceDiagram
  participant U as Visitor
  participant F as ContactForm (Client)
  participant A as POST /api/contact
  participant R as rate-limit.ts
  participant D as contact-delivery.ts
  participant DB as PostgreSQL / Resend / Webhook

  U->>F: Fill & submit inquiry
  F->>F: Zod validation (contact-schema.ts)
  F->>A: POST JSON + submissionId + elapsed + honeypot
  A->>R: Check IP limit (5 per 10 min)
  A->>A: Validate Content-Type, Zod, honeypot, minFillMs
  A->>D: deliverContact(payload)
  D->>DB: Persist (database) / Send (resend) / POST (webhook)
  DB-->>A: Accepted / Error
  A-->>F: 200 { ok: true } or 4xx/5xx { ok: false }
```

## Known Architectural Limitations

- Rate limiting (`src/lib/rate-limit.ts`) is in-memory per Node.js instance.
- `ArchScene.tsx` uses procedural Three.js geometry (no external `.glb` or HDR environment textures).
- `/api/health` executes `SELECT 1` against PostgreSQL and returns HTTP `500` when no database is running.
