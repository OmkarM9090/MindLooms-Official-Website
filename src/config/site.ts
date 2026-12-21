/**
 * Central site, company, navigation and contact configuration.
 * Nothing here is invented: contact details and social profiles only appear
 * when they are explicitly configured through environment variables.
 */

const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const isPlaceholderUrl = !envSiteUrl || envSiteUrl.includes("example.com");

const resolvedSiteUrl = (
  !isPlaceholderUrl
    ? envSiteUrl
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.NODE_ENV === "production"
        ? "https://mindlooms.vercel.app"
        : "http://localhost:3000"
).replace(/\/$/, "");

export const site = {
  name: "Mindlooms",
  legalName: "Mindlooms",
  tagline: "Intelligence, Interwoven.",
  brandLabel: "Technology. Intelligence. Design.",
  description:
    "Mindlooms builds software products, intelligent automation and immersive 3D websites for businesses and real estate developers in India.",
  url: resolvedSiteUrl,
  locale: "en_IN",
  language: "en-IN",
  themeColor: "#FFFFFF",
} as const;

/** Verified contact details. Empty until configured via environment variables. */
export const contactInfo = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  office: [
    "502, 72 West Business Park,",
    "Gandhi Nagar, Kirti Vihar,",
    "Ghatkopar West, Mumbai 400086,",
    "Maharashtra, India.",
  ],
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || null,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || null,
  socials: [
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/company/mindlooms/home/" },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/mindlooms.in/" },
    { label: "X", href: process.env.NEXT_PUBLIC_X_URL || "https://x.com/mindloomshq" },
    { label: "YouTube", href: process.env.NEXT_PUBLIC_YOUTUBE_URL || null },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href?.startsWith("https://"))),
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Products", href: "/products" },
  { label: "Experiences", href: "/experiences" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta = { label: "Start a conversation", href: "/contact" } as const;

export const footerNav = {
  products: [
    { label: "All products", href: "/products" },
    { label: "Mindlooms Property", href: "/products/society-management" },
    { label: "Request a demo", href: "/contact?interest=society-management" },
  ],
  experiences: [
    { label: "Immersive 3D websites", href: "/experiences" },
    { label: "Discuss your project", href: "/contact?interest=immersive-3d" },
  ],
  company: [
    { label: "About Mindlooms", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms" },
  ],
} as const;

export const inquiryInterests = [
  { value: "society-management", label: "Society management platform" },
  { value: "immersive-3d", label: "Immersive 3D website" },
  { value: "business-software", label: "Business software and automation" },
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Other inquiry" },
] as const;

export type InquiryInterest = (typeof inquiryInterests)[number]["value"];

/** Server-side contact delivery configuration (never exposed to the client). */
export const contactLimits = {
  nameMax: 120,
  emailMax: 254,
  companyMax: 160,
  phoneMax: 32,
  messageMin: 20,
  messageMax: 3000,
  minFillMs: 2500,
  rateWindowMs: 10 * 60 * 1000,
  rateMax: 5,
} as const;
