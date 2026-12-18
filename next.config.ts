import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy compatible with the actual implementation:
 *  - Next.js injects inline bootstrap scripts, so script-src needs 'unsafe-inline' (no nonce pipeline
 *    is used because static rendering is preferred). Tighten with nonces if pages become dynamic.
 *  - Fonts are self-hosted, there are no third-party scripts, images or analytics.
 *  - worker/blob allowances are for WebGL (three.js) only.
 *  - frame-ancestors defaults to self + https so hosted previews can embed the site. Set
 *    CSP_FRAME_ANCESTORS="'none'" (or a specific origin) in production to forbid framing.
 */
const frameAncestors = process.env.CSP_FRAME_ANCESTORS || "'self' https:";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${frameAncestors}`,
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
};

export default nextConfig;
