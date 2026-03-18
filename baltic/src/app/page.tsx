import { MainLayout } from "@/components/layout/MainLayout";
import { HeroLCP } from "@/components/sections/HeroLCP";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <MainLayout>
      <HeroLCP />
      <HeroSection />
      <AboutSection />
      <OfferSection />
      <PricingSection />
      <GallerySection />
      <ContactSection />
    </MainLayout>
  );
}
