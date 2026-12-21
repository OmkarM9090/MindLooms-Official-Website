import { LazyContactForm } from "./LazyContactForm";
import { FaqAccordion } from "./FaqAccordion";
import { MeetingPortal } from "@/features/meeting-portal/MeetingPortal";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/config/content";
import { contactInfo } from "@/config/site";

const BEGINS = [
  { n: "01", t: "You tell us", d: "What you are building, improving or imagining." },
  { n: "02", t: "We respond", d: "With questions and a sensible proposed next step." },
  { n: "03", t: "We explore together", d: "Scope, shape and sequence the work, then decide." },
];

export function ContactSection({
  heading = "h2",
  source = "/",
  showFaq = true,
}: {
  heading?: "h1" | "h2";
  source?: string;
  showFaq?: boolean;
}) {
  const Heading = heading;
  const faqJsonLd = showFaq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-line">
      <div className="wrap">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <Heading id="contact-title" data-fx="lines" className="mt-5 text-h1 font-semibold">
              What would you like to build?
            </Heading>
            <p className="lead mt-6">
              Request a product demo, discuss a 3D website or tell us about a process you want to improve.
            </p>

            <ol data-fx="stagger" className="mt-10">
              {BEGINS.map((b) => (
                <li key={b.n} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line-strong py-4">
                  <span className="mono-label pt-0.5 text-accent">{b.n}</span>
                  <span>
                    <span className="block font-display text-h4 font-semibold">{b.t}</span>
                    <span className="mt-1 block text-[0.9375rem] text-muted">{b.d}</span>
                  </span>
                </li>
              ))}
              <li className="border-t border-line-strong" aria-hidden="true" />
            </ol>

            <p className="mt-6 text-[0.9375rem] text-muted">
              Real estate developer or housing society? Choose the matching area of interest and we will route your
              message to the right conversation.
              {contactInfo.email && (
                <>
                  {" "}
                  Prefer email?{" "}
                  <a className="link-underline text-fg" href={`mailto:${contactInfo.email}`}>
                    {contactInfo.email}
                  </a>
                  .
                </>
              )}
            </p>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <MeetingPortal calendar={Boolean((process.env.CAL_API_KEY && process.env.CAL_EVENT_TYPE_ID) || process.env.NEXT_PUBLIC_BOOKING_URL?.startsWith("https://"))} />
            <div data-theme="white" data-fx="reveal" className="rounded-lg border border-line bg-white p-6 text-ink shadow-raise sm:p-8 lg:p-10">
              <LazyContactForm source={source} eager={heading === "h1"} />
            </div>
          </div>
        </div>

        {showFaq && (
          <div id="faq" className="mt-20 border-t border-line pt-14 lg:mt-24 lg:pt-16">
            <div className="grid-12 gap-y-8">
              <div className="col-span-12 lg:col-span-4">
                <p className="eyebrow">Questions</p>
                <h3 className="mt-4 font-display text-h2 font-semibold">Answered plainly.</h3>
                <p className="mt-3 text-[0.9375rem] text-muted">
                  Honest answers about what we build, pilot availability and how to start.
                </p>
              </div>
              <div className="col-span-12 lg:col-span-8">
                <FaqAccordion items={faqs} />
              </div>
            </div>
          </div>
        )}
      </div>
      {faqJsonLd && <JsonLd data={faqJsonLd} />}
    </section>
  );
}
