# Contributing to Mindlooms Website

This guide outlines recommended workflows and engineering standards for maintaining the Mindlooms corporate website.

## Local Development Workflow

1. Install dependencies: `npm install`
2. Create `.env` from `.env.example` and set `DATABASE_URL` (if testing inquiry persistence).
3. Start the dev server: `npm run dev`
4. Make scoped changes within the relevant `src/features/<feature>/` or `src/components/` module.

## Branch Naming & Commits (Recommended)

- **Branches**: `feat/<short-topic>`, `fix/<short-topic>`, `docs/<short-topic>`, `chore/<short-topic>`
- **Conventional Commits**: `feat:`, `fix:`, `refactor:`, `docs:`, `test:`, `chore:` (e.g., `feat(contact): add field hint for company input`)

## Pull Request & Code Review Expectations

- Keep changes focused on a single concern.
- Do not alter protected sections (`src/features/society-management/`, `src/features/immersive-experiences/`, `src/features/brand-reveal/`) unless the task explicitly targets them.
- Verify no new TypeScript `any`, unused imports, or client/server boundary leaks are introduced.
- Update relevant files in `docs/` when adding routes, tokens, or features.

## Design System, GSAP & Three.js Guidelines

- **Design Tokens**: Modify colours, typography, and spacing only in `src/app/globals.css` and `src/config/tokens.ts`.
- **GSAP & ScrollTrigger**: Always scope timelines with `useGSAP(..., { scope })` and `gsap.matchMedia()`. Clean up listeners and respect `prefers-reduced-motion`.
- **Three.js / R3F**: Keep `ArchScene` dynamically imported with `ssr: false` and `frameloop="demand"`. Preserve `ArchPoster` as the static fallback.

## Asset & Secret Management

- Never commit `.env`, API keys, or unverified third-party assets.
- Document any new fonts, icons, images, or 3D assets in `docs/ASSET_LICENSES.md`.

## Definition of Done

Before opening a PR or merging:
1. `npm run typecheck` passes with 0 errors.
2. `npm run lint` passes with 0 errors.
3. `npm run build` succeeds cleanly.
4. Affected pages are visually checked at desktop (`1440×900`, `1280×720`) and mobile (`390×844`) viewports with zero horizontal overflow.
5. Playwright tests (`tests/e2e/site.spec.ts`) and axe WCAG 2.2 AA checks pass.
