import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { platformModules } from "@/config/content";

export const metadata = pageMetadata({
  title: "Mindlooms Property — Society management software for Mumbai and India",
  description:
    "Mindlooms Property is a connected housing society management platform: visitor and gate management, security operations, accounting, maintenance, resident communication and intelligent automation.",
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
        eyebrow="Products · Mindlooms Property"
        title="Housing society management, as one connected system."
        lead="Manage visitors, security, accounts, maintenance and resident communication through one intelligent platform designed for modern residential communities."
      >
        <ButtonLink href="/contact?interest=society-management">Request a demo</ButtonLink>
        <ButtonLink href="/#platform" variant="secondary" arrow={false}>
          Explore the preview
        </ButtonLink>
      </PageHero>

      <section data-theme="white" aria-labelledby="modules-title" className="section border-t border-line">
        <div className="wrap">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <p className="eyebrow">Platform capabilities</p>
                <h2 id="modules-title" data-fx="lines" className="mt-5 text-h2 font-semibold">
                  Nine connected modules, one source of truth.
                </h2>
                <p className="lead mt-5 text-[1.0625rem]">
                  Modules share one record of residents, units, visitors and money so an event in one place updates
                  everything it should.
                </p>
              </div>
            </div>
            <ol data-fx="stagger" className="col-span-12 lg:col-span-8">
              {platformModules.map((m, i) => (
                <li key={m.name} className="grid gap-2 border-t border-line py-6 last:border-b sm:grid-cols-[3rem_1fr] sm:gap-6">
                  <span className="mono-label pt-1 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-h4 font-semibold">{m.name}</h3>
                    <p className="mt-1.5 max-w-[56ch] text-[0.9375rem] text-muted">{m.text}</p>
                  </div>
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
                Our initial market is Mumbai, serving residential societies, property managers, real estate developers and
                redevelopment projects where the needs of dense, long-established communities are most demanding.
              </p>
              <p className="measure text-[1.0625rem] text-muted">
                Mindlooms Property is available for product demonstrations and guided onboarding, including hardware and
                access-control integrations tailored to your community.
              </p>
              <div className="pt-3">
                <ButtonLink href="/contact?interest=society-management">Request a demo</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="See Mindlooms Property in action." text="Tell us about your society, portfolio or project to schedule a walkthrough." href="/contact?interest=society-management" label="Request a demo" />
    </>
  );
}
