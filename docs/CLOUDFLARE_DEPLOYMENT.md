# Mindlooms — Cloudflare Zero-Cost Deployment Guide

**Status / Verdict:** `READY FOR FREE-TIER DEPLOYMENT (via Linux CI / WSL)`  
**Important Local Build Note:** Native Windows (without Administrator/Developer Mode symlink privileges) hits `EPERM: operation not permitted, symlink` during `@opennextjs/aws` standalone tracing of `pg`. Build and preview via **WSL** or **GitHub Actions (`ubuntu-latest`)** where POSIX symlinks work natively. Because of this Windows-only symlink error, local `workerd` preview (`opennextjs-cloudflare preview`) and local `workerd` Autocannon benchmarking were not executed on Windows.

---

## 1. Selected Deployment Architecture

- **Adapter:** `@opennextjs/cloudflare` (`1.21.2`) + `wrangler` (`workerd` compatibility date `2026-12-19`, `nodejs_compat`, `global_fetch_strictly_public`).
- **Why OpenNext over `vinext` or Static Export:**
  - Static export (`output: "export"`) would disable `/api/contact` and `/api/health`.
  - `vinext` requires migrating off Next.js's native App Router build pipeline.
  - `@opennextjs/cloudflare` wraps the existing Next.js `16.4.6` App Router build without modifying page/component code, preserving `npm run dev`, `npm run build`, `npm run typecheck`, and `npm run lint`.
- **Routing Split:**
  - **Static Assets (`ASSETS` binding, `.open-next/assets`):** All 11 prerendered routes (`/`, `/about`, `/contact`, `/experiences`, `/privacy`, `/products`, `/products/society-management`, `/icon.svg`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`), `public/brand/*`, and `_next/static/*` are served directly from Cloudflare's edge CDN with **unlimited free requests**.
  - **Dynamic Worker (`main: ".open-next/worker.js"`):** Handles `/api/contact`, `/api/health`, and SSR/dynamic fallbacks.

---

## 2. Compatibility Audit Findings

| Area | Finding | Impact |
| :--- | :--- | :--- |
| **Next.js Version** | `next@16.4.6` vs `@opennextjs/cloudflare@1.21.2` peer range (`>=15.5.31 <16 \|\| >=16.5.2`) | Installed cleanly using `npm install -D @opennextjs/cloudflare wrangler --legacy-peer-deps`. CI uses `npm ci --legacy-peer-deps`. |
| **Contact Delivery** | `src/lib/contact-delivery.ts` uses pure Web `fetch` + `AbortSignal.timeout(8000)` for `resend` and `webhook` | **100% Workers-compatible.** |
| **Database (`pg`)** | `src/db/index.ts` (`drizzle-orm/node-postgres` + `pg`) is only dynamically imported when `CONTACT_PROVIDER=database` | Unused on `$0` Cloudflare deployment (`CONTACT_PROVIDER=resend` or `webhook`). |
| **GSAP & Three.js** | Client-side only (`"use client"` components) | No server-side DOM/WebGL usage; unaffected by Worker runtime. |
| **Windows Symlink `EPERM`** | `@opennextjs/aws/dist/build/copyTracedFiles.js:239` calls `symlinkSync` on `.next/standalone/node_modules/pg` | Fails on non-elevated Windows; succeeds on Linux/WSL (`ubuntu-latest` CI). |

---

## 3. Static & 3D Asset Audit

All assets in the production build fall far below Cloudflare Workers Static Assets limits (**25 MiB per file**, **20,000 files** on Free):

- `public/brand/` SVGs: `1.57 KB` – `7.05 KB`
- `src/app/fonts/Inter-Variable.woff2`: `47.23 KB`
- `.next/static`: `28` files totaling `2,211.09 KB` (largest single chunk: `937.94 KB`)
- Three.js architectural scenes (`ArchScene.tsx`, `ArchPoster.tsx`): procedural geometry/materials (no multi-megabyte `.glb` or HDRI files).

**Conclusion:** **Cloudflare R2 is NOT required ($0 storage/egress cost).**

---

## 4. Zero-Cost Infrastructure & Monthly Usage Estimates

### Cloudflare Free-Tier Allowances (Verified)
- **Workers Free:** `100,000` dynamic requests/day (`~3,000,000`/month), `10 ms` CPU time/invocation, `128 MB` memory, `50` subrequests/request, `6` simultaneous outgoing connections, `64 MiB` Worker bundle limit.
- **Workers Static Assets:** **Unlimited free requests**, max `20,000` files, `25 MiB` per file.
- **CDN, Universal SSL/TLS, Unmetered DDoS Protection:** Included free (`$0`).
- **Cloudflare Turnstile:** Free (`$0`).
- **Resend (Email Delivery):** Free tier includes `100` emails/day (`3,000`/month).

### Estimated Monthly Usage (No Paid Plans Required)

| Traffic Tier | Static Asset Requests | Dynamic Worker Invocations (`/api/contact`, `/api/health`) | Estimated Monthly Cost |
| :--- | :--- | :--- | :--- |
| **1,000 visits/mo** | ~15,000 – 25,000 (Free, unlimited) | ~100 – 300 (`< 0.01%` of 3M/mo quota) | **$0.00** |
| **10,000 visits/mo** | ~150,000 – 250,000 (Free, unlimited) | ~500 – 2,000 (`< 0.1%` of 3M/mo quota) | **$0.00** |
| **50,000 visits/mo** | ~750,000 – 1,250,000 (Free, unlimited) | ~2,000 – 10,000 (`< 0.4%` of 3M/mo quota) | **$0.00** |

> **Cost Guardrail:** Stay on the **Workers Free** plan, keep `CONTACT_PROVIDER=resend` (or `webhook`), and do not provision R2, Hyperdrive, or Paid Workers unless traffic exceeds `100,000` dynamic requests/day.

---

## 5. Security Configuration

- **Headers (`next.config.ts` + `wrangler.jsonc`):**
  - `wrangler.jsonc` sets `CSP_FRAME_ANCESTORS: "'none'"` for production clickjacking protection alongside `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Cross-Origin-Opener-Policy: same-origin`.
- **Origin & Bot Checks (`/api/contact`):**
  - `isTrustedOrigin` returns `403` on untrusted origins.
  - Honeypot field + `minFillMs` timing check + Zod validation remain active.
- **Distributed Rate Limiting Caveat:**
  - `src/lib/rate-limit.ts` uses an in-memory `Map`, which is **per-isolate** on Cloudflare Workers (not globally shared across edge PoPs).
  - **Recommended Free Edge Mitigation:** Add a **Cloudflare WAF Rate Limiting Rule** (Free plan includes 1 custom rate-limiting rule) on `POST /api/contact` (e.g., `5` requests per `10` seconds per IP) and optionally enable **Cloudflare Turnstile** (`$0`).

---

## 6. Environment Variables & Secrets

Non-secret vars are configured in `wrangler.jsonc`:
- `CONTACT_PROVIDER`: `"resend"`
- `CSP_FRAME_ANCESTORS`: `"'none'"`

Secrets must be uploaded via Wrangler (never committed to Git):
```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put CONTACT_FROM_EMAIL
npx wrangler secret put CONTACT_TO_EMAIL
```
For local `workerd` preview, copy `.dev.vars.example` to `.dev.vars` (gitignored) and set `CONTACT_PROVIDER=webhook` or test Resend credentials.

---

## 7. Required Cloudflare Account Permissions

- **Workers Scripts:** Edit
- **Account Settings:** Read
- **Zone / DNS:** Edit (only when binding a custom domain)

---

## 8. Local Preview & Deployment Commands

Run in **WSL** or **Linux/macOS** (not native Windows due to OpenNext symlink `EPERM`):

```bash
# 1. Build the OpenNext Cloudflare bundle
npm run build:cf

# 2. Preview locally on Cloudflare workerd (http://localhost:8787)
npm run preview:cf

# 3. Deploy to Cloudflare Workers (only after user approval)
npm run deploy:cf
```

---

## 9. GitHub CI/CD Strategy

`.github/workflows/cloudflare-ci.yml` runs on `ubuntu-latest` for pushes/PRs to `main`:
1. `npm ci --legacy-peer-deps`
2. `npm run typecheck`
3. `npm run lint`
4. `npm run build`
5. `npx opennextjs-cloudflare build`

To enable automated deployment later, add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to GitHub Repository Secrets and add a `npx wrangler deploy` step on `main`.

---

## 10. Domain & DNS Setup (When Ready)

1. Add your domain to Cloudflare (Free plan) and update registrar nameservers.
2. In **Workers & Pages → `mindlooms-website` → Settings → Domains & Routes**, add your custom domain (`mindlooms.com` and `www.mindlooms.com`).
3. Set **SSL/TLS → Overview** to **Full (Strict)** and enable **Always Use HTTPS**.

---

## 11. Deployment Verification & Rollback

### Post-Deploy Checks
- `GET /` → HTTP `200`, `CSP` header present (`frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`.
- `GET /api/health` → HTTP `200`.
- `POST /api/contact` → Returns `200` on valid payload and `403` on untrusted `Origin`.
- Verify signature reveal, GSAP scroll sections, Three.js 3D architectural scene, and mobile layout in browser.

### Rollback Procedure
```bash
# List recent Worker versions
npx wrangler deployments list

# Roll back immediately to the previous working version
npx wrangler rollback
```
