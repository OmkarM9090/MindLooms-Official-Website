<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Mindlooms Agent Guardrails

These rules apply to all AI coding assistants (Antigravity, Codex, Cursor, Claude Code) working in this repository.

## Brand & Design Protection
- **Official Logo**: Always use `LogoFull`, `LogoMark`, and `BrandLink` from `src/components/brand/Logo.tsx` (sourced from `public/brand/`). Never replace the symbol with a generic icon or typeset the wordmark in a body/display font.
- **Colour System**: Use the centralized **Mineral & Copper** tokens in `src/app/globals.css` and `src/config/tokens.ts`. Do not introduce generic cobalt/purple/neon accents or revert to pure grayscale.
- **Protected Sections (DO NOT MODIFY without explicit user approval)**:
  - `src/features/society-management/` (`ProductWalkthrough.tsx`, `ProductDashboard.tsx`) — preserve `h-[220vh]`, sticky pinning, ScrollTrigger progress, and dashboard behavior.
  - `src/features/immersive-experiences/` (`ImmersiveExperience.tsx`, `three/ArchScene.tsx`, `three/ArchPoster.tsx`) — preserve `h-[290vh]`, sticky pinning, camera curves, 3D geometry, realistic materials, and lighting.
  - `src/features/brand-reveal/Intro.tsx` — preserve the **BEYOND INFINITY** 5-act sequence and 2100ms watchdog.
- **Homepage Structure**: `/` must remain the 7-area layout (Hero, Society Management, Immersive 3D, Why Mindlooms, How We Work, Contact + FAQ, Footer).

## Engineering Rules
- Respect feature boundaries under `src/features/` and keep Server Components by default (`"use client"` only where browser APIs or interactivity require it).
- Do not install new dependencies without explicit approval.
- Never log, print, or commit secrets from `.env`.
- Update `docs/` when architecture, tokens, or routes change.

## Verification Commands
Run these before declaring any task complete and report actual observed results:
```bash
npm run typecheck
npm run lint
npm run build
npm run test:e2e   # requires production build + PostgreSQL for /api/health
```
Inspect `git diff` / `git status -s` to ensure no unintended modifications were introduced.
