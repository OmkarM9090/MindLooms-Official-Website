# Pre-Deployment Checklist

## 1. Environment & Infrastructure (Required Before Go-Live)

- [ ] Provision managed **PostgreSQL** and set `DATABASE_URL` in production environment.
- [ ] Run `npx drizzle-kit push` against the production database to create `inquiries`.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the canonical production HTTPS origin (e.g. `https://www.mindlooms.com`).
- [ ] Configure `CONTACT_PROVIDER` (`resend` with verified `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `RESEND_API_KEY` — or `webhook` / `database`) and test live delivery.
- [ ] Set `NEXT_PUBLIC_CONTACT_EMAIL` and social URLs (`NEXT_PUBLIC_LINKEDIN_URL`, etc.) once verified.
- [ ] Set `CSP_FRAME_ANCESTORS='none'` unless iframe embedding is required.
- [ ] Terminate TLS/HTTPS at reverse proxy or CDN and verify `Strict-Transport-Security` header.

## 2. Build & Automated Gates (Verified Locally)

- [x] `npm run typecheck` — 0 errors.
- [x] `npm run lint` — 0 errors.
- [x] `npm run build` — all 13 routes compiled.
- [x] `npm audit --omit=dev` — 0 production vulnerabilities.
- [x] 18-viewport responsive matrix (`320×568` to `2560×1440` + landscape) — 0 horizontal overflow.
- [x] WCAG 2.2 AA (`@axe-core/playwright`) — 0 serious/critical violations across all 7 routes; Lighthouse Accessibility `100` (desktop & mobile).
- [x] Autocannon 4-stage load test — `4,081/4,081` HTTP 200 responses, 0 errors/timeouts.

## 3. Post-Deploy Verification

- [ ] `GET /api/health` returns `200 { "ok": true }`.
- [ ] Submit one live test inquiry through `/contact` and confirm receipt in `CONTACT_PROVIDER`.
- [ ] Run `E2E_ALL_BROWSERS=1 npm run test:e2e` (with Firefox/WebKit installed) and verify on physical iOS Safari & Android Chrome devices.
