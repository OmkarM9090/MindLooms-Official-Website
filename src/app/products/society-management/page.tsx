import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { platformModules } from "@/config/content";

export const metadata = pageMetadata({
  title: "Society management software for Mumbai and India",
  description:
    "Mindlooms is building a connected society management platform: visitor and gate management, security operations, accounting, maintenance, resident communication and intelligent automation. Pilot interest is open.",
  path: "/products/society-management",
});

const ROLES = [
  { who: "Society committees", d: "See requests, dues, notices and decisions in one place, with a clear record of who decided what and when." },
  { who: "Property managers", d: "Run several communities with consistent workflows, vendor tracking and committee-ready reporting." },
  { who: "Real estate developers", d: "Carry a project from handover into day-to-day management, including redevelopment projects and new societies." },
  { who: "Security staff", d: "Guided visitor and gate workflows, alerts and incident records that replace paper registers and phone calls." },
  { who: "Residents", d: "Raise a request, approve a visitor, pay dues and read notices from one app — and see what happened next." },
];

export default function SocietyManagementPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Society management", path: "/products/society-management" },
        ])}
      />
      <PageHero
        eyebrow="Products · Society management"
        title="Housing society management, as one connected system."
        lead="Visitors, security, accounts, maintenance and resident communication — connected, automated and designed for how communities actually run."
      >
        <ButtonLink href="/contact?interest=society-management">Register pilot interest</ButtonLink>
        <ButtonLink href="/#platform" variant="secondary" arrow={false}>
          See the concept walkthrough
        </ButtonLink>
      </PageHero>

      <section aria-label="Product status" className="pb-16 lg:pb-24">
        <div className="wrap">
          <div className="flex gap-4 rounded-md border border-warning/40 bg-warning-bg p-5 text-warning lg:max-w-3xl">
            <p className="text-[0.9375rem] text-obsidian">
              <strong className="font-semibold text-warning">Status: in development.</strong> The platform is not live
              software yet. The modules below describe the planned ecosystem, and any interface shown on this site is a
              concept visualization with sample data. We are collecting pilot interest from societies, managers and
              developers.
            </p>
          </div>
        </div>
      </section>

      <section data-theme="white" aria-labelledby="modules-title" className="section">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow">Planned ecosystem</p>
                <h2 id="modules-title" data-fx="lines" className="mt-5 text-h2 font-semibold">
                  Nine connected modules, one source of truth.
                </h2>
                <p className="lead mt-5 text-[1.0625rem]">
                  Modules share one record of residents, units, visitors and money — so an event in one place updates
                  everything it should.
                </p>
              </div>
            </div>
            <ol data-fx="stagger" className="col-span-12 lg:col-span-8">
              {platformModules.map((m, i) => (
                <li key={m.name} className="grid gap-2 border-t border-line py-6 last:border-b sm:grid-cols-[3rem_1fr_auto] sm:gap-6">
                  <span className="mono-label pt-1 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-h4 font-semibold">{m.name}</h3>
                    <p className="mt-1.5 max-w-[56ch] text-[0.9375rem] text-muted">{m.text}</p>
                  </div>
                  <span className="mono-label text-muted sm:pt-1">Planned</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="roles-title" className="section">
        <div className="wrap">
          <h2 id="roles-title" data-fx="lines" className="max-w-3xl text-h2 font-semibold">
            Practical benefits for everyone in the community.
          </h2>
          <div data-fx="stagger" className="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
            {ROLES.map((r) => (
              <div key={r.who} className="border-t border-line-strong py-6">
                <h3 className="font-display text-h4 font-semibold">{r.who}</h3>
                <p className="mt-3 text-[0.9375rem] text-muted">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-theme="white" aria-labelledby="market-title" className="section">
        <div className="wrap">
          <div className="grid-12 gap-y-8">
            <div className="col-span-12 lg:col-span-5">
              <p className="eyebrow">Where we start</p>
              <h2 id="market-title" data-fx="lines" className="mt-5 text-h2 font-semibold">
                Mumbai first. Then across India.
              </h2>
            </div>
            <div className="col-span-12 space-y-5 lg:col-span-6 lg:col-start-7">
              <p className="measure text-[1.0625rem] text-muted">
                Our initial market is Mumbai — its residential societies, property managers, real estate developers and
                redevelopment projects — where the needs of dense, long-established communities are most demanding.
              </p>
              <p className="measure text-[1.0625rem] text-muted">
                Hardware and access-control integrations (gates, barriers, intercoms) are part of the plan, and will be
                announced as they are ready. A pilot is a chance to shape how the platform handles your community.
              </p>
              <div className="pt-3">
                <ButtonLink href="/contact?interest=society-management">Register pilot interest</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Shape the platform with us." text="Tell us about your society, portfolio or project." href="/contact?interest=society-management" label="Register pilot interest" />
    </>
  );
}
