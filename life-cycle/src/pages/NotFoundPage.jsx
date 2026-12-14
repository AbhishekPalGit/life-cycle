import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <section className="cream" style={{ textAlign: 'center', padding: '110px 0' }}>
      <div className="wrap">
        <span className="tag">404 · Route not found</span>
        <h2>
          We couldn&apos;t find <em>that page</em>
        </h2>
        <p className="sub" style={{ margin: '12px auto 30px' }}>
          The page you requested does not exist. Explore JioBlackRock Life Cycle Fund 2056 from the
          home page or jump directly to the NFO form.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
          <Link className="btn btn-purple" to="/">
            Go to Home
          </Link>
          <Link className="btn btn-gold" to="/invest">
            Invest in NFO →
          </Link>
        </div>
      </div>
    </section>
  );
}
