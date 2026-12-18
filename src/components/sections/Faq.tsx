import { FaqList } from "@/components/sections/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/config/content";

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="wrap">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow">Questions</p>
              <h2 id="faq-title" data-fx="lines" className="mt-5 text-h2 font-semibold">
                Answered plainly.
              </h2>
              <p className="lead mt-5 text-[1.0625rem]">
                Honest answers about what we build, what is available today and how to start.
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={faqs} />
          </div>
        </div>
      </div>
      <JsonLd data={jsonLd} />
    </section>
  );
}
