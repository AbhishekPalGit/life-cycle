import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function StickyNfoBar() {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname === '/invest') return null;

  return (
    <div className={`sticky ${visible ? 'show' : ''}`}>
      <div className="wrap">
        <span>
          <b style={{ color: 'var(--gold)' }}>NFO</b> · JioBlackRock Life Cycle Fund 2056 · 9–23 Dec
          2026 · Start from ₹500
        </span>
        <Link className="btn btn-gold" to="/invest">
          Invest in NFO →
        </Link>
      </div>
    </div>
  );
}
