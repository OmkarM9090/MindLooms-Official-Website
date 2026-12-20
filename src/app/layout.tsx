import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Intro } from "@/features/brand-reveal/Intro";
import { JsonLd } from "@/components/ui/JsonLd";
import { contactInfo, site } from "@/config/site";

const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mindlooms — Technology, thoughtfully woven",
    template: "%s — Mindlooms",
  },
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Mindlooms — Technology, thoughtfully woven",
    description: site.description,
    url: site.url,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mindlooms — Technology, thoughtfully woven",
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint. Decides (without waiting for React) whether the brand intro plays
 * and whether motion-dependent initial states may be applied. Skips the intro for reduced motion,
 * data-saver, slow connections, low-memory / low-core devices and repeat views in the same tab.
 */
const bootScript = `(function(){var d=document.documentElement;try{var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!rm)d.classList.add('motion-ok');var n=navigator,c=n.connection||{};var slow=c.saveData||/(^|-)2g$/.test(c.effectiveType||'')||(n.deviceMemory&&n.deviceMemory<=2)||(n.hardwareConcurrency&&n.hardwareConcurrency<=2);var seen=sessionStorage.getItem('ml-intro');d.setAttribute('data-intro',(!rm&&!slow&&!seen)?'play':'skip');}catch(e){d.setAttribute('data-intro','skip');}})();`;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      slogan: site.tagline,
      description: site.description,
      logo: `${site.url}/icon.svg`,
      areaServed: "IN",
      knowsAbout: [
        "Society management software",
        "Property management technology",
        "Interactive real estate websites",
        "Immersive 3D website development",
        "WebGL real estate experiences",
        "Intelligent business automation",
      ],
      ...(contactInfo.socials.length ? { sameAs: contactInfo.socials.map((s) => s.href) } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: site.language,
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${GeistSans.variable} ${GeistMono.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Intro />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd data={organizationJsonLd} />
      </body>
    </html>
  );
}
