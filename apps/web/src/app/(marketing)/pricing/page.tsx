import { PricingSection } from '@/components/marketing/pricing-section';
import { CTASection } from '@/components/marketing/cta-section';

export const metadata = {
  title: 'Pricing',
  description: 'Simple, transparent pricing for ToolStack AI. Start free, upgrade when you need more.',
};

export default function PricingPage() {
  return (
    <>
      <PricingSection />
      <CTASection />
    </>
  );
}
