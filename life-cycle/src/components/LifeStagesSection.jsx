import { LIFE_STAGES } from '../data/fundData';
import { Reveal } from './Reveal';

export function LifeStagesSection() {
  return (
    <section id="why">
      <Reveal>
        <span className="tag">Life stages</span>
        <h2>
          Your life has many milestones. <em>Your every goal needs one clear plan.</em>
        </h2>
        <p className="sub">
          Most of us are saving for several goals at once. Some are a few years away, some need a
          bit longer, and some are decades ahead.
        </p>

        <div className="tl">
          {LIFE_STAGES.map((stage) => (
            <div className="st" style={{ background: stage.color }} key={stage.title}>
              <h4>{stage.title}</h4>
              <p>{stage.description}</p>
              <div className="chips">
                {stage.chips.map((chip) => (
                  <i key={chip}>{chip}</i>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="banner" style={{ fontSize: 17 }}>
          ⏳ Every immediate goal feels more urgent, so long-term investments keep waiting for
          “later”.
        </div>
        <p className="note">The above is for illustration purposes only and not exhaustive.</p>
      </Reveal>
    </section>
  );
}
