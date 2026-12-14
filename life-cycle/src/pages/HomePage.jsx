import { AssetRolesSection } from '../components/AssetRolesSection';
import { BigCallsComparison } from '../components/BigCallsComparison';
import { BlackRockExpertiseSection } from '../components/BlackRockExpertiseSection';
import { FactsStrip } from '../components/FactsStrip';
import { FaqSection } from '../components/FaqSection';
import { FinalCta } from '../components/FinalCta';
import { GlidePathSection } from '../components/GlidePathSection';
import { HeroSection } from '../components/HeroSection';
import { InvestmentProcessSection } from '../components/InvestmentProcessSection';
import { LifeStagesSection } from '../components/LifeStagesSection';
import { RiskometersSection } from '../components/RiskometersSection';
import { SchemeDetailsSection } from '../components/SchemeDetailsSection';
import { StartEarlySection } from '../components/StartEarlySection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle('');

  return (
    <>
      <HeroSection ctaTo="/glide-path" ctaLabel="See how it works" />
      <FactsStrip />
      <LifeStagesSection />
      <StartEarlySection />
      <BigCallsComparison />
      <GlidePathSection />
      <AssetRolesSection />
      <InvestmentProcessSection />
      <BlackRockExpertiseSection />
      <SchemeDetailsSection />
      <RiskometersSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}
