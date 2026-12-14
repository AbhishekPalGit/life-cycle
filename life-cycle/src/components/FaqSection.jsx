import { Fragment } from 'react';
import { FAQ_ITEMS } from '../data/fundData';
import { Reveal } from './Reveal';

function renderFaqLine(line, boldPrefixes = []) {
  const matched = boldPrefixes.find((prefix) => line.startsWith(prefix));
  if (!matched) return line;
  return (
    <>
      <b>{matched}</b>
      {line.slice(matched.length)}
    </>
  );
}

export function FaqSection() {
  return (
    <section className="cream" id="faq">
      <Reveal className="faq">
        <span className="tag">FAQs</span>
        <h2>
          Frequently asked <em>questions</em>
        </h2>
        <br />

        {FAQ_ITEMS.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>
              {item.a.map((line, index) => (
                <Fragment key={line}>
                  {index > 0 && <br />}
                  {renderFaqLine(line, item.boldPrefixes)}
                </Fragment>
              ))}
            </p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
