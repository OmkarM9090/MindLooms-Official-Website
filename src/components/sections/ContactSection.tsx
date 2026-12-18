import { LazyContactForm } from "@/components/forms/LazyContactForm";
import { contactInfo } from "@/config/site";

const BEGINS = [
  { n: "01", t: "You tell us", d: "What you are building, improving or imagining." },
  { n: "02", t: "We respond", d: "With questions and a sensible proposed next step." },
  { n: "03", t: "We explore together", d: "Scope, shape and sequence the work — then decide." },
];

export function ContactSection({ heading = "h2", source = "/" }: { heading?: "h1" | "h2"; source?: string }) {
  const Heading = heading;
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="wrap">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <Heading id="contact-title" data-fx="lines" className="mt-5 text-h1 font-semibold">
              Great things begin with a conversation.
            </Heading>
            <p className="lead mt-6">
              Tell us what you are building, improving or imagining. Let us explore how technology can help.
            </p>

            <ol data-fx="stagger" className="mt-12">
              {BEGINS.map((b) => (
                <li key={b.n} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line-strong py-5">
                  <span className="mono-label pt-0.5 text-accent">{b.n}</span>
                  <span>
                    <span className="block font-display text-h4 font-semibold">{b.t}</span>
                    <span className="mt-1 block text-[0.9375rem] text-muted">{b.d}</span>
                  </span>
                </li>
              ))}
              <li className="border-t border-line-strong" aria-hidden="true" />
            </ol>

            <p className="mt-8 text-[0.9375rem] text-muted">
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
            <div data-theme="white" data-fx="reveal" className="rounded-lg border border-line bg-white p-6 text-obsidian shadow-raise sm:p-8 lg:p-10">
              <LazyContactForm source={source} eager={heading === "h1"} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
