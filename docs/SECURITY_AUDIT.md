# Security Audit Report

**Scope**: Local production build (`next start -p 3002`), `next.config.ts`, `src/app/api/*`, `src/lib/*`, `package-lock.json`.

## 1. Attack Surface & Findings Summary

| Category | Severity | Status | Evidence / Control |
| --- | --- | --- | --- |
| **Cross-Site Request Forgery / Cross-Origin Abuse** | Informational | **Mitigated** | No cookie/session auth; `POST /api/contact` enforces `isTrustedOrigin` (`Sec-Fetch-Site: cross-site` → `403`, `Origin` host mismatch → `403`) + `Content-Type: application/json` (`415`). |
| **XSS & Input Validation** | Informational | **Mitigated** | Shared Zod schema (`src/lib/contact-schema.ts`) with explicit length caps; React JSX auto-escaping; no unescaped HTML rendering of user input. |
| **Request Size & Abuse Resilience** | Informational | **Mitigated** | `MAX_BODY_BYTES = 16 KB` (`413`), honeypot (`400`/`422`), `minFillMs = 2500ms` (`422`), per-IP rate limit `5 / 10 min` (`429` + `Retry-After`), duplicate `submissionId` guard. |
| **HTTP Security Headers** | Informational | **Verified** | `Content-Security-Policy` (no `unsafe-eval` in prod), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy`, `poweredByHeader: false`. |
| **Secret Exposure** | Informational | **Verified** | Server-only keys (`DATABASE_URL`, `RESEND_API_KEY`, `CONTACT_WEBHOOK_TOKEN`) never referenced in client components or `NEXT_PUBLIC_*`. `.env` is gitignored. |
| **Production Dependencies (`npm audit --omit=dev`)** | None | **0 vulnerabilities** | Clean production dependency tree. |
| **Dev Dependencies (`npm audit`)** | Low / Dev-only | **4 moderate (dev)** | Transitive `esbuild <=0.24.2` inside `drizzle-kit` (`@esbuild-kit/esm-loader`). Dev CLI only; not shipped in production runtime. |

## 2. Contact API Security Test Results (`verify-matrix.mjs`)

| Test Case | Expected | Observed Status |
| --- | --- | --- |
| `POST /api/contact` with `Sec-Fetch-Site: cross-site` & untrusted `Origin` | `403` | **`403`** |
| `POST /api/contact` with `Content-Type: text/plain` | `415` | **`415`** |
| `POST /api/contact` with `> 16 KB` payload | `413` | **`413`** |
| `POST /api/contact` with filled honeypot (`website`) | `400` / `422` | **`400`** |
| `POST /api/contact` with `elapsed < 2500ms` | `422` | **`422`** |
| `GET /api/contact` | `405` (`Allow: POST`) | **`405`** |
| `POST /api/contact` with `<script>` / `<img>` strings (no local DB) | Safe error, no stack trace | **`502`** (safe JSON message) |

## 3. Edge & Deployment Recommendations

- Replace in-memory rate limiting (`src/lib/rate-limit.ts`) with Redis/Upstash for multi-instance deployments.
- Place the app behind a CDN/WAF (e.g., Cloudflare) for network-level DDoS mitigation and edge rate limiting.
- Set `CSP_FRAME_ANCESTORS='none'` in production unless iframe embedding is intentionally required.
- Verify HSTS (`Strict-Transport-Security`) over HTTPS in production (cannot be validated on HTTP localhost).
