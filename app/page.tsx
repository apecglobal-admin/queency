import { HeroSection } from "@/components/hero-section"
import { IntroSection } from "@/components/intro-section"
import { IngredientsSection } from "@/components/ingredients-section"
import { TimelineSection } from "@/components/timeline-section"
import { TrustBadges } from "@/components/trust-badges"
import { UsageSection } from "@/components/usage-section"
import ActivitiesSection from "@/components/activities-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { PricingSection } from "@/components/pricing-section"
import { DistributionSection } from "@/components/distribution-section"
import { Footer } from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <IntroSection />
      <IngredientsSection />
      <TimelineSection />
      <TrustBadges />
      <UsageSection />
      <ActivitiesSection />
      <TestimonialsSection />
      <FAQSection />
      <PricingSection />
      {/* <DistributionSection /> */}
      <Footer />
      <FloatingCTA />
    </main>
  )
}
