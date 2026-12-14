import { Link } from 'react-router-dom';
import { NFO_DATES } from '../data/fundData';
import { useCountdown } from '../hooks/useCountdown';
import { LeadForm } from './LeadForm';

export function HeroSection({ ctaTo = '/glide-path', ctaLabel = 'See how it works' }) {
  const countdown = useCountdown();

  return (
    <section className="hero">
      <div className="dots" />
      <div className="wrap">
        <svg className="bgflight" viewBox="0 0 640 400" aria-hidden="true">
          <defs>
            <linearGradient id="gpg" x1="0" x2="1">
              <stop offset="0" stopColor="#7a2fd0" />
              <stop offset=".55" stopColor="#c35bc9" />
              <stop offset="1" stopColor="#2a88c4" />
            </linearGradient>
          </defs>
          <path
            d="M30 60 C 180 50, 300 90, 420 200 S 560 330, 600 340"
            stroke="url(#gpg)"
            strokeWidth="5"
            fill="none"
            className="dash"
          />
          <circle cx="30" cy="60" r="8" fill="#7a2fd0" />
          <circle cx="600" cy="340" r="9" fill="#c9a25a" />
          <g className="plane-anim">
            <path
              d="M-18 -4 L12 -4 L22 0 L12 4 L-18 4 Z M-4 -4 L-12 -18 L-6 -18 L6 -4 Z M-4 4 L-12 18 L-6 18 L6 4 Z M-18 -4 L-22 -10 L-17 -10 L-12 -4 Z"
              fill="#fff"
            />
          </g>
        </svg>

        <div>
          <span className="nfo-badge">NFO</span>
          <h1>
            JioBlackRock<b>Life Cycle Fund 2056</b>
          </h1>
          <p className="type">
            (An open ended fund with attributes of pre-determined maturity and glide path for goal
            based investing)
          </p>
          <p className="tagline">Badalte waqt ke saath, badalta portfolio</p>

          <div className="dates">
            <div>
              <small>NFO OPENS</small>
              <b>{NFO_DATES.openLabel}</b>
            </div>
            <div>
              <small>NFO CLOSES</small>
              <b>{NFO_DATES.closeLabel}</b>
            </div>
          </div>

          <p style={{ fontSize: 13, letterSpacing: 2, color: '#b9bbd6' }}>{countdown.label}</p>
          <div className="count">
            <div>
              <b>{countdown.days}</b>
              <small>DAYS</small>
            </div>
            <div>
              <b>{countdown.hours}</b>
              <small>HRS</small>
            </div>
            <div>
              <b>{countdown.minutes}</b>
              <small>MIN</small>
            </div>
            <div>
              <b>{countdown.seconds}</b>
              <small>SEC</small>
            </div>
          </div>

          <div className="ctas">
            <Link className="btn btn-line" to={ctaTo}>
              {ctaLabel}
            </Link>
          </div>

          <p style={{ fontSize: 12, color: '#b9bbd6', marginTop: 16 }}>
            ₹10 per unit during the new fund offer. After the offer, prices are based on NAV.
          </p>
        </div>

        <LeadForm />
      </div>
    </section>
  );
}
