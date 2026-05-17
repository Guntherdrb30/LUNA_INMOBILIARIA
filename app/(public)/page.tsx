
import { AiSearchHero } from '@/components/home/AiSearchHero'
import { FeaturedProperties } from '@/components/home/FeaturedProperties'
import { PricingDualSection } from '@/components/home/PricingDualSection'
import { OwnerCtaSection } from '@/components/home/OwnerCtaSection'
import { VerifiedSection } from '@/components/home/VerifiedSection'
import { ThreeDTourSection } from '@/components/home/ThreeDTourSection'

export default function HomePage() {
  return (
    <div className="page-shell space-y-16 py-10">
      <AiSearchHero />
      <VerifiedSection />
      <FeaturedProperties />
      <ThreeDTourSection />
      <PricingDualSection />
      <OwnerCtaSection />
    </div>
  )
}
