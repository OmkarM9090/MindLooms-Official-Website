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
      <div className="wrap pb-[max(2rem,env(safe-area-inset-bottom))] pt-20 lg:pt-28">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <InfiniteChromeLogo />
            <p className="mt-6 max-w-sm text-[1rem] leading-relaxed text-muted">
              Intelligent software products and immersive digital experiences, built in India for businesses that are
              evolving.
            </p>
          </div>

          <div className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8 lg:col-start-5">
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
                {contactInfo.socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-[0.9375rem] text-fg transition-colors hover:text-accent"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-line pt-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="font-display text-[clamp(1.75rem,1.2rem+2vw,3rem)] font-semibold leading-none tracking-[-0.04em]">
              {site.tagline}
            </p>
            <div className="flex flex-col gap-1 text-[0.875rem] text-muted sm:flex-row sm:items-center sm:gap-6">
              <p>
                © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.legalName}. All rights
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
