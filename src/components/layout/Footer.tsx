import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { InfiniteChromeLogo } from "@/features/infinite-chrome-footer/InfiniteChromeLogo";
import { contactInfo, footerNav, site } from "@/config/site";

function Column({ title, links }: { title: string; links: ReadonlyArray<{ label: string; href: string }> }) {
  return (
    <div>
      <h2 className="mono-label text-muted">{title}</h2>
      <ul className="mt-4 flex flex-col">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link
              href={l.href}
              className="inline-flex min-h-11 items-center text-[0.9375rem] text-fg transition-colors hover:text-accent"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer data-theme="dark" className="relative bg-bg text-fg">
      <div className="wrap pb-[max(2rem,env(safe-area-inset-bottom))] pt-16 lg:pt-24">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="mono-label text-champagne">Mumbai office</h2>
            <address className="mt-5 text-[.9375rem] leading-relaxed not-italic">
              <strong className="block">Mindlooms</strong>
              {contactInfo.office.map(line => <span className="block" key={line}>{line}</span>)}
            </address>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.office.join(" "))}`}
              className="inline-flex min-h-11 items-center gap-1 text-sm text-champagne hover:underline"
              target="_blank" rel="noopener noreferrer">
              Get directions <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-8">
            <Column title="Products" links={footerNav.products} />
            <Column title="Experiences" links={footerNav.experiences} />
            <Column title="Company" links={footerNav.company} />
            <div>
              <h2 className="mono-label text-muted">Contact</h2>
              <ul className="mt-4 flex flex-col">
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 items-center text-[0.9375rem] text-fg transition-colors hover:text-accent"
                  >
                    Send an inquiry
                  </Link>
                </li>
                {contactInfo.email && (
                  <li>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="inline-flex min-h-11 items-center break-all text-[0.9375rem] text-fg transition-colors hover:text-accent"
                    >
                      {contactInfo.email}
                    </a>
                  </li>
                )}
                {contactInfo.phone && (
                  <li><a className="inline-flex min-h-11 items-center break-all text-sm hover:text-accent"
                    href={`tel:${contactInfo.phone.replace(/[^+0-9]/g, "")}`}>{contactInfo.phone}</a></li>
                )}
                {contactInfo.whatsapp && (
                  <li><a href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}`}
                    className="inline-flex min-h-11 items-center text-sm hover:text-accent"
                    target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                )}
              </ul>
              <div className="-ml-2.5 flex flex-wrap">
                {contactInfo.socials.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Mindlooms on ${label}`}
                    className="grid size-11 place-items-center transition hover:-translate-y-0.5 hover:text-accent active:scale-95">
                    <span aria-hidden="true" className="size-6 bg-current"
                      style={{ mask: `url(/social/brand-${label.toLowerCase()}.svg) center / contain no-repeat` }} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto my-9 w-[88%] max-w-[54rem] lg:my-12 lg:w-[68%]">
          <InfiniteChromeLogo />
        </div>
        <div className="border-t border-line pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="font-display text-h4 font-medium tracking-tight">{site.tagline}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted">
              <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.legalName}. All rights
                reserved.
              </p>
              <Link href="/privacy-policy" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-fg hover:underline">
                Privacy Policy
              </Link>
              <Link href="/terms" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-fg hover:underline">
                Terms of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
