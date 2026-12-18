import { ButtonLink } from "@/components/ui/Button";

export function CtaBand({
  title = "Great things begin with a conversation.",
  text = "Tell us what you are building, improving or imagining.",
  href = "/contact",
  label = "Start a conversation",
}: {
  title?: string;
  text?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section data-theme="dark" aria-label="Contact" className="section">
      <div className="wrap">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <h2 data-fx="lines" className="text-h2 font-semibold">
              {title}
            </h2>
            <p className="lead mt-5">{text}</p>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:justify-self-end">
            <ButtonLink href={href}>{label}</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
