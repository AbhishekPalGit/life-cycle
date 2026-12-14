import { useState } from 'react';
import { COMPARISON_ROWS } from '../data/fundData';
import { Reveal } from './Reveal';

export function BigCallsComparison() {
  const [mode, setMode] = useState('lcf');

  return (
    <section>
      <Reveal>
        <span className="tag">The big calls</span>
        <h2>
          The big calls, <em>handled for you</em>
        </h2>
        <p className="sub">
          What you would do on your own, versus what the Life Cycle Fund does for you.
        </p>

        <div className="toggle" role="tablist" aria-label="Investing approach comparison">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'diy'}
            className={mode === 'diy' ? 'act' : ''}
            onClick={() => setMode('diy')}
          >
            Doing it yourself
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'lcf'}
            className={mode === 'lcf' ? 'act' : ''}
            onClick={() => setMode('lcf')}
          >
            Life Cycle Fund
          </button>
        </div>

        <div className={`cmp ${mode}`}>
          {COMPARISON_ROWS.map((row) => (
            <div className="rowc" key={row.label}>
              <div className="lbl">{row.label}</div>
              <div className="val">
                <span className="mk">{mode === 'diy' ? '✕' : '✓'}</span>
                <span>{mode === 'diy' ? row.diy : row.lcf}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="note">
          Fund managers make the final investment decisions. Aladdin® is BlackRock’s technology
          platform, licensed by JioBlackRock AMC. Tax as per current laws; consult your tax adviser.
        </p>
      </Reveal>
    </section>
  );
}
