import { Fragment } from 'react';
import { FUND_MANAGERS, SCHEME_DETAILS } from '../data/fundData';
import { Reveal } from './Reveal';

export function SchemeDetailsSection() {
  return (
    <section className="cream" id="details">
      <Reveal>
        <span className="tag">Scheme details</span>
        <h2>
          Scheme details <em>and ways to invest</em>
        </h2>
        <p className="sub">
          Your next innings: one fund, three simple steps — match your goal to 2056, invest from
          ₹500, and let the fund adjust automatically.
        </p>

        {SCHEME_DETAILS.map((row) => (
          <div className="sd" style={{ '--c': row.color }} key={row.label}>
            <b>{row.label}</b>
            <span>
              {row.lines.map((line, index) => (
                <Fragment key={line}>
                  {index > 0 && <br />}
                  {line}
                </Fragment>
              ))}
            </span>
          </div>
        ))}

        <div className="card" style={{ marginTop: 20 }}>
          <b style={{ color: 'var(--purple)', fontSize: 18 }}>Fund managers</b>
          <div className="fm">
            {FUND_MANAGERS.map((manager) => (
              <div key={manager.name}>
                <i>{manager.initials}</i>
                {manager.name}
              </div>
            ))}
          </div>
        </div>

        <p className="note">Please refer to the Scheme Information Document (SID) for more details.</p>
      </Reveal>
    </section>
  );
}
