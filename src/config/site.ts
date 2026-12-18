/**
 * Central site, company, navigation and contact configuration.
 * Nothing here is invented: contact details and social profiles only appear
 * when they are explicitly configured through environment variables.
 */

export const site = {
  name: "Mindlooms",
  legalName: "Mindlooms",
  tagline: "Intelligence, Interwoven.",
  brandLabel: "Technology. Intelligence. Design.",
  description:
    "Mindlooms is an India-origin technology company building intelligent software products and immersive 3D digital experiences, starting with a society management platform and interactive websites for real estate.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_IN",
  language: "en-IN",
  themeColor: "#F7F8FA",
} as const;

/** Verified contact details. Empty until configured via environment variables. */
export const contactInfo = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  socials: [
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL || null },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || null },
    { label: "X", href: process.env.NEXT_PUBLIC_X_URL || null },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href)),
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
    { label: "Society management", href: "/products/society-management" },
    { label: "Register pilot interest", href: "/contact?interest=society-management" },
  ],
  experiences: [
    { label: "Immersive 3D websites", href: "/experiences" },
    { label: "Discuss your project", href: "/contact?interest=immersive-3d" },
  ],
  company: [
    { label: "About Mindlooms", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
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
