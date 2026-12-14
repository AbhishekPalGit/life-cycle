import { QUICK_FACTS } from '../data/fundData';

export function FactsStrip({ standalone = false }) {
  return (
    <div className={`facts ${standalone ? 'facts-standalone' : ''}`}>
      <div className="wrap">
        <div className="grid">
          {QUICK_FACTS.map((fact) => (
            <div className="f" key={fact.label}>
              <div className="ic" style={{ background: fact.color }}>
                {fact.icon}
              </div>
              <b>{fact.value}</b>
              <span>{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
