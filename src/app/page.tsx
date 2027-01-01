import { HeroSection } from "@/components/home/HeroSection";
import { AboutStatsSection } from "@/components/home/AboutStatsSection";
import { FeaturedServicesSection } from "@/components/home/FeaturedServicesSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { BlogSection } from "@/components/home/BlogSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { NewsletterCtaSection } from "@/components/home/NewsletterCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutStatsSection />
      <FeaturedServicesSection />
      <WhyChooseUsSection />
      <BlogSection />
      <FeaturedProductsSection />
      <TestimonialsSection />
      <NewsletterCtaSection />
    </>
  );
}
