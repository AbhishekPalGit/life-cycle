import { useState } from 'react';
import { GLIDE_PATH_BANDS } from '../data/fundData';
import { Reveal } from './Reveal';

export function GlidePathSection() {
  const [year, setYear] = useState(2026);
  const [currentAge, setCurrentAge] = useState(30);

  const yearsLeft = 2056 - year;
  const illustrativeAge = 30 + (year - 2026);
  const activeIndex = GLIDE_PATH_BANDS.findIndex((band) => yearsLeft >= band.minYearsLeft);
  const activeBand = GLIDE_PATH_BANDS[activeIndex === -1 ? GLIDE_PATH_BANDS.length - 1 : activeIndex];

  const ageIn2056 = (Number(currentAge) || 0) + (2056 - new Date().getFullYear());

  return (
    <section className="navyb" id="glide">
      <Reveal>
        <span className="tag">Interactive glide path</span>
        <h2>
          The right risk, <em>at the right time, across a lifetime</em>
        </h2>
        <p className="sub">
          Drag the slider through the years to see how the fund&apos;s allocation ranges change as
          2056 approaches.
        </p>

        <div className="gp">
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginBottom: 10,
              }}
            >
              <div>
                <small style={{ color: '#b9bbd6' }}>YEAR</small>
                <div className="yr">{year}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <small style={{ color: '#b9bbd6' }}>YEARS TO MATURITY</small>
                <div style={{ fontSize: 30, fontWeight: 800 }}>{yearsLeft}</div>
                <small style={{ color: '#b9bbd6' }}>
                  Illustrative investor age: <b style={{ color: '#fff' }}>{illustrativeAge}</b>
                </small>
              </div>
            </div>

            <input
              type="range"
              min={2026}
              max={2056}
              value={year}
              aria-label="Select investment year from 2026 to 2056"
              onChange={(e) => setYear(Number(e.target.value))}
            />
            <div className="scale">
              <span>2026 · High risk</span>
              <span>2056 · Lower risk</span>
            </div>

            <div className="bandrow">
              <div className="t">
                <b>Net equity range</b>
                <b style={{ color: '#c9a8ff' }}>
                  {activeBand.equity[0]}–{activeBand.equity[1]}%
                </b>
              </div>
              <div className="track">
                <i
                  style={{
                    left: `${activeBand.equity[0]}%`,
                    width: `${activeBand.equity[1] - activeBand.equity[0]}%`,
                    background: 'linear-gradient(90deg,#5c0fb8,#9b5be8)',
                  }}
                />
              </div>
            </div>

            <div className="bandrow">
              <div className="t">
                <b>Debt &amp; arbitrage</b>
                <b style={{ color: '#9fd0f0' }}>
                  {activeBand.debt[0]}–{activeBand.debt[1]}%{activeBand.debtNote}
                </b>
              </div>
              <div className="track">
                <i
                  style={{
                    left: `${activeBand.debt[0]}%`,
                    width: `${activeBand.debt[1] - activeBand.debt[0]}%`,
                    background: 'linear-gradient(90deg,#2a88c4,#6fc0ef)',
                  }}
                />
              </div>
            </div>

            <div className="bandrow">
              <div className="t">
                <b>Gold/silver ETFs or ETCDs, and InvITs</b>
                <b style={{ color: '#e6cf9f' }}>
                  {activeBand.goldInvits[0]}–{activeBand.goldInvits[1]}%
                </b>
              </div>
              <div className="track">
                <i
                  style={{
                    left: `${activeBand.goldInvits[0]}%`,
                    width: `${activeBand.goldInvits[1] - activeBand.goldInvits[0]}%`,
                    background: 'linear-gradient(90deg,#c9a25a,#ecd29c)',
                  }}
                />
              </div>
            </div>

            <div className="scale">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>

            <div className="agecalc">
              <span>🎂 How old will you be in 2056? Enter your age today:</span>
              <input
                type="number"
                value={currentAge}
                min={18}
                max={80}
                aria-label="Enter your age today"
                onChange={(e) => setCurrentAge(e.target.value)}
              />
              <div className="out">
                You&apos;ll be <b>{ageIn2056}</b> in 2056
              </div>
            </div>
          </div>

          <div>
            <table className="gtable">
              <thead>
                <tr>
                  <th>Years to maturity</th>
                  <th>Net equity</th>
                  <th>Debt &amp; arbitrage</th>
                  <th>Gold/silver &amp; InvITs</th>
                </tr>
              </thead>
              <tbody>
                {GLIDE_PATH_BANDS.map((band, idx) => (
                  <tr
                    key={band.yearsLabel}
                    className={idx === activeIndex ? 'hl' : ''}
                    onClick={() => setYear(band.sampleYear)}
                    title={`Jump slider to ${band.sampleYear}`}
                  >
                    <td>
                      <b>{band.yearsLabel}</b>
                      <br />
                      <small>{band.ageLabel}</small>
                    </td>
                    <td>
                      {band.equity[0]}–{band.equity[1]}%
                    </td>
                    <td>
                      {band.debt[0]}–{band.debt[1]}%{band.debtNote}
                    </td>
                    <td>
                      {band.goldInvits[0]}–{band.goldInvits[1]}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: 14, marginTop: 14, color: '#c9cbe3' }}>
              With less than 10 years left, the fund may add up to 50% equity arbitrage while keeping
              total equity and equity-related exposure at 65–75%.
            </p>
          </div>
        </div>

        <div className="banner" style={{ background: 'var(--gold)', color: 'var(--navy)' }}>
          The fund follows a predefined glide path, reducing market risk as 2056 approaches.
        </div>
        <p className="note">
          Allocation under normal circumstances, as a % of total assets. *Debt instruments must be
          rated AA or above and mature before the scheme. Gold ETFs: up to 5% of AUM, subject to
          regulations. ETCDs: gold or silver only. Illustrative: assume investor starts at 30 and
          retires at 60 in 2056. Ranges are from the scheme’s SID under normal circumstances. Actual
          allocation may vary. Mutual Fund investments are subject to market risks, read all scheme
          related documents carefully.
        </p>
      </Reveal>
    </section>
  );
}
