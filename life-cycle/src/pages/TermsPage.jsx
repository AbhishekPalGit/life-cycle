import { Link } from 'react-router-dom';
import { PageBanner } from '../components/PageBanner';
import { Reveal } from '../components/Reveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function TermsPage() {
  useDocumentTitle('Terms & Conditions');

  return (
    <>
      <PageBanner
        crumb="Terms & Conditions"
        title="Terms &"
        accent="Conditions"
        subtitle="Important regulatory disclosures, communication consent, and NFO investment terms for JioBlackRock Life Cycle Fund 2056."
      />
      <section className="cream">
        <Reveal>
          <div className="card terms-list">
            <div>
              <h3>1. Communication Authorisation</h3>
              <p>
                By submitting your PAN, name, email ID, or mobile number on this NFO portal, you
                authorise JioBlackRock Asset Management Private Limited and its representatives to
                contact you via call, SMS, email, or WhatsApp regarding JioBlackRock Life Cycle Fund
                2056 and related investor services.
              </p>
            </div>
            <div>
              <h3>2. PAN &amp; KYC Verification</h3>
              <p>
                A valid 10-character Permanent Account Number (PAN) is mandatory for mutual fund
                investments in India. Verification steps shown in this application currently run in
                demo mode (sample existing PANs: <code>ABCDE1234F</code> and{' '}
                <code>AAAPL1234C</code>) and are structured for direct API integration.
              </p>
            </div>
            <div>
              <h3>3. Scheme Suitability &amp; Risk Disclosure</h3>
              <p>
                JioBlackRock Life Cycle Fund 2056 is an open-ended fund with attributes of
                pre-determined maturity and glide path for goal-based investing. Investors should
                consult their financial advisers if in doubt about whether the product is suitable
                for them.
              </p>
            </div>
            <div>
              <h3>4. Regulatory Information</h3>
              <p>
                Jio BlackRock Mutual Fund · SEBI Registration No. MF/085/25/11. Mutual Fund
                investments are subject to market risks, read all scheme related documents
                carefully.
              </p>
            </div>
            <div style={{ marginTop: 8 }}>
              <Link className="btn btn-gold" to="/invest">
                Back to NFO Investment Form →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
