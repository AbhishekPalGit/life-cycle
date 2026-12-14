import { FaqSection } from '../components/FaqSection';
import { FinalCta } from '../components/FinalCta';
import { PageBanner } from '../components/PageBanner';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function FaqPage() {
  useDocumentTitle('FAQs');

  return (
    <>
      <PageBanner
        crumb="FAQs"
        title="Frequently Asked"
        accent="Questions"
        subtitle="Everything you need to know about NFO dates, withdrawals, exit loads, minimum SIP, and equity taxation."
      />
      <FaqSection />
      <FinalCta />
    </>
  );
}
