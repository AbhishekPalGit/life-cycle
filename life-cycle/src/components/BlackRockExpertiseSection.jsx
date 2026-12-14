import { BLACKROCK_STATS, BLACKROCK_STEPS } from '../data/fundData';
import { AnimatedCounter } from './AnimatedCounter';
import { Reveal } from './Reveal';

export function BlackRockExpertiseSection() {
  return (
    <section className="navyb br">
      <Reveal>
        {(visible) => (
          <>
            <span className="tag">BlackRock expertise</span>
            <h2>
              Backed by the pioneers of <em>target-date investing</em>
            </h2>
            <p className="sub">
              Who BlackRock is, and why that matters for your retirement savings.
            </p>

            <div className="grid g5">
              {BLACKROCK_STATS.map((stat) => (
                <div className="card" key={stat.label}>
                  <div className="num">
                    {stat.staticValue ? (
                      stat.staticValue
                    ) : (
                      <>
                        {stat.prefix || ''}
                        <AnimatedCounter
                          to={stat.to}
                          decimals={stat.decimals}
                          active={visible}
                        />
                        {stat.suffix || ''}
                      </>
                    )}
                  </div>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>

            <p style={{ marginTop: 26, fontSize: 18 }}>
              Over half of BlackRock’s assets are related to retirement. Its LifePath® target-date
              series brings that experience into a single fund.
            </p>

            <div className="steps3">
              {BLACKROCK_STEPS.map((step) => (
                <div key={step.num}>
                  <b className="n" style={{ background: step.color }}>
                    {step.num}
                  </b>
                  <b>{step.title}</b>
                  <p style={{ color: '#c9cbe3', fontSize: 14, marginTop: 6 }}>{step.description}</p>
                </div>
              ))}
            </div>

            <div
              className="banner"
              style={{
                background: '#0c1a5c',
                textAlign: 'left',
                display: 'flex',
                gap: 16,
                alignItems: 'center',
              }}
            >
              <span style={{ fontSize: 34 }}>🧠</span>
              <div>
                <span style={{ color: 'var(--gold)' }}>
                  Global experience. Local fund managers.
                </span>
                <br />
                <span style={{ fontWeight: 400, fontSize: 15 }}>
                  Portfolio construction is supported by BlackRock’s Aladdin® technology. Fund
                  managers in India make the final investment decisions.
                </span>
              </div>
            </div>

            <p className="note">
              Sources: BlackRock corporate website (About BlackRock; History); BlackRock Q3 2026
              results as reported (assets as of 30 Sept 2026); BlackRock LifePath® Index Funds
              investor guide and platform overview, 2026. LifePath figures are U.S. figures shown as
              BlackRock group experience, not the terms or performance of JioBlackRock Life Cycle
              Fund 2056. Aladdin® is BlackRock’s technology platform, licensed by JioBlackRock AMC
              for portfolio construction.
            </p>
          </>
        )}
      </Reveal>
    </section>
  );
}
