import React, { useState } from 'react';
import { COMPARISON_PAIRS } from '../data/ebookData';
import { CtaLink } from './CtaLink';

export const ComparisonSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(COMPARISON_PAIRS[0].id);
  const current =
    COMPARISON_PAIRS.find((item) => item.id === selectedId) ?? COMPARISON_PAIRS[0];

  return (
    <section>
      <div className="w">
        <p className="eyebrow">Which path will you choose?</p>
        <h2>
          የድሮው ልማድ ወይስ <span className="gA">የሀብታምነት ሳይንስ?</span>
        </h2>
        <p className="sub">
          ሀብት በውድድርና በድካም ሳይሆን በፈጠራ አእምሮና «በተወሰነ መንገድ» (Certain Way) በመሥራት የሚገኝ
          ሳይንሳዊ ውጤት ነው። ሁለቱን መንገዶች ያነጻጽሩ።
        </p>

        <div className="tabs" role="tablist" aria-label="የንጽጽር ምርጫ">
          {COMPARISON_PAIRS.map((pair) => (
            <button
              key={pair.id}
              type="button"
              role="tab"
              className="tab"
              aria-selected={current.id === pair.id}
              onClick={() => setSelectedId(pair.id)}
            >
              {pair.toggleLabel}
            </button>
          ))}
        </div>

        <div className="cmpw">
          <div className="cmp">
            <div className="card bad">
              <h3>{current.headingLeft}</h3>
              <ul>
                {current.leftItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="out b">
                <span className="arr" aria-hidden="true">⟶</span>
                <span>{current.leftOutcome}</span>
              </div>
            </div>

            <div className="card good">
              <i className="gl" aria-hidden="true" />
              <h3>{current.headingRight}</h3>
              <ul>
                {current.rightItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="out g">
                <span className="arr" aria-hidden="true">⟶</span>
                <span>{current.rightOutcome}</span>
              </div>
            </div>
          </div>

          <span className="vs" aria-hidden="true">VS</span>
        </div>

        <div className="cmpcta">
          <span>ለ6 ወራት በትኩረት በሳይንሳዊው መንገድ መጓዝ ይፈልጋሉ?</span>
          <CtaLink className="cta sm">
            መመሪያውን ያግኙ <span className="ar" aria-hidden="true">→</span>
          </CtaLink>
        </div>
      </div>
    </section>
  );
};
