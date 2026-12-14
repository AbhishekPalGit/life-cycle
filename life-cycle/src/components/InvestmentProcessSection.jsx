import { PROCESS_ASSETS } from '../data/fundData';
import { Reveal } from './Reveal';

export function InvestmentProcessSection() {
  return (
    <section>
      <Reveal>
        <span className="tag">Investment process</span>
        <h2>
          Multiple asset classes. <em>One evolving portfolio.</em>
        </h2>
        <p className="sub">
          A lifecycle framework guides allocation. Each asset class follows a distinct investment
          approach.
        </p>

        <div className="proc">
          <div className="p1">
            <small>01</small>
            <h3>Glide path allocations</h3>
            <p>
              Informed by asset allocation inputs and research from BlackRock group entities.
            </p>
          </div>

          <div className="arr">➜</div>

          <div>
            <div
              style={{
                background: 'var(--purple)',
                color: '#fff',
                textAlign: 'center',
                borderRadius: 12,
                padding: 10,
                marginBottom: 12,
                fontWeight: 700,
              }}
            >
              <small>02</small> Asset class
            </div>

            {PROCESS_ASSETS.map((item) => (
              <div className="ac" key={item.badge}>
                <b
                  className="k"
                  style={{
                    background: item.badgeBg,
                    color: item.badgeColor,
                  }}
                >
                  {item.badge}
                </b>
                <div>
                  <h5>{item.title}</h5>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="arr">➜</div>

          <div className="p3">
            <small>03</small>
            <h3>Integrate, monitor &amp; rebalance</h3>
            <p>Bring exposures together within the glide-path framework.</p>
            <br />
            <p>Monitor continuously and rebalance periodically as considered necessary.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
