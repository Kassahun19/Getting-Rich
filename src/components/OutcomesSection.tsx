import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { MASTER_WEALTH_FORMULA, PRACTICAL_OUTCOMES } from '../data/ebookData';
import { CtaLink } from './CtaLink';

export const OutcomesSection: React.FC = () => {
  return (
    <section className="gsec" id="gain">
      <span className="fl a" aria-hidden="true">💡</span>
      <span className="fl b" aria-hidden="true">🧠</span>
      <span className="fl c" aria-hidden="true">🚀</span>
      <span className="fl d" aria-hidden="true">💰</span>

      <div className="w">
        <p className="eyebrow">What readers discover</p>
        <h2>
          በዚህ መጽሐፍ <span className="gB">የሚያገኙት 10 ዋና ለውጦች</span>
        </h2>
        <p className="sub">
          ከንድፈ ሀሳብ ባለፈ ወደ ተግባር የሚያስገቡ፣ እያንዳንዳቸው ከመጽሐፉ ምዕራፎች (0–18) የተወሰዱ ሳይንሳዊ
          መርሆዎችና ተግባራዊ ስልቶች።
        </p>

        <span className="chipn">
          ✓ <b data-count="10">10</b> ተግባራዊ ለውጦች + ዋናው የሀብት ቀመር
        </span>

        <div className="ban">
          <div>
            <h3>
              🔑 {MASTER_WEALTH_FORMULA.title}{' '}
              <span>{MASTER_WEALTH_FORMULA.subtitle}</span>
            </h3>
            <div className="eq">
              {MASTER_WEALTH_FORMULA.tokens.map((tok, idx) => (
                <React.Fragment key={tok.text}>
                  {idx > 0 && (
                    <span className="op" style={{ '--j': idx * 2 - 1 } as React.CSSProperties}>
                      {idx === MASTER_WEALTH_FORMULA.tokens.length - 1 ? '=' : '×'}
                    </span>
                  )}
                  <span
                    className={`tk${tok.isResult ? ' pf' : ''}`}
                    style={{ '--j': idx * 2 } as React.CSSProperties}
                  >
                    {tok.text}
                  </span>
                </React.Fragment>
              ))}
            </div>
            <div className="boost">
              <b>6 ወር</b>
              <span>{MASTER_WEALTH_FORMULA.covenant}</span>
            </div>
          </div>
        </div>

        <div className="feat">
          {PRACTICAL_OUTCOMES.map((item) => (
            <div
              key={item.num}
              className="f fc tilt"
              style={
                {
                  '--g': item.gradient,
                  '--s': item.shadow,
                  '--dl': item.delay,
                } as React.CSSProperties
              }
            >
              <span className="wm" aria-hidden="true">{item.num}</span>
              <span className="ic" aria-hidden="true">{item.icon}</span>
              <div className="fb">
                <span className="ch">{item.chapter}</span>
                <b>{item.title}</b>
                <p>{item.description}</p>
                <span className="bn">➜ {item.benefit}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="fcta">
          <div>
            <p>50+ ገጽ Deluxe Master Edition + 6 Printable ቅጾች፦</p>
            <strong>
              {SITE_CONFIG.priceAmount} <small>{SITE_CONFIG.currency}</small>
            </strong>
          </div>
          <CtaLink className="cta">
            አሁን ይግዙ <span className="ar" aria-hidden="true">→</span>
          </CtaLink>
        </div>
      </div>
    </section>
  );
};
