import type { ReactNode } from "react";

/** Compact hero used by dedicated routes. Entrance is handled by PageMotion via data-hero. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative bg-bg pb-16 pt-32 lg:pb-24 lg:pt-44">
      <div className="wrap">
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-9">
            <p data-hero className="eyebrow">
              {eyebrow}
            </p>
            <h1 data-hero data-hero-lines className="mt-6 text-h1 font-semibold">
              {title}
            </h1>
            <p data-hero className="lead mt-8">
              {lead}
            </p>
            {children && (
              <div data-hero className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
