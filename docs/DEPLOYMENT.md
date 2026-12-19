# Deployment Guide

## Prerequisites

- **Node.js** `>= 20.x`
- **PostgreSQL** database (required if `CONTACT_PROVIDER=database` or `/api/health` is probed)
- **HTTPS reverse proxy** (required in production; `next.config.ts` sends `Strict-Transport-Security`)

## Environment Variables

See `.env.example` for all supported variables:

- **Server-only (never prefix with `NEXT_PUBLIC_`)**:
  - `DATABASE_URL` — PostgreSQL connection string (`postgresql://...`)
  - `CONTACT_PROVIDER` — `database` (default), `resend`, or `webhook`
  - `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (when `CONTACT_PROVIDER=resend`)
  - `CONTACT_WEBHOOK_URL`, `CONTACT_WEBHOOK_TOKEN` (when `CONTACT_PROVIDER=webhook`)
  - `CSP_FRAME_ANCESTORS` — defaults to `'self' https:`; set to `'none'` in production if framing is not needed
- **Public (`NEXT_PUBLIC_*`, embedded in client bundle)**:
  - `NEXT_PUBLIC_SITE_URL` — **Required in production** for canonical URLs, `sitemap.xml`, `robots.txt`, and OG metadata
  - `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_X_URL` — optional; rendered in footer/contact only when set

## Supported Build & Start Procedure

```bash
npm ci
npx drizzle-kit push        # creates the inquiries table in PostgreSQL
npm run build               # builds static pages and dynamic /api/* routes
npm run start               # starts Next.js production server (default port 3000)
```

## Verification After Deploy

1. `GET /api/health` returns `200 { "ok": true }`.
2. `GET /` returns `200` with **BEYOND INFINITY** intro on first visit and Mineral & Copper styling.
3. `POST /api/contact` with valid payload delivers via the configured `CONTACT_PROVIDER`.
4. `GET /robots.txt` and `GET /sitemap.xml` reference `NEXT_PUBLIC_SITE_URL`.

> **Note**: In-memory rate limiting (`src/lib/rate-limit.ts`) is per-instance. Multi-instance or serverless deployments require an external store (e.g., Redis) if global rate limiting is needed.
