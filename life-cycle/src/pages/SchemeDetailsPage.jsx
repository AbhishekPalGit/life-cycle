import { FactsStrip } from '../components/FactsStrip';
import { FinalCta } from '../components/FinalCta';
import { PageBanner } from '../components/PageBanner';
import { RiskometersSection } from '../components/RiskometersSection';
import { SchemeDetailsSection } from '../components/SchemeDetailsSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function SchemeDetailsPage() {
  useDocumentTitle('Scheme Details');

  return (
    <>
      <PageBanner
        crumb="Scheme details"
        title="Scheme Details &"
        accent="Riskometers"
        subtitle="Key NFO dates, minimum investment, exit load structure, benchmark composition, fund managers, and product labelling."
      />
      <div className="cream">
        <FactsStrip standalone />
      </div>
      <SchemeDetailsSection />
      <RiskometersSection />
      <FinalCta />
    </>
  );
}
