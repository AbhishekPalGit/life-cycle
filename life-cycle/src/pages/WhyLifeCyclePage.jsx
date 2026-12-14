import { BigCallsComparison } from '../components/BigCallsComparison';
import { FinalCta } from '../components/FinalCta';
import { LifeStagesSection } from '../components/LifeStagesSection';
import { PageBanner } from '../components/PageBanner';
import { StartEarlySection } from '../components/StartEarlySection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function WhyLifeCyclePage() {
  useDocumentTitle('Why Life Cycle');

  return (
    <>
      <PageBanner
        crumb="Why Life Cycle"
        title="Why a"
        accent="Life Cycle Fund?"
        subtitle="See how starting early compounds your monthly surplus and why one target-year fund handles the big calls for you."
      />
      <LifeStagesSection />
      <StartEarlySection />
      <BigCallsComparison />
      <FinalCta />
    </>
  );
}
