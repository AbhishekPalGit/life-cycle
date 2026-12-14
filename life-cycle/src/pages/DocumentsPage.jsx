import { useSearchParams, Link } from 'react-router-dom';
import { PageBanner } from '../components/PageBanner';
import { Reveal } from '../components/Reveal';
import { SCHEME_DOCUMENTS } from '../data/fundData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function DocumentsPage() {
  useDocumentTitle('Scheme Documents');
  const [searchParams] = useSearchParams();
  const highlightedType = searchParams.get('type');

  return (
    <>
      <PageBanner
        crumb="Scheme Documents"
        title="Scheme"
        accent="Documents"
        subtitle="Review the statutory filings and investor presentation for JioBlackRock Life Cycle Fund 2056 before investing."
      />
      <section className="cream">
        <Reveal>
          <span className="tag">Downloads &amp; Disclosures</span>
          <h2>
            Read all scheme related <em>documents carefully</em>
          </h2>
          <p className="sub">
            Connect your final PDF URLs here once statutory documents are published for the 9–23
            December 2026 NFO window.
          </p>

          <div className="grid g3">
            {SCHEME_DOCUMENTS.map((doc) => {
              const isHighlighted = highlightedType === doc.id;
              return (
                <div
                  className="card doc-card"
                  key={doc.id}
                  style={
                    isHighlighted
                      ? { border: '2px solid var(--purple)', boxShadow: '0 12px 30px rgba(92,15,184,.14)' }
                      : undefined
                  }
                >
                  <div>
                    <span className="tag">{doc.tag}</span>
                    <h3>{doc.title}</h3>
                    <p style={{ marginTop: 10 }}>{doc.summary}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: 12.5, color: '#777', marginBottom: 14 }}>{doc.meta}</p>
                    <Link className="btn btn-purple" to="/scheme-details">
                      View Key Details →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="note">
            Mutual Fund investments are subject to market risks, read all scheme related documents
            carefully. Jio BlackRock Mutual Fund, SEBI Registration No. MF/085/25/11.
          </p>
        </Reveal>
      </section>
    </>
  );
}
