import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { platformModules } from "@/config/content";

export const metadata = pageMetadata({
  title: "Products",
  description:
    "Proprietary software products from Mindlooms, starting with a society management platform for housing societies, property managers and real estate developers in Mumbai and across India.",
  path: "/products",
});

const PHILOSOPHY = [
  { t: "Built to be operated", d: "Products are designed around the people who run them every day — committees, managers, security staff — not around a feature list." },
  { t: "Intelligent where it matters", d: "Automation handles routine routing, reminders and escalation. People keep the decisions." },
  { t: "Maintained for the long term", d: "We build products we intend to keep improving, with architecture that scales from one community to many." },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])} />
      <PageHero
        eyebrow="Products"
        title="Software products built to run real businesses."
        lead="Mindlooms builds proprietary products and keeps them alive. Our first flagship is a society management platform for residential communities and the people who manage them."
      />

      <section data-theme="white" aria-labelledby="flagship" className="section">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p className="eyebrow">01 · Flagship product</p>
              <h2 id="flagship" data-fx="lines" className="mt-5 text-h2 font-semibold">
                Society management platform
              </h2>
              <p className="mono-label mt-5 inline-block rounded-xs bg-warning-bg px-2.5 py-1.5 text-warning">
                In development · pilot interest open
              </p>
              <p className="lead mt-6">
                A connected operating ecosystem for housing societies, property managers and developers — beginning in
                Mumbai, designed to scale across India.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <ButtonLink href="/products/society-management">Explore the platform</ButtonLink>
                <ButtonLink href="/contact?interest=society-management" variant="quiet">
                  Register pilot interest
                </ButtonLink>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <p className="mono-label text-muted">Planned ecosystem</p>
              <ul data-fx="stagger" className="mt-4">
                {platformModules.map((m) => (
                  <li key={m.name} className="flex items-baseline justify-between gap-4 border-t border-line py-3.5 last:border-b">
                    <span className="font-display text-[1.0625rem] font-medium tracking-[-0.015em]">{m.name}</span>
                    <span className="mono-label shrink-0 text-muted">Planned</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="philosophy-products" className="section">
        <div className="wrap">
          <h2 id="philosophy-products" data-fx="lines" className="max-w-3xl text-h2 font-semibold">
            How we think about products.
          </h2>
          <div data-fx="cards" className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
            {PHILOSOPHY.map((p) => (
              <div key={p.t} className="bg-surface p-7 lg:p-9">
                <h3 className="font-display text-h3 font-semibold">{p.t}</h3>
                <p className="mt-4 text-muted">{p.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-[60ch] text-muted">
            More products will be announced when they can be shown honestly — with their real status.
          </p>
        </div>
      </section>

      <CtaBand title="Interested in a pilot?" text="Societies, property managers and developers can register interest today." href="/contact?interest=society-management" label="Register pilot interest" />
    </>
  );
}
