import { Check } from "lucide-react";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { platformModules, realEstateProducts } from "@/config/content";

export const metadata = pageMetadata({
  title: "Products — Mindlooms Real Estate Suite",
  description:
    "Mindlooms Real Estate is one configurable platform with four commercial products: Mindlooms Sales, Mindlooms Develop, Mindlooms Property (flagship society management), and Mindlooms ERP.",
  path: "/products",
});

const LIFECYCLE = [
  { step: "01", label: "Project & unit master", detail: "Shared hierarchy, identity & permissions" },
  { step: "02", label: "Sales", detail: "3D showroom, CRM, reservations & bookings" },
  { step: "03", label: "Develop", detail: "Milestones, redevelopment, possession & warranty" },
  { step: "04", label: "Property", detail: "Resident app, gate security, billing & assets" },
  { step: "05", label: "ERP", detail: "GL, budgets, procurement, AP/AR & treasury" },
];

const PHILOSOPHY = [
  { t: "Four products, one platform", d: "Activate Mindlooms Sales, Develop, Property or ERP independently or together — sharing one source of truth per entity." },
  { t: "Built to be operated", d: "Products are designed around the people who run them every day — committees, managers, engineers and security staff." },
  { t: "Intelligent where it matters", d: "Automation handles routine routing, reminders and escalation. People keep the material decisions." },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])} />
      <PageHero
        eyebrow="Products · Mindlooms Real Estate"
        title="One configurable platform. Four focused products."
        lead="Mindlooms builds proprietary software products for the full real estate and community lifecycle — from property discovery and development through society operations and enterprise finance."
      >
        <ButtonLink href="#suite">Explore the 4-product suite</ButtonLink>
        <ButtonLink href="/contact?interest=society-management" variant="secondary" arrow={false}>
          Register pilot interest
        </ButtonLink>
      </PageHero>

      {/* Mindlooms Real Estate 4-Product Suite */}
      <section id="suite" data-theme="white" aria-labelledby="suite-title" className="section border-t border-line">
        <div className="wrap">
          <div className="grid-12 gap-y-6">
            <div className="col-span-12 lg:col-span-7">
              <p className="eyebrow">Mindlooms Real Estate Suite</p>
              <h2 id="suite-title" data-fx="lines" className="mt-5 text-h2 font-semibold">
                Activate what you need. Connect everything when ready.
              </h2>
            </div>
            <p className="lead col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
              A 30-home society needs only Property; a multi-project developer can run Sales, Develop, Property and ERP
              on one shared foundation.
            </p>
          </div>

          <div data-fx="stagger" className="mt-14 grid gap-6 lg:grid-cols-2">
            {realEstateProducts.map((p) => (
              <article
                key={p.name}
                className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6 shadow-raise sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="mono-label text-copper-dark">
                      {p.code} · {p.category}
                    </span>
                    <span className="mono-label rounded-xs bg-surface-2 px-2.5 py-1 text-muted">
                      {p.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-h3 font-semibold">{p.name}</h3>
                  <p className="mt-2 text-[0.9375rem] font-medium text-fg-secondary">For: {p.audience}</p>
                  <p className="mt-3 text-[1rem] leading-relaxed text-muted">{p.outcome}</p>

                  <div className="mt-6 border-t border-line pt-5">
                    <p className="mono-label text-muted">Core modules</p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {p.modules.map((m) => (
                        <li key={m} className="flex items-start gap-2 text-[0.875rem] text-fg-secondary">
                          <Check size={15} strokeWidth={1.75} className="mt-0.5 shrink-0 text-mineral" aria-hidden="true" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-line pt-5">
                  <ButtonLink href={p.href} variant={p.code === "03" ? "primary" : "secondary"}>
                    {p.ctaLabel}
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>

          {/* One Connected Lifecycle */}
          <div className="mt-14 rounded-lg border border-line bg-surface-2 p-6 sm:p-8">
            <p className="mono-label text-muted">One connected lifecycle · Shared platform foundation</p>
            <ol data-fx="stagger" className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {LIFECYCLE.map((l) => (
                <li key={l.step} className="border-t border-line-strong pt-3">
                  <span className="mono-label text-copper-dark">{l.step}</span>
                  <p className="mt-1 font-display text-[1.0625rem] font-semibold">{l.label}</p>
                  <p className="mt-1 text-[0.875rem] text-muted">{l.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Flagship Product Highlight — Mindlooms Property */}
      <section aria-labelledby="flagship" className="section border-t border-line">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-5">
              <p className="eyebrow">03 · Flagship product</p>
              <h2 id="flagship" data-fx="lines" className="mt-5 text-h2 font-semibold">
                Mindlooms Property (Society management)
              </h2>
              <p className="mono-label mt-5 inline-block rounded-xs bg-sage/60 px-2.5 py-1.5 text-mineral">
                In development · pilot interest open
              </p>
              <p className="lead mt-6">
                A connected operating ecosystem for housing societies, property managers and developers — beginning in
                Mumbai, designed to scale across India.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <ButtonLink href="/products/society-management">Explore Mindlooms Property</ButtonLink>
                <ButtonLink href="/contact?interest=society-management" variant="quiet">
                  Register pilot interest
                </ButtonLink>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:col-start-7">
              <p className="mono-label text-muted">Planned module ecosystem</p>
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

      <section data-theme="white" aria-labelledby="philosophy-products" className="section border-t border-line">
        <div className="wrap">
          <h2 id="philosophy-products" data-fx="lines" className="max-w-3xl text-h2 font-semibold">
            Product principles.
          </h2>
          <div data-fx="cards" className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
            {PHILOSOPHY.map((p) => (
              <div key={p.t} className="bg-surface p-7 lg:p-9">
                <h3 className="font-display text-h3 font-semibold">{p.t}</h3>
                <p className="mt-4 text-muted">{p.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-[64ch] text-[0.9375rem] text-muted">
            Note: Product specifications describe our planned architecture and modules. Only verified, pilot-ready
            capabilities are offered in active customer deployments.
          </p>
        </div>
      </section>

      <CtaBand title="Interested in a pilot?" text="Societies, property managers and developers can register interest today." href="/contact?interest=society-management" label="Register pilot interest" />
    </>
  );
}
