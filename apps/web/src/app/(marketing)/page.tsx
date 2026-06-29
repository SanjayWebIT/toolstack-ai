import { HeroSection } from '@/components/marketing/hero-section';
import { FeaturesSection } from '@/components/marketing/features-section';
import { ToolsShowcase } from '@/components/marketing/tools-showcase';
import { PricingSection } from '@/components/marketing/pricing-section';
import { CTASection } from '@/components/marketing/cta-section';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ToolsShowcase />
      <FeaturesSection />
      <PricingSection />
      <CTASection />
    </>
  );
}
