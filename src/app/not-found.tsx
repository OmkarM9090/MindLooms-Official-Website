import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-bg pb-20 pt-32">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1 className="mt-6 max-w-3xl text-h1 font-semibold">This thread doesn&rsquo;t lead anywhere.</h1>
        <p className="lead mt-6">The page you are looking for has moved or never existed. These will get you back on track.</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="quiet">
            Start a conversation
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
