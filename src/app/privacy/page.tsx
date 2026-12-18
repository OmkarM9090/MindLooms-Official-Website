import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { contactLimits } from "@/config/site";

export const metadata = pageMetadata({
  title: "Privacy",
  description:
    "How the Mindlooms website handles personal data: what the inquiry form collects, why, how it is protected, and what this site does not do.",
  path: "/privacy",
});

const SECTIONS = [
  {
    h: "What we collect",
    body: [
      "Only what you choose to send through the inquiry form: your name, email address, area of interest and message — plus, optionally, a company or society name and a phone number.",
      "We also use a hidden anti-spam field and the time taken to complete the form. These help us discard automated submissions and are not stored with your inquiry.",
    ],
  },
  {
    h: "Why we collect it",
    body: ["To read and respond to your inquiry, and to manage the conversation that follows. We do not use it for anything unrelated, and we do not sell it."],
  },
  {
    h: "How it is handled",
    body: [
      "The form is sent over an encrypted connection to our server, validated, and delivered through the delivery service the site is configured with. Credentials for that service stay on the server and are never exposed in the browser.",
      `To limit abuse, our server briefly keeps your IP address in memory to count requests (up to ${contactLimits.rateMax} per ${contactLimits.rateWindowMs / 60000} minutes). It is not written to our database or logs.`,
      "We avoid logging the content of inquiries.",
    ],
  },
  {
    h: "What this site does not do",
    body: [
      "No advertising trackers, no session recording and no third-party analytics scripts are loaded by default. Fonts are served from our own domain. The site does not set tracking cookies. Your browser tab stores one small value so the brand introduction plays only once per session.",
    ],
  },
  {
    h: "Your choices",
    body: ["You can ask us to access, correct or delete the information you sent. Use the contact form and mention that it is a privacy request."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <section className="bg-bg pb-24 pt-32 lg:pb-32 lg:pt-44">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p data-hero className="eyebrow">
                Privacy
              </p>
              <h1 data-hero data-hero-lines className="mt-6 text-h1 font-semibold">
                Privacy notice.
              </h1>
              <p data-hero className="lead mt-6">
                A plain-language description of how this website handles personal data today.
              </p>
              <p data-hero className="mt-8 rounded-sm border border-warning/40 bg-warning-bg p-4 text-[0.9375rem] text-obsidian">
                <strong className="font-semibold text-warning">Review pending.</strong> This notice describes the
                site&rsquo;s current behaviour. Legal entity details and any jurisdiction-specific wording will be added
                after a formal legal review.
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
