import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { Vision } from "@/components/sections/Vision";
import { WhyMindlooms } from "@/features/why-mindlooms/WhyMindlooms";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Mindlooms is an India-origin technology, AI and creative innovation company building scalable software products, intelligent automation and premium digital experiences.",
  path: "/about",
});

const OFFERINGS = [
  {
    n: "01",
    t: "Society management platform",
    d: "Our first proprietary product — a connected platform for housing societies, property managers and developers. In development, with pilot interest open.",
  },
  {
    n: "02",
    t: "Immersive digital experiences",
    d: "Premium interactive 3D websites and conversion-focused digital experiences for real estate developers and ambitious businesses.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="About Mindlooms"
        title="Engineering, intelligence and design — woven together."
        lead="Mindlooms is an India-origin technology, AI and creative innovation company. We solve real business problems through engineering, design and technology, rather than simply selling development hours."
      />

      <section data-theme="white" aria-labelledby="name-title" className="section">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p className="eyebrow">The name</p>
              <h2 id="name-title" data-fx="lines" className="mt-5 text-h2 font-semibold">
                Mind + loom.
              </h2>
            </div>
            <div className="col-span-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:col-span-7">
              <div className="bg-surface p-7 lg:p-9">
                <p className="mono-label text-accent">Mind</p>
                <p className="mt-4 text-[1.0625rem] text-fg/85">Intelligence, engineering, ideas and innovation.</p>
              </div>
              <div className="bg-surface p-7 lg:p-9">
                <p className="mono-label text-accent">Loom</p>
                <p className="mt-4 text-[1.0625rem] text-fg/85">
                  Interconnection and craftsmanship — weaving technology, design and business into something coherent.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="today-title" className="section">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p className="eyebrow">What we do today</p>
              <h2 id="today-title" data-fx="lines" className="mt-5 text-h2 font-semibold">
                Two offerings, one way of working.
              </h2>
              <p className="lead mt-5 text-[1.0625rem]">
                We pair premium technology and creative work with proprietary products we intend to run for the long
                term. We are an early company, and we would rather show you honest status than borrowed credibility.
              </p>
            </div>
            <ol data-fx="stagger" className="col-span-12 lg:col-span-7">
              {OFFERINGS.map((o) => (
                <li key={o.n} className="grid gap-3 border-t border-line-strong py-8 last:border-b sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <span className="mono-label pt-2 text-muted">{o.n}</span>
                  <div>
                    <h3 className="font-display text-h3 font-semibold">{o.t}</h3>
                    <p className="mt-3 max-w-[54ch] text-muted">{o.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <WhyMindlooms />
      <Vision />
      <CtaBand />
    </>
  );
}
