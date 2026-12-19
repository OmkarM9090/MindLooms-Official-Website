# Blockers & Required Follow-ups

| # | Item | Impact | Action |
| - | --- | --- | --- |
| 1 | **Approved Mindlooms logo vector master not in repository** | Replaced the outdated blue M with a monochrome curved interconnected-fold mark + lowercase `mindlooms` wordmark; exact approved vector/high-res master still pending | Provide the approved SVG/master; replace `LOGO_STROKES` in `src/components/brand/logo-geometry.ts` and `src/app/icon.svg` |
| 2 | **Verified contact email / socials** not supplied | Footer shows only "Send an inquiry" | Set `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, etc. |
| 3 | **Production email credentials** | Inquiries are stored in PostgreSQL (`inquiries` table); nobody is notified automatically | Set `CONTACT_PROVIDER=resend` + `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (verified sender domain), or `CONTACT_PROVIDER=webhook`. **Real email delivery has not been tested.** |
| 4 | **Production domain** | Canonical/sitemap/OG default to `http://localhost:3000` | Set `NEXT_PUBLIC_SITE_URL` |
| 5 | **Legal review of privacy notice** | Notice is factual but unreviewed | Counsel review; add entity details, retention period, jurisdiction wording |
| 6 | **Rate limiting is per-instance, in memory** | Not shared across replicas/serverless | Back `src/lib/rate-limit.ts` with Redis/Upstash for multi-instance deploys |
| 7 | **Real project 3D assets / case studies** | Experience is a fictional concept | Replace the procedural scene or add GLB (Meshopt/KTX2) per project; add a showcase slider when real assets exist |
| 8 | **Browser/device coverage** | Firefox, WebKit, Lighthouse and physical devices not run | `E2E_ALL_BROWSERS=1 npm run test:e2e`, Lighthouse CI, real Android testing before launch |
| 9 | **Analytics** | None installed (privacy-first default) | If wanted, add a cookieless tool and update the privacy notice |
| 10 | **`THREE.Clock` deprecation warning** | Console warning from @react-three/fiber internals | Resolve by upgrading R3F when it adopts `THREE.Timer` |
