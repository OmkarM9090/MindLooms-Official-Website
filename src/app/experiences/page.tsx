import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { processSteps } from "@/config/content";
import { site } from "@/config/site";

export const metadata = pageMetadata({
  title: "Immersive 3D websites for real estate",
  description:
    "Mindlooms designs and builds interactive 3D websites, virtual property tours and WebGL real estate experiences for developers and ambitious businesses — with fast, accessible fallbacks.",
  path: "/experiences",
});

const CAPABILITIES = [
  { t: "Interactive architectural models", d: "Optimised real-time 3D models of your project, explorable from any angle." },
  { t: "Virtual property tours", d: "Guided or free movement through exteriors, amenities and show spaces." },
  { t: "Cinematic scroll-based storytelling", d: "Camera moves choreographed to the page, so the story unfolds as visitors scroll." },
  { t: "Interactive property exploration", d: "Hotspots, floor and amenity views and unit information, exactly where it matters." },
  { t: "WebGL-powered experiences", d: "Purpose-built real-time graphics, used only where they add value." },
  { t: "Premium corporate websites", d: "Editorial, fast, accessible sites that present the business with authority." },
  { t: "Conversion-focused digital experiences", d: "Journeys that end in a clear next step: a visit, a brochure, a conversation." },
  { t: "Integrations and lead generation", d: "Enquiries delivered to your CRM, inbox or automation — with spam and privacy handled." },
];

const PRACTICES = [
  { t: "Static fallbacks", d: "If WebGL is unavailable, the experience degrades to a clear, illustrated version with the same content." },
  { t: "Reduced motion respected", d: "Visitors who prefer less motion get calm, readable pages — nothing essential depends on animation." },
  { t: "Designed for mid-range phones", d: "Heavy scenes are simplified or replaced on small devices. Performance is a design constraint, not an afterthought." },
  { t: "Content stays readable", d: "Essential text and calls to action live in the page, never only inside a canvas." },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Immersive 3D website development",
  serviceType: "Interactive real estate websites and WebGL experiences",
  provider: { "@id": `${site.url}/#organization` },
  areaServed: "IN",
  description:
    "Interactive architectural models, virtual property tours, cinematic scroll-based storytelling and conversion-focused web experiences for real estate developers and ambitious businesses.",
};

export default function ExperiencesPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Experiences", path: "/experiences" }])} />
      <PageHero
        eyebrow="Immersive digital experiences"
        title="Websites that people walk through."
        lead="Mindlooms creates premium interactive 3D websites for real estate developers and ambitious businesses — designed to improve how you present, explain and win interest."
      >
        <ButtonLink href="/contact?interest=immersive-3d">Discuss your project</ButtonLink>
        <ButtonLink href="/#experiences" variant="secondary" arrow={false}>
          See the concept showcase
        </ButtonLink>
      </PageHero>

      <section data-theme="white" aria-labelledby="cap-title" className="section">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow">Capabilities</p>
                <h2 id="cap-title" data-fx="lines" className="mt-5 text-h2 font-semibold">
                  Craft, engineering and a clear commercial purpose.
                </h2>
              </div>
            </div>
            <ol data-fx="stagger" className="col-span-12 lg:col-span-8">
              {CAPABILITIES.map((c, i) => (
                <li key={c.t} className="grid gap-2 border-t border-line py-6 last:border-b sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <span className="mono-label pt-1 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-h3 font-semibold">{c.t}</h3>
                    <p className="mt-2 max-w-[56ch] text-muted">{c.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="how-title" className="section">
        <div className="wrap">
          <h2 id="how-title" data-fx="lines" className="max-w-3xl text-h2 font-semibold">
            What working with us involves.
          </h2>
          <ol data-fx="cards" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((s) => (
              <li key={s.n} className="rounded-md border border-line bg-surface p-5">
                <p className="mono-label text-accent">{s.n}</p>
                <h3 className="mt-3 font-display text-h4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-theme="dark" aria-labelledby="fast-title" className="section">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p className="eyebrow">Built to work everywhere</p>
              <h2 id="fast-title" data-fx="lines" className="mt-5 text-h2 font-semibold">
                Immersive should never mean inaccessible or slow.
              </h2>
            </div>
            <ul data-fx="stagger" className="col-span-12 grid gap-x-10 lg:col-span-7 sm:grid-cols-2">
              {PRACTICES.map((p) => (
                <li key={p.t} className="border-t border-line py-6">
                  <h3 className="font-display text-h4 font-semibold">{p.t}</h3>
                  <p className="mt-2 text-[0.9375rem] text-muted">{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title="Have a project in mind?" text="Developers and businesses: tell us about the project and what visitors should do." href="/contact?interest=immersive-3d" label="Discuss your project" />
    </>
  );
}
