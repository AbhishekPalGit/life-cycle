import { Fragment } from 'react';
import { START_EARLY_SCENARIOS } from '../data/fundData';
import { InvestorAvatar } from './InvestorAvatar';
import { Reveal } from './Reveal';

export function StartEarlySection() {
  return (
    <section className="cream">
      <Reveal>
        {(visible) => (
          <>
            <h2>
              The earlier you start, <em>the more time you have for your goal</em>
            </h2>
            <p className="sub" style={{ marginBottom: 18 }}>
              Same goal, same savings rate. The only difference is how much time your money gets to
              grow.
            </p>
            <div className="gbar">
              Say your goal was ₹10 Cr. Here&apos;s how far your monthly surplus would have taken
              you, depending on when you started.
            </div>

            <div className="early">
              {START_EARLY_SCENARIOS.map((item, idx) => (
                <Fragment key={item.yearsAgo}>
                  {idx > 0 && <div className="chev">›</div>}
                  <div className="ec" style={{ '--c': item.color }}>
                    <div className="eh">
                      <div className="av">
                        <InvestorAvatar type={item.avatarType} />
                      </div>
                      <div>
                        <b className="et">Started {item.yearsAgo} years ago</b>
                        <span>{item.stage}</span>
                      </div>
                    </div>

                    <table className="etab">
                      <tbody>
                        <tr>
                          <td>Monthly income</td>
                          <td>{item.income}</td>
                        </tr>
                        <tr>
                          <td>Expenses</td>
                          <td>{item.expenses}</td>
                        </tr>
                        <tr className="hl">
                          <td>Left for Monthly SIP</td>
                          <td>{item.sip}</td>
                        </tr>
                      </tbody>
                    </table>

                    <p className="eg">
                      {item.sip} × {item.yearsAgo} yrs grows to
                    </p>

                    <div className="ev">
                      <b>{item.corpus}</b>
                      <b style={{ color: item.statusColor }}>{item.statusText}</b>
                    </div>

                    <div className="eb" style={{ background: item.barBg }}>
                      <i style={{ width: visible ? `${item.barWidth}%` : '0%' }} />
                    </div>

                    <div className="ebox">
                      Monthly SIP to reach the goal:{' '}
                      <b style={{ color: item.statusColor }}>{item.requiredSip}</b>
                      <br />
                      <b style={{ color: item.statusColor }}>
                        That&apos;s {item.incomePercent}% of your income.
                      </b>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>

            <p className="note">
              Illustrative example with assumed income and expense figures. Corpus values are based
              on month-end history of the NIFTY 500 TRI (dividends reinvested), used as a proxy for
              equity market returns; an index cannot be invested in directly. All SIPs end in October
              2026. Goal of ₹10 Cr is rounded from ₹9.99 Cr; shortfalls are calculated on exact
              figures. Figures are gross of fund expenses, exit loads and taxes, not
              inflation-adjusted, and do not represent any JioBlackRock scheme. Past performance may
              or may not be sustained in future and is not a guarantee of future returns.
            </p>
          </>
        )}
      </Reveal>
    </section>
  );
}
