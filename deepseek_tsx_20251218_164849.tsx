import { HeroSection } from '@/components/main/hero-section'
import { FeaturesSection } from '@/components/main/features-section'
import { PricingSection } from '@/components/main/pricing-section'
import { CTA } from '@/components/main/cta'

export default function HomePage() {
  return (
    <div className="space-y-20">
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <CTA />
    </div>
  )
}