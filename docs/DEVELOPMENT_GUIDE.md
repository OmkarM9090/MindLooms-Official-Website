# Development Guide

## Developer Quick Reference

| Task | File / Directory | What Can Be Modified | Related Dependencies | Do Not Affect | Verification |
| --- | --- | --- | --- | --- | --- |
| Change hero text | `src/features/hero/Hero.tsx` | Headline, lead copy, status strip text | `src/config/site.ts` | `HeroVisual.tsx` layout, `1280×720` fit | `npm run build` + check hero at `1280×720` |
| Change CTA labels | `src/config/site.ts`, `Hero.tsx`, `ProductWalkthrough.tsx` | `primaryCta` label/href | `Header.tsx`, `MobileNav.tsx` | Button min-height `44px` | `npm run typecheck` |
| Update navigation | `src/config/site.ts` | `primaryNav`, `footerNav` | `Header.tsx`, `MobileNav.tsx`, `Footer.tsx` | Active route matching | Check desktop & mobile nav |
| Update company info | `src/config/site.ts`, `.env` | `site`, `NEXT_PUBLIC_CONTACT_EMAIL`, social URLs | `Footer.tsx`, `ContactSection.tsx`, `JsonLd` | Never hardcode unverified emails | `npm run lint` |
| Add a new service/route | `src/app/<route>/page.tsx` | New App Router page + `sitemap.ts` | `PageHero.tsx`, `seo.ts` | Homepage 7-area limit | `npm run build` + axe check |
| Update FAQ items | `src/config/content.ts` | `faqs` (keep max 4 concise items) | `src/features/contact/ContactSection.tsx`, `FaqAccordion.tsx` | `FAQPage` JSON-LD structure | Test accordion toggle & keyboard |
| Change process content | `src/config/content.ts` | `processSteps` (3 stages) | `src/features/working-process/Process.tsx` | 3-column grid balance | Visual check desktop & mobile |
| Update brand assets | `public/brand/`, `src/components/brand/logo-geometry.ts` | SVG paths & `Logo.tsx` | `Header`, `Footer`, `Intro`, `icon.svg`, `opengraph-image.tsx` | Exact aspect ratios (`592:93`, `204:93`) | Visual check light & dark |
| Modify design tokens | `src/app/globals.css`, `src/config/tokens.ts` | CSS variables & TS mirror | All components & `ArchScene.tsx` | Keep CSS & TS tokens synced; WCAG AA | `npm run build` + axe contrast |
| Adjust text animation | `src/components/motion/PageMotion.tsx` | `data-fx` timelines | `src/lib/gsap.ts` | Protected `society-management` & `immersive-experiences` | Test reduced-motion & route changes |
| Inspect 3D scene | `src/features/immersive-experiences/three/ArchScene.tsx` | Read-only inspection | `ImmersiveExperience.tsx` | **Protected**: geometry, camera, materials | `npm run qa:capture -- desktop` |
| Configure contact delivery | `.env`, `src/lib/contact-delivery.ts` | `CONTACT_PROVIDER` (`database` / `resend` / `webhook`) | `src/app/api/contact/route.ts`, `src/db/schema.ts` | Never expose server keys to `NEXT_PUBLIC_*` | `POST /api/contact` test |
| Run tests | `tests/e2e/site.spec.ts` | Add E2E / axe cases | `playwright.config.ts` | Do not weaken assertions | `npm run build && npm run test:e2e` |
| Prepare production build | `package.json`, `next.config.ts` | Build & environment config | `.env.example` | CSP headers & `NEXT_PUBLIC_SITE_URL` | `npm run typecheck && npm run lint && npm run build` |
