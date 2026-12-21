import Link from "next/link";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { contactInfo, contactLimits } from "@/config/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How the Mindlooms website handles personal data, browser storage, security controls, and your privacy rights.",
  path: "/privacy-policy",
});

const SECTIONS = [
  {
    h: "1. Website operator & contact",
    body: [
      "This website is operated by Mindlooms. For privacy questions, access requests, corrections or erasure requests, please reach us through our Contact page.",
      contactInfo.email
        ? `You may also contact us directly at ${contactInfo.email}.`
        : "Direct email and formal registered entity details are maintained on the Contact page once configured.",
    ],
  },
  {
    h: "2. Personal information we collect",
    body: [
      "The inquiry form collects your full name, email address, selected area of interest and message, plus an optional company or society name and phone number.",
      "If you request a discovery call, we use your name, email, selected time or preference, timezone and any optional note to arrange it. When live scheduling is enabled, we share these details with Cal.com to process the booking. External calendar links open the provider’s own site.",
      "To prevent automated spam, the form also checks a hidden anti-spam field and the time taken to complete the form. These checks are used solely to filter automated submissions and are not stored as personal profiles.",
    ],
  },
  {
    h: "3. Purpose & basis of processing",
    body: [
      "We process your inquiry details solely to review and respond to your message, schedule requested product demonstrations, and manage the resulting business communication.",
      "Submitting an inquiry does not subscribe you to marketing newsletters, and we do not sell or rent personal data to third parties.",
    ],
  },
  {
    h: "4. Security, rate limiting & hosting",
    body: [
      "Form submissions are transmitted over HTTPS, validated on the server, and delivered via our configured server-side delivery provider. Provider credentials remain strictly on the server.",
      `To protect the service from abuse, our server temporarily holds your IP address in memory to enforce rate limits (up to ${contactLimits.rateMax} requests per ${contactLimits.rateWindowMs / 60000} minutes). It is not persisted to our database or marketing logs.`,
    ],
  },
  {
    h: "5. Cookies & browser storage",
    body: [
      "This website does not load third-party analytics scripts, advertising trackers, or tracking pixels, and does not set non-essential tracking cookies. All fonts are self-hosted.",
      "Your browser tab stores one strictly functional sessionStorage key (ml-intro) so the opening brand animation plays once per tab session rather than repeating on internal navigation.",
    ],
  },
  {
    h: "6. Retention & your privacy rights",
    body: [
      "Inquiry records are retained only as long as reasonably necessary to respond to your request or maintain active business correspondence.",
      "Subject to applicable law (including the Digital Personal Data Protection Act, 2023 and GDPR where applicable), you may request access to, correction of, or deletion of personal data you have submitted through this site.",
    ],
  },
  {
    h: "7. Policy updates",
    body: [
      "We may update this Privacy Policy as the website, hosting environment, or applicable legal requirements evolve. Changes take effect when published on this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }])} />
      <section className="bg-bg pb-24 pt-32 lg:pb-32 lg:pt-44">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p data-hero className="eyebrow">
                Legal · Privacy
              </p>
              <h1 data-hero data-hero-lines className="mt-6 text-h1 font-semibold">
                Privacy Policy.
              </h1>
              <p data-hero className="lead mt-6">
                How this website handles inquiry data, browser storage and security controls.
              </p>
              <p data-hero className="mt-8 rounded-sm border border-line bg-surface p-4 text-[0.9375rem] text-muted">
                <strong className="font-semibold text-fg">Owner review note:</strong> This notice reflects the
                website&rsquo;s current technical behaviour. Formal legal entity name, registered address, retention
                schedule and grievance officer details should be confirmed by the business owner before commercial
                publication.
              </p>
              <p data-hero className="mt-4 text-[0.875rem] text-muted">
                Also see our{" "}
                <Link href="/terms" className="link-underline text-fg">
                  Terms of Use
                </Link>
                .
              </p>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              {SECTIONS.map((s) => (
                <section key={s.h} className="border-t border-line-strong py-8 first:border-t-0 first:pt-0">
                  <h2 className="font-display text-h3 font-semibold">{s.h}</h2>
                  <div className="mt-4 space-y-4">
                    {s.body.map((p) => (
                      <p key={p} className="measure text-muted">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
