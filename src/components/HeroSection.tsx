import React, { useEffect, useRef } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { HERO_DATA, MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/ebookData';
import { CtaLink } from './CtaLink';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover)').matches;
    const heroEl = heroRef.current;
    const stageEl = stageRef.current;

    const handleMove = (e: PointerEvent) => {
      if (!heroEl || !stageEl) return;
      const r = heroEl.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      heroEl.style.setProperty('--hx', `${x * 100}%`);
      heroEl.style.setProperty('--hy', `${y * 100}%`);
      stageEl.style.setProperty('--ry', `${((x - 0.5) * 10).toFixed(2)}deg`);
      stageEl.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`);
    };

    const handleLeave = () => {
      if (!stageEl) return;
      stageEl.style.setProperty('--rx', '0deg');
      stageEl.style.setProperty('--ry', '0deg');
    };

    if (fine && !reduced && heroEl) {
      heroEl.addEventListener('pointermove', handleMove);
      heroEl.addEventListener('pointerleave', handleLeave);
    }

    let lastY = window.scrollY;
    let skew = 0;
    let running = false;
    let rafId = 0;

    const decaySkew = () => {
      skew *= 0.9;
      if (tmRef.current) {
        tmRef.current.style.setProperty('--sk', `${skew.toFixed(2)}deg`);
      }
      if (Math.abs(skew) > 0.05) {
        rafId = requestAnimationFrame(decaySkew);
      } else {
        running = false;
        if (tmRef.current) {
          tmRef.current.style.setProperty('--sk', '0deg');
        }
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      skew = Math.max(-9, Math.min(9, skew + (y - lastY) * 0.12));
      lastY = y;
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(decaySkew);
      }
    };

    if (!reduced) {
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      if (heroEl) {
        heroEl.removeEventListener('pointermove', handleMove);
        heroEl.removeEventListener('pointerleave', handleLeave);
      }
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePlaqueMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.setProperty('--ry', `${((px - 0.5) * 10).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - py) * 10).toFixed(2)}deg`);
  };

  const handlePlaqueLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const renderTypoItems = (clsA: string, clsB: string, icon1: string, icon2: string) =>
    Array.from({ length: 8 }).map((_, idx) => (
      <React.Fragment key={idx}>
        <span className={clsA}>የሀብታምነት ሳይንስ</span>
        <span className="ic2">{icon1}</span>
        <span className={clsB}>SCIENCE OF GETTING RICH</span>
        <span className="ic2">{icon2}</span>
      </React.Fragment>
    ));

  return (
    <>
      <section className="hero" id="hero" ref={heroRef}>
        <span className="hc h1" aria-hidden="true">💰</span>
        <span className="hc h2" aria-hidden="true">🧠</span>
        <span className="hc h3" aria-hidden="true">💡</span>
        <span className="hc h4" aria-hidden="true">🚀</span>
        <span className="hc h5" aria-hidden="true">⚖️</span>

        <div className="w hg">
          <div>
            <div
              className="hero-title-plaque"
              onPointerMove={handlePlaqueMove}
              onPointerLeave={handlePlaqueLeave}
            >
              <div className="hero-title-plaque-inner">
                <div className="plaque-emblem" aria-hidden="true">
                  📖
                </div>
                <div className="plaque-copy">
                  <div className="plaque-meta-row">
                    <span className="plaque-pill">{HERO_DATA.badgeTag}</span>
                  </div>
                  <div className="plaque-main-title">{HERO_DATA.generalEbookTitle}</div>
                </div>
              </div>
            </div>

            <h1>
              {HERO_DATA.titleWords.map((w, idx) => (
                <React.Fragment key={idx}>
                  <span className="wd" style={{ '--i': idx } as React.CSSProperties}>
                    {w.highlight === 'none' ? w.text : <span className={w.highlight}>{w.text}</span>}
                  </span>{' '}
                </React.Fragment>
              ))}
            </h1>

            <p className="hero-sub">{HERO_DATA.subtitleLine}</p>

            <div className="rot">
              <span className="rl">{HERO_DATA.rotatorLabel}</span>
              <span className="rw" aria-live="polite">
                {HERO_DATA.rotatorPhrases.map((phrase, idx) => (
                  <i key={idx} style={{ '--k': idx } as React.CSSProperties}>
                    {phrase}
                  </i>
                ))}
              </span>
            </div>

            <p className="lead">
              {HERO_DATA.leadPrefix}
              <b>{HERO_DATA.leadBold1}</b>
              {HERO_DATA.leadMiddle}
              <b>{HERO_DATA.leadBold2}</b>
              {HERO_DATA.leadSuffix}
            </p>

            <CtaLink className="cta">
              አሁን ይግዙ{' '}
              <em>
                {SITE_CONFIG.priceAmount} {SITE_CONFIG.currency}
              </em>{' '}
              <span className="ar" aria-hidden="true">→</span>
            </CtaLink>

            <div className="meta">
              {HERO_DATA.metaItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="hs">
              {HERO_DATA.heroMiniStats.map((stat) => (
                <div key={stat.label} style={{ '--w': stat.width } as React.CSSProperties}>
                  <span className="hi" aria-hidden="true">{stat.icon}</span>
                  <b data-count={stat.value} data-suf={stat.suffix}>
                    {stat.value}
                    {stat.suffix}
                  </b>
                  <span>{stat.label}</span>
                  <i className="bar" />
                </div>
              ))}
            </div>
          </div>

          <div className="stage" ref={stageRef}>
            <span className="ring" aria-hidden="true" />
            <span className="ring r2" aria-hidden="true" />
            <span className="sp s1" aria-hidden="true" />
            <span className="sp s2" aria-hidden="true" />
            <span className="sp s3" aria-hidden="true" />
            <span className="sp s4" aria-hidden="true" />

            <div className="sticker">
              <small>በ</small>
              <b>{SITE_CONFIG.priceAmount}</b>
              <small>{SITE_CONFIG.currency} ብቻ</small>
            </div>

            <img
              className="bookimg"
              id="heroImg"
              src={SITE_CONFIG.coverImage}
              alt={`${SITE_CONFIG.bookTitleAm} — ${SITE_CONFIG.bookTitleEn} eBook Cover`}
              width={900}
              height={1200}
            />

            <div className="chip c1">
              <b data-count="180">180</b>ቀን Roadmap
            </div>
            <div className="chip c2">
              <b data-count="50">50</b>Wealth Vehicles
            </div>
            <div className="chip c3">
              <b data-count="15">15</b>Poverty Traps
            </div>
          </div>
        </div>

        <a className="mouse" href="#tm" aria-label="ወደ ታች ይሸብልሉ">
          <i aria-hidden="true" />
        </a>
      </section>

      {/* Dual Typographic Kinetic Marquee */}
      <div className="tmw" id="tm" aria-hidden="true">
        <div className="tm" ref={tmRef}>
          <div className="tm-row">
            <div className="tm-track">{renderTypoItems('o', 'f', '✦', '💰')}</div>
          </div>
          <div className="tm-row">
            <div className="tm-track rev">{renderTypoItems('f', 'o', '🧠', '🚀')}</div>
          </div>
        </div>
      </div>

      {/* Dual Hover-Expanding Concept Marquee */}
      <div className="marq" aria-hidden="true">
        <div className="track">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="tool"
              style={{ '--c': item.color } as React.CSSProperties}
            >
              <b>{item.label}</b>
              <em>{item.description}</em>
            </span>
          ))}
        </div>
        <div className="track">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="tool"
              style={{ '--c': item.color } as React.CSSProperties}
            >
              <b>{item.label}</b>
              <em>{item.description}</em>
            </span>
          ))}
        </div>
      </div>
    </>
  );
};
