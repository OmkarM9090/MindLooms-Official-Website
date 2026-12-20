# Technical SEO & Production Domain Report

## 1. Verified Production Domain
- **Domain:** `https://mindlooms.vercel.app`
- **Live HTTP Status:** `200 OK` (`Server: Vercel`, `Cache-Control: public, max-age=0, must-revalidate`)
- **Indexability Headers:** No `X-Robots-Tag: noindex` header present on production; `<meta name="robots" content="index, follow">` rendered in HTML.
- **Root Cause Fixed:** Previously, `https://mindlooms.vercel.app/robots.txt` and `/sitemap.xml` emitted `http://localhost:3000` because `NEXT_PUBLIC_SITE_URL` was unset on Vercel and `src/config/site.ts` fell back to `http://localhost:3000`.
- **Fix Applied (`src/config/site.ts`):**
  - Resolves `NEXT_PUBLIC_SITE_URL` (ignoring placeholder `example.com` values), then `VERCEL_PROJECT_PRODUCTION_URL`, then `https://mindlooms.vercel.app` in production (`http://localhost:3000` in development).
  - Verified in local production build (`next start`): `<link rel="canonical" href="https://mindlooms.vercel.app">` and `robots.txt` / `sitemap.xml` now emit `https://mindlooms.vercel.app`.

## 2. Implemented Metadata & Structured Data
- **Homepage Title (`src/app/page.tsx`):** `Mindlooms | Software Products, AI & Immersive 3D Websites`
- **Meta Description (`src/config/site.ts`):** `Mindlooms builds software products, intelligent automation and immersive 3D websites for businesses and real estate developers in India.`
- **Icons (`src/app/layout.tsx`):** `icon` and `apple` pointing to `/icon.svg`.
- **JSON-LD (`src/app/layout.tsx`, `src/features/contact/ContactSection.tsx`):** `Organization`, `WebSite`, and `FAQPage` schemas verified (`jsonLdCount: 2` on `/`), containing only verified business details and no fabricated addresses, reviews, ratings, or real estate listings.

## 3. Google Search Console Setup Status
- **Status:** Ready for verification (not yet linked — requires Google Search Console account access).
- **Recommended Property Type:** URL-prefix property: `https://mindlooms.vercel.app/` (required for provider-owned `.vercel.app` subdomains where root DNS TXT records cannot be added).
- **Next Steps:**
  1. Deploy the updated `main` branch to Vercel (and optionally set `NEXT_PUBLIC_SITE_URL=https://mindlooms.vercel.app` in Vercel Project Settings → Environment Variables).
  2. In Google Search Console, add URL-prefix property `https://mindlooms.vercel.app/` and verify via HTML tag (`metadata.verification.google` in `src/app/layout.tsx`) or HTML verification file in `public/`.
  3. Submit `https://mindlooms.vercel.app/sitemap.xml`, inspect `https://mindlooms.vercel.app/`, and request indexing.

## 4. Future SEO Content Roadmap
- `/products/society-management` — dedicated landing page targeting society management software (Mumbai / India).
- `/experiences` — dedicated showcase targeting interactive 3D real estate websites and architectural visualization.
- Future case-study or architecture pages only when real client projects or live pilot deployments are confirmed.
