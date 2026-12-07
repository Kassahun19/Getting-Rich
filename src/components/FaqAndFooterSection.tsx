import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { FAQ_ITEMS } from '../data/ebookData';
import { CtaLink } from './CtaLink';

export const FaqAndFooterSection: React.FC = () => {
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [showToTop, setShowToTop] = useState(false);
  const [dashOffset, setDashOffset] = useState(125.7);

  useEffect(() => {
    const buyEl = document.getElementById('buy');
    let inBuy = false;

    const io = new IntersectionObserver((entries) => {
      inBuy = entries[0]?.isIntersecting ?? false;
      setShowStickyBar(window.scrollY > 650 && !inBuy);
    });
    if (buyEl) io.observe(buyEl);

    let ticking = false;
    const updateScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(y / max, 1) : 0;
      setShowStickyBar(y > 650 && !inBuy);
      setShowToTop(y > 700);
      setDashOffset(125.7 * (1 - progress));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleFaqSummaryClick = (e: React.MouseEvent<HTMLElement>) => {
    const detailsEl = e.currentTarget.parentElement as HTMLDetailsElement | null;
    if (!detailsEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    e.preventDefault();
    const summaryEl = e.currentTarget;
    const borderOffset = detailsEl.offsetHeight - detailsEl.clientHeight;
    const fromHeight = detailsEl.offsetHeight;
    const isClosing = detailsEl.open;
    let toHeight = 0;

    if (isClosing) {
      toHeight = summaryEl.offsetHeight + borderOffset;
      detailsEl.classList.add('cl');
    } else {
      detailsEl.open = true;
      toHeight = detailsEl.offsetHeight;
    }

    const anim = detailsEl.animate(
      { height: [`${fromHeight}px`, `${toHeight}px`] },
      { duration: 360, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'forwards' },
    );

    anim.onfinish = () => {
      if (isClosing) {
        detailsEl.open = false;
        detailsEl.classList.remove('cl');
      }
      anim.cancel();
    };
  };

  return (
    <>
      {/* 17: FAQ Accordion */}
      <section id="faq">
        <div className="w">
          <p className="eyebrow">FAQ</p>
          <h2>ተደጋጋሚ ጥያቄዎች</h2>
          <p className="sub">ስለ መጽሐፉ ይዘት፣ ቋንቋና አገዛዝ በተደጋጋሚ የሚነሱ ጥያቄዎች።</p>

          {FAQ_ITEMS.map((item) => (
            <details key={item.num}>
              <summary onClick={handleFaqSummaryClick}>
                <span className="qn">{item.num}</span>
                <span className="qt">{item.question}</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}

          <div className="card ask">
            <span className="ph2" aria-hidden="true">📞</span>
            <div>
              <b>ሌላ ጥያቄ ወይም እገዛ ይፈልጋሉ?</b>
              <span className="tx">
                ሞባይል፦{' '}
                <a href={SITE_CONFIG.contactPhoneHref} className="am" style={{ fontWeight: 800 }}>
                  {SITE_CONFIG.contactPhoneDisplay}
                </a>{' '}
                · Email:{' '}
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} style={{ color: 'var(--cy)', fontWeight: 700 }}>
                  {SITE_CONFIG.contactEmail}
                </a>
              </span>
            </div>
            <CtaLink className="cta sm" hrefOverride={SITE_CONFIG.contactPhoneHref}>
              ይደውሉ <span className="ar" aria-hidden="true">→</span>
            </CtaLink>
          </div>
        </div>
      </section>

      {/* 18: Final High-Impact Conversion CTA */}
      <section style={{ paddingTop: 0 }}>
        <div className="w">
          <div className="fin">
            <h2>
              ሀብታም መሆን የዕድል ጉዳይ አይደለም፤{' '}
              <span className="am">ትክክለኛ ሳይንስ ነው።</span>
            </h2>
            <p>
              «ለ 6 ወራት ይህን አድርግና ውጤቱን ዕይ» — ፓራዳይም ሺፍት፣ የፈጠራ አእምሮ፣ የሀብት ሒሳብ እና
              የ180 ቀን ተግባራዊ ካርታ አንድ ላይ።
            </p>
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

      {/* Mobile Sticky Purchase Bar */}
      <div className={`sbar${showStickyBar ? ' show' : ''}`}>
        <div>
          <b>
            {SITE_CONFIG.priceAmount} {SITE_CONFIG.currency}
          </b>
          <small>አንድ ጊዜ ክፍያ · 50+ ገጽ</small>
        </div>
        <CtaLink className="pill">
          አሁን ይግዙ
        </CtaLink>
      </div>

      {/* 19: Professional Footer */}
      <footer>
        <div className="w">
          <div className="fg">
            <div>
              <a className="logo" href="#top">
                <i aria-hidden="true" />
                {SITE_CONFIG.brandName}
              </a>
              <p className="ft">{SITE_CONFIG.brandTagline}</p>
              <p className="fd">
                ይህ ገጽ በአንድ ሌሊት የሀብት ዋስትና አይሰጥም፤ ውጤት በእያንዳንዱ ሰው ትኩረት፣ ዲሲፕሊን እና
                የዕለት ተዕለት ተግባር ላይ ይወሰናል።
              </p>
            </div>

            <div>
              <h4>ፈጣን ማውጫ</h4>
              <ul className="fl2">
                <li>
                  <a href="#mind">የአዕምሮ ሳይንስ (ምዕራፍ 0)</a>
                </li>
                <li>
                  <a href="#gain">10 ዋና ለውጦች</a>
                </li>
                <li>
                  <a href="#chapters">የምዕራፎች ማውጫ</a>
                </li>
                <li>
                  <a href="#vehicles">15 ወጥመዶችና 50 መንገዶች</a>
                </li>
                <li>
                  <a href="#math">የሀብት ሒሳብ ማስያ</a>
                </li>
                <li>
                  <a href="#faq">ጥያቄዎች</a>
                </li>
              </ul>
            </div>

            <div>
              <h4>ያግኙን</h4>
              <a className="tel" href={SITE_CONFIG.contactPhoneHref}>
                <span aria-hidden="true">📞</span>
                {SITE_CONFIG.contactPhoneDisplay}
              </a>
              <p style={{ margin: '0 0 14px', fontSize: '0.82rem' }}>
                Email:{' '}
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} style={{ color: 'var(--cy)', fontWeight: 700 }}>
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
              <CtaLink className="cta sm">
                አሁን ይግዙ {SITE_CONFIG.priceAmount} {SITE_CONFIG.currency}{' '}
                <span className="ar" aria-hidden="true">→</span>
              </CtaLink>
            </div>
          </div>

          <div className="fbt">
            <span>
              © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}
            </span>
            <span>
              {SITE_CONFIG.bookTitleAm} · {SITE_CONFIG.bookTitleEn}
            </span>
          </div>
        </div>
      </footer>

      {/* Circular SVG Scroll Progress Back-to-Top */}
      <button
        className={`totop${showToTop ? ' show' : ''}`}
        type="button"
        aria-label="ወደ ላይ ተመለስ"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'auto'
              : 'smooth',
          })
        }
      >
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle className="t1" cx="22" cy="22" r="20" />
          <circle
            className="t2"
            cx="22"
            cy="22"
            r="20"
            style={{ strokeDashoffset: dashOffset }}
          />
        </svg>
        <span aria-hidden="true">↑</span>
      </button>
    </>
  );
};
