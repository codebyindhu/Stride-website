import { HeroSection } from "@/components/hero-section";
import { CategoriesSection } from "@/components/categories-section";
import { WhyChooseUs } from "@/components/why-choose-us";
import { CTABanner } from "@/components/cta-banner";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FAQSection } from "@/components/faq-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <FAQSection />
      <CTABanner />
    </>
  );
}
