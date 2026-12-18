import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { ProductWalkthrough } from "@/components/sections/ProductWalkthrough";
import { ImmersiveExperience } from "@/components/sections/ImmersiveExperience";
import { TechShowcase } from "@/components/sections/TechShowcase";
import { WhyMindlooms } from "@/components/sections/WhyMindlooms";
import { Process } from "@/components/sections/Process";
import { Vision } from "@/components/sections/Vision";
import { Faq } from "@/components/sections/Faq";
import { ContactSection } from "@/components/sections/ContactSection";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Mindlooms — Society management software & immersive 3D websites" },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Philosophy />
      <ProductWalkthrough />
      <ImmersiveExperience />
      <TechShowcase />
      <WhyMindlooms />
      <Process />
      <Vision />
      <Faq />
      <ContactSection />
    </>
  );
}
