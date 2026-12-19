import type { Metadata } from "next";
import { Hero } from "@/features/hero/Hero";
import { ProductWalkthrough } from "@/features/society-management/ProductWalkthrough";
import { ImmersiveExperience } from "@/features/immersive-experiences/ImmersiveExperience";
import { WhyMindlooms } from "@/features/why-mindlooms/WhyMindlooms";
import { Process } from "@/features/working-process/Process";
import { ContactSection } from "@/features/contact/ContactSection";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Mindlooms — Society management software & immersive 3D websites" },
  description: site.description,
  alternates: { canonical: "/" },
};

/**
 * Homepage — 7 primary areas:
 * 1. Hero
 * 2. Society Management SaaS (protected)
 * 3. Immersive 3D Experiences (protected)
 * 4. Why Mindlooms (consolidated)
 * 5. How We Work (compact 3-stage process)
 * 6. Contact + Compact FAQ
 * 7. Footer (rendered by RootLayout)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductWalkthrough />
      <ImmersiveExperience />
      <WhyMindlooms />
      <Process />
      <ContactSection />
    </>
  );
}
