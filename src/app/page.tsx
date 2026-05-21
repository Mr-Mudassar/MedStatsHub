import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { StatsCounter } from "@/components/sections/StatsCounter";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SpecialtiesGrid } from "@/components/sections/SpecialtiesGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQPreview } from "@/components/sections/FAQPreview";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <StatsCounter />
      <WhyChooseUs />
      <HowItWorks />
      <SpecialtiesGrid />
      <Testimonials />
      <FAQPreview />
      <BlogPreview />
      <CTASection />
    </>
  );
}
