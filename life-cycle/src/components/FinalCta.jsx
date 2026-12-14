import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';

export function FinalCta() {
  return (
    <section className="navyb" id="invest" style={{ textAlign: 'center' }}>
      <Reveal>
        <h2>
          Your Life. <em>Your Timeline.</em>
        </h2>
        <p className="sub" style={{ margin: '10px auto 30px' }}>
          No need to switch funds as you age. One fund, all the way to 2056.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
          <Link className="btn btn-gold" to="/invest">
            Invest in NFO →
          </Link>
          <Link className="btn btn-line" to="/documents">
            Download SID / KIM
          </Link>
          <Link className="btn btn-line" to="/documents?type=presentation">
            Download presentation
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
