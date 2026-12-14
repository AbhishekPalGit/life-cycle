import { AssetRolesSection } from '../components/AssetRolesSection';
import { BlackRockExpertiseSection } from '../components/BlackRockExpertiseSection';
import { FinalCta } from '../components/FinalCta';
import { InvestmentProcessSection } from '../components/InvestmentProcessSection';
import { PageBanner } from '../components/PageBanner';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutFundPage() {
  useDocumentTitle('About the Fund');

  return (
    <>
      <PageBanner
        crumb="About the fund"
        title="About"
        accent="Life Cycle Fund 2056"
        subtitle="Understand the role of every asset class, our three-step investment process, and BlackRock’s global target-date experience."
      />
      <AssetRolesSection />
      <InvestmentProcessSection />
      <BlackRockExpertiseSection />
      <FinalCta />
    </>
  );
}
