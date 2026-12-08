import React, { useState } from 'react';
import {
  CHAPTER_INDEX,
  CHAPTER_TABS,
  CORE_PILLARS,
} from '../data/ebookData';

export const ChaptersAndPillarsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [showFullIndex, setShowFullIndex] = useState(false);

  const handleSelectTab = (idx: number) => {
    setAutoAdvance(false);
    setActiveTab(idx);
  };

  const handleAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (e.animationName === 'tabp' && autoAdvance) {
      setActiveTab((prev) => (prev + 1) % CHAPTER_TABS.length);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const span = document.createElement('span');
    const size = Math.max(rect.width, rect.height) * 1.6;
    span.className = 'rip';
    span.style.width = `${size}px`;
    span.style.height = `${size}px`;
    span.style.left = `${e.clientX - rect.left - size / 2}px`;
    span.style.top = `${e.clientY - rect.top - size / 2}px`;
    el.appendChild(span);
    window.setTimeout(() => span.remove(), 700);
  };

  return (
    <section id="chapters">
      <div className="w psec">
        <p className="eyebrow">Interactive Chapter Explorer</p>
        <h2>
          የመጽሐፉን ምዕራፎች <span className="am">በጥልቀት ይመልከቱ</span>
        </h2>
        <p className="sub">
          መጽሐፉ ከመግቢያና ምዕራፍ 0 (የአዕምሮ ሳይንስ) ጀምሮ እስከ ምዕራፍ 18 (የትውልድ ቅርስ) ድረስ የተዋቀረ ነው።
          አንዱን ትር ይጫኑ።
        </p>

        <div
          className={`tabs${autoAdvance ? ' auto' : ''}`}
          role="tablist"
          aria-label="የምዕራፎች ማውጫ"
          onAnimationEnd={handleAnimationEnd}
        >
          {CHAPTER_TABS.map((tab, idx) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              className="tab"
              aria-selected={activeTab === idx}
              onClick={() => handleSelectTab(idx)}
            >
              {tab.tabLabel}
            </button>
          ))}
        </div>

        {CHAPTER_TABS.map((panel, idx) => (
          <div
            key={panel.id}
            role="tabpanel"
            className={`card panel${activeTab === idx ? ' on' : ''}`}
          >
            <div>
              <div className="ph">
                <span className="pic" aria-hidden="true">{panel.icon}</span>
                <div>
                  <span className="chap">{panel.chapterLabel}</span>
                  <h3>{panel.title}</h3>
                </div>
              </div>
              <p>{panel.summary}</p>
              <ul className="chk">
                {panel.bullets.map((bullet, j) => (
                  <li key={bullet} style={{ '--j': j } as React.CSSProperties}>
                    {bullet}
                  </li>
                ))}
              </ul>
              <ul className="chips">
                {panel.chips.map((chip, j) => (
                  <li key={chip} style={{ '--j': j } as React.CSSProperties}>
                    {chip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pst">
              {panel.stats.map((st, j) => (
                <div key={st.label} style={{ '--j': j } as React.CSSProperties}>
                  <b>
                    {st.value}
                    {st.suffix}
                  </b>
                  <small>{st.label}</small>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Core Learning Pillars 0-5 */}
        <div style={{ marginTop: 48 }}>
          <p className="eyebrow">Core Learning Pillars</p>
          <h3 style={{ fontSize: 'clamp(1.35rem,3vw,1.9rem)', marginBottom: 10 }}>
            የመጽሐፉ <span className="gA">ዋና ዋና ምሰሶዎች</span> (Pillars 0–5)
          </h3>
          <p className="sub" style={{ marginBottom: 16 }}>
            ሁሉም የመጽሐፉ ትምህርቶች በእነዚህ የተቀናጁ ምሰሶዎች ላይ ተገንብተዋል።
          </p>

          <div className="pillars-grid">
            {CORE_PILLARS.map((pillar) => (
              <div key={pillar.number} className="card pillar-card tilt">
                <span
                  className="pillar-badge"
                  style={{ background: pillar.gradient }}
                >
                  {pillar.number}
                </span>
                <b style={{ display: 'block', fontSize: '1rem', marginBottom: 4 }}>
                  {pillar.titleAm}
                </b>
                <small
                  style={{
                    display: 'block',
                    color: pillar.accent,
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    marginBottom: 8,
                  }}
                >
                  {pillar.titleEn}
                </small>
                <p style={{ fontSize: '0.82rem', marginBottom: 8 }}>
                  {pillar.amharicOverview}
                </p>
                <small style={{ display: 'block', fontSize: '0.73rem', color: '#8f98cc' }}>
                  {pillar.englishDeliverable}
                </small>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 28, textAlign: 'center' }}>
            <button
              type="button"
              className="cta"
              aria-expanded={showFullIndex}
              onPointerDown={handlePointerDown}
              onClick={() => setShowFullIndex((prev) => !prev)}
            >
              {showFullIndex ? (
                <>
                  ሙሉ የምዕራፎችን ማውጫ ደብቅ <em>Ch. 0–18</em>{' '}
                  <span className="ar" aria-hidden="true">▲</span>
                </>
              ) : (
                <>
                  ሙሉ የምዕራፎችን ማውጫ ክፈት <em>Ch. 0–18</em>{' '}
                  <span className="ar" aria-hidden="true">▼</span>
                </>
              )}
            </button>
          </div>

          {showFullIndex && (
            <div className="card" style={{ marginTop: 16, padding: 20 }}>
              <div className="index-grid">
                {CHAPTER_INDEX.map((entry) => (
                  <div key={entry.chapter} className="index-row">
                    <b>{entry.chapter}</b>
                    <div>
                      <span
                        style={{
                          display: 'block',
                          fontSize: '0.7rem',
                          color: 'var(--cy)',
                          fontWeight: 700,
                        }}
                      >
                        {entry.pillar}
                      </span>
                      <span style={{ fontSize: '0.83rem', color: '#dfe2fb', fontWeight: 600 }}>
                        {entry.title}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
