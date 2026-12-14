import { Reveal } from './Reveal';
import { RiskometerSvg } from './RiskometerSvg';

export function RiskometersSection() {
  return (
    <section>
      <Reveal>
        <span className="tag">Product labelling</span>
        <h2>
          Product labelling <em>and riskometers</em>
        </h2>

        <div className="card" style={{ margin: '20px 0 30px' }}>
          <b>This product is suitable for investors who are seeking*</b>
          <ul style={{ margin: '10px 0 0 20px' }}>
            <li>Long-term capital appreciation aligned with target year (2056).</li>
            <li>
              Investment in a portfolio where the asset allocation follows a predefined glide path
              by investing across asset classes, i.e. Equity, Debt, Commodity and other instruments.
            </li>
          </ul>
        </div>

        <div className="grid g2">
          <div className="rm">
            <h4>Scheme Riskometer</h4>
            <RiskometerSvg level={5} ariaLabel="Scheme Riskometer showing Very High Risk" />
            <p>The risk of the scheme is Very High</p>
          </div>
          <div className="rm">
            <h4>Benchmark Riskometer</h4>
            <RiskometerSvg level={4} ariaLabel="Benchmark Riskometer showing High Risk" />
            <p>The risk of the benchmark is High</p>
          </div>
        </div>

        <p className="note">
          *Investors should consult their financial advisers if in doubt about whether the product
          is suitable for them. The above product labelling assigned during the New Fund Offer (NFO)
          is based on an internal assessment of the scheme characteristics or model portfolio and the
          same may vary post NFO when the actual investments are made.
        </p>
      </Reveal>
    </section>
  );
}
