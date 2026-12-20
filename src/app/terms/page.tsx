import Link from "next/link";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "Terms governing use of the Mindlooms marketing website, demonstration previews, and intellectual property.",
  path: "/terms",
});

const SECTIONS = [
  {
    h: "1. Website use",
    body: [
      "These Terms of Use govern your access to and use of the Mindlooms website. By accessing this site, you agree to use it only for lawful informational and business inquiry purposes.",
    ],
  },
  {
    h: "2. Intellectual property",
    body: [
      "All Mindlooms brand marks, logos, visual designs, 3D scenes, text, graphics and source code on this website are the intellectual property of Mindlooms or its licensors. You may not reproduce, redistribute or commercially exploit them without prior written permission.",
    ],
  },
  {
    h: "3. Demonstration & sample content",
    body: [
      "Interactive product previews (including Mindlooms Property sample dashboards) and architectural 3D showcases on this website use fictional or sample data to illustrate platform capabilities. They do not represent live customer deployments or binding real estate offers.",
    ],
  },
  {
    h: "4. Acceptable use",
    body: [
      "You must not attempt to bypass rate limits, probe or disrupt server endpoints, submit automated spam through the inquiry form, or interfere with the normal operation of the website.",
    ],
  },
  {
    h: "5. Website information vs. commercial agreements",
    body: [
      "Information on this marketing website is provided for general overview purposes. Accessing this site or submitting an inquiry does not create a client contract, software license or paid service agreement. Any Mindlooms software subscription or custom engineering engagement is governed by a separate written agreement.",
    ],
  },
  {
    h: "6. Third-party links",
    body: [
      "Where this website links to external sites or services, Mindlooms is not responsible for the content, availability or privacy practices of those third-party websites.",
    ],
  },
  {
    h: "7. Contact & updates",
    body: [
      "Questions regarding these Terms of Use may be sent through our Contact page. We may update these terms from time to time by publishing the revised version on this page.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Terms of Use", path: "/terms" }])} />
      <section className="bg-bg pb-24 pt-32 lg:pb-32 lg:pt-44">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p data-hero className="eyebrow">
                Legal · Terms
              </p>
              <h1 data-hero data-hero-lines className="mt-6 text-h1 font-semibold">
                Terms of Use.
              </h1>
              <p data-hero className="lead mt-6">
                Terms governing use of this website and its interactive product previews.
              </p>
              <p data-hero className="mt-8 rounded-sm border border-line bg-surface p-4 text-[0.9375rem] text-muted">
                <strong className="font-semibold text-fg">Owner review note:</strong> Governing law, jurisdiction and
                formal legal entity details should be confirmed by the business owner before commercial publication.
              </p>
              <p data-hero className="mt-4 text-[0.875rem] text-muted">
                See also our{" "}
                <Link href="/privacy-policy" className="link-underline text-fg">
                  Privacy Policy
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
