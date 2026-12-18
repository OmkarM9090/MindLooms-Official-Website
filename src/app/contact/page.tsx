import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a conversation with Mindlooms about the society management platform, an immersive 3D website, business software and automation, or a partnership.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <div className="pt-16 lg:pt-20">
        <ContactSection heading="h1" source="/contact" />
      </div>
    </>
  );
}
