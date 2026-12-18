# Mindlooms — corporate website

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4 · GSAP + ScrollTrigger + SplitText · Motion for React · Three.js / React Three Fiber (lazy) · React Hook Form + Zod · Drizzle ORM + PostgreSQL · Playwright + axe.

> Concept: **Intelligence, Interwoven.** See `docs/CREATIVE_DIRECTION.md`. Open items: `docs/BLOCKERS.md`.

## Install & run
```bash
npm install
cp .env.example .env        # set DATABASE_URL at minimum
npx drizzle-kit push        # creates the inquiries table (also auto-created on first submission)
npm run dev                 # http://localhost:3000
```

## Commands
| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm run start` | Production build / server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run test:e2e` | Playwright + axe (needs a production build; starts the server if none is running) |
| `npm run qa:capture -- desktop` | Screenshots to `docs/screenshots` (`desktop`, `mobile`, `tablet`, `small`) |

Test browsers: `npx playwright install chromium` (Linux may need system libraries). Add Firefox/WebKit with `npx playwright install firefox webkit` and `E2E_ALL_BROWSERS=1`.

## Environment variables
See `.env.example`. Key ones: `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL` (**required in production** for canonical/sitemap/OG), `NEXT_PUBLIC_CONTACT_EMAIL` and social URLs (rendered only when set), `CONTACT_PROVIDER` + credentials, `CSP_FRAME_ANCESTORS`.

## Contact form configuration
`POST /api/contact` validates (shared Zod schema), rate-limits (5 per 10 min per IP, in memory), applies a honeypot, minimum fill time and duplicate-id guard, then delivers through `CONTACT_PROVIDER`:
- `database` (default): stores the inquiry in the `inquiries` table. Works out of the box and doubles as the development test mechanism.
- `resend`: `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (comma-separated ok), `CONTACT_FROM_EMAIL` (verified sender).
- `webhook`: `CONTACT_WEBHOOK_URL` (+ optional `CONTACT_WEBHOOK_TOKEN` as Bearer).

The UI shows success only if the provider accepted the message; otherwise an inline or form error is shown. No personal data is logged. **Production email credentials are not configured** — see BLOCKERS #3.

## Deployment
1. Provision PostgreSQL, set `DATABASE_URL`, run `npx drizzle-kit push`.
2. Set `NEXT_PUBLIC_SITE_URL`, the contact provider variables and optional contact/social variables.
3. `npm run build && npm run start` behind HTTPS (HSTS is sent). Pages are statically generated; `/api/*` is dynamic.
4. Tighten `CSP_FRAME_ANCESTORS` (e.g. `'none'`) unless embedding is required; replace the in-memory rate limiter for multi-instance hosting.
5. Install the approved logo (BLOCKERS #1), complete legal review (#5), run Lighthouse and device tests.

## Known limitations
Provisional logo; unverified contact facts; no Lighthouse / Firefox / WebKit / device runs yet; per-instance rate limiting; the 3D scene is a fictional procedural concept; first-load JS is ~259 KB gzip (budget in `src/config/tokens.ts`). Full list: `docs/BLOCKERS.md`, `docs/QA_REPORT.md`.
