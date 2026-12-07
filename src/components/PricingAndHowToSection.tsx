import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { CtaLink } from './CtaLink';

export const PricingAndHowToSection: React.FC = () => {
  const hasExternalCheckout =
    SITE_CONFIG.paymentUrl && SITE_CONFIG.paymentUrl !== '#how';

  return (
    <>
      {/* 15: Pricing & Purchase Card */}
      <section id="buy">
        <div className="w">
          <div className="card buy tilt">
            <div className="stage">
              <span className="ring" aria-hidden="true" />
              <span className="sp s1" aria-hidden="true" />
              <span className="sp s4" aria-hidden="true" />
              <img
                className="bookimg"
                src={SITE_CONFIG.coverImage}
                alt={`${SITE_CONFIG.bookTitleAm} — ${SITE_CONFIG.bookTitleEn} eBook ሽፋን`}
                width={900}
                height={1200}
              />
            </div>

            <h3>
              {SITE_CONFIG.bookTitleAm} · {SITE_CONFIG.bookTitleEn}
            </h3>

            <div className="price">
              <span>{SITE_CONFIG.priceAmount}</span>
              <small>{SITE_CONFIG.currency}</small>
            </div>
            <p className="note">{SITE_CONFIG.priceNote}</p>

            <ul className="ck">
              <li>50+ ገጾች · በአማርኛ እና እንግሊዝኛ (Bilingual Master Edition)</li>
              <li>18 ምዕራፎች (ከምዕራፍ 0 ፓራዳይም ሺፍት እስከ ምዕራፍ 18 Legacy Wealth)</li>
              <li>15 የድህነት ወጥመዶች ከመዳኛዎቻቸው እና 50 የሀብት መንገዶች (W1–W50)</li>
              <li>180 ቀን ካርታ፣ 6 Printable ቅጾች (Forms 01–06)፣ Glossary እና Certificate</li>
            </ul>

            <CtaLink className="cta">
              አሁን ይግዙ{' '}
              <em>
                {SITE_CONFIG.priceAmount} {SITE_CONFIG.currency}
              </em>{' '}
              <span className="ar" aria-hidden="true">→</span>
            </CtaLink>
          </div>
        </div>
      </section>

      {/* 16: Simple 3-Step Purchase Instructions */}
      <section id="how">
        <div className="w">
          <p className="eyebrow">How to buy</p>
          <h2>
            በሦስት ቀላል እርምጃ <span className="am">ያግኙት</span>
          </h2>
          <p className="sub">
            ዲጂታል መጽሐፉን በፍጥነት አውርደው የ6 ወር የለውጥ ጉዞዎን ዛሬውኑ ይጀምሩ።
          </p>

          <div className="steps">
            <div className="card st tilt" style={{ '--n': 0 } as React.CSSProperties}>
              <span className="num">1</span>
              <small className="sl">ደረጃ 1</small>
              <b>«አሁን ይግዙ» ይጫኑ</b>
              <span>
                ወደ {SITE_CONFIG.brandName} መግዣ ገጽ ወይም ቀጥታ የመገናኛ አድራሻ ይወስድዎታል።
              </span>
              <span className="sic" aria-hidden="true">🛒</span>
            </div>

            <div className="card st tilt" style={{ '--n': 1 } as React.CSSProperties}>
              <span className="num">2</span>
              <small className="sl">ደረጃ 2</small>
              <b>ክፍያውን ይፈጽሙ</b>
              <span>
                በተቀመጠው የክፍያ አማራጭ ({SITE_CONFIG.priceAmount} {SITE_CONFIG.currency})
                ክፍያውን ያረጋግጣሉ።
              </span>
              <span className="sic" aria-hidden="true">💳</span>
            </div>

            <div className="card st tilt" style={{ '--n': 2 } as React.CSSProperties}>
              <span className="num">3</span>
              <small className="sl">ደረጃ 3</small>
              <b>ያውርዱ እና ይጀምሩ</b>
              <span>
                50+ ገጹን Master Edition PDF እና 6ቱን Printable ቅጾች ወዲያውኑ ያገኛሉ።
              </span>
              <span className="sic" aria-hidden="true">⬇️</span>
            </div>
          </div>

          <div className="howcta">
            <CtaLink
              className="cta"
              hrefOverride={
                hasExternalCheckout ? SITE_CONFIG.paymentUrl : SITE_CONFIG.contactTelegramUrl
              }
            >
              {hasExternalCheckout ? 'ወደ መግዣ ገጽ ይሂዱ' : 'በEzana Shop ይዘዙ'}{' '}
              <em>
                {SITE_CONFIG.priceAmount} {SITE_CONFIG.currency}
              </em>{' '}
              <span className="ar" aria-hidden="true">→</span>
            </CtaLink>
            <p style={{ marginTop: 14, fontSize: '0.84rem' }}>
              ሞባይል (Mobile)፦{' '}
              <a href={SITE_CONFIG.contactPhoneHref} style={{ color: 'var(--a1)', fontWeight: 800 }}>
                {SITE_CONFIG.contactPhoneDisplay}
              </a>{' '}
              · ኢሜይል (Email)፦{' '}
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} style={{ color: 'var(--cy)', fontWeight: 700 }}>
                {SITE_CONFIG.contactEmail}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
