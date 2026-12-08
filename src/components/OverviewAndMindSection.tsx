import React, { useState } from 'react';
import {
  CORE_AXIOM,
  CREDIBILITY_STATS,
  MIND_SCIENCE_COMPARISON,
  PARADIGM_SHIFTS,
  REPETITION_STEPS,
} from '../data/ebookData';

export const OverviewAndMindSection: React.FC = () => {
  const [mindTab, setMindTab] = useState<'mind' | 'paradigm' | 'repetition'>('mind');

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.setProperty('--ry', `${((px - 0.5) * 8).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - py) * 8).toFixed(2)}deg`);
  };

  const handleCardLeave = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <>
      {/* 04 & 05: Verifiable Book Stats + Core Philosophy Axiom */}
      <section>
        <div className="w">
          <p className="eyebrow">Inside the Master Edition</p>
          <h2>
            በአንድ መጽሐፍ ውስጥ <span className="am">ሙሉ የሀብት ሳይንስ</span>
          </h2>
          <p className="sub">
            ከንቁና ድብቁ አዕምሮ ፓራዳይም ሺፍት እስከ 50 የሀብት መንገዶች እና የ180 ቀን ካርታ፤ ለመማር፣ አስተሳሰብን
            ለመቅረጽ እና በተግባር ለመበልጸግ የሚያስፈልገው ሁሉ በአንድ ቦታ።
          </p>

          <div className="stats">
            {CREDIBILITY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="card stat tilt"
                style={{ '--g': stat.gradient, '--w': stat.barWidth } as React.CSSProperties}
              >
                <span className="si" aria-hidden="true">{stat.icon}</span>
                <b data-count={stat.value} data-suf={stat.suffix}>
                  {stat.value}
                  {stat.suffix}
                </b>
                <span className="sn">{stat.label}</span>
                <small className="sd">{stat.sublabel}</small>
                <i className="bar" />
              </div>
            ))}
          </div>

          <div className="card promise">
            <i className="gl pg" aria-hidden="true" />
            <span className="chipn">{CORE_AXIOM.badge}</span>
            <h3>{CORE_AXIOM.headline}</h3>
            <p>{CORE_AXIOM.quote}</p>
            <div className="three">
              {CORE_AXIOM.steps.map((step, idx) => (
                <div
                  key={step.num}
                  className="mini"
                  style={{ '--n': idx } as React.CSSProperties}
                >
                  <span className="num">{step.num}</span>
                  <div>
                    <b>{step.title}</b>
                    <small>{step.sub}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 0: Mind Science & Paradigm Shift Deep Highlight */}
      <section id="mind">
        <div className="w">
          <p className="eyebrow">Chapter 0 · Mind Science &amp; Paradigm Shift</p>
          <h2>
            ንቁ አዕምሮ <span className="gB">(5%)</span> vs. ድብቁ አዕምሮ{' '}
            <span className="gA">(95%)</span>
          </h2>
          <p className="sub">
            99% ሰዎች የሚሳሳቱት የትኛውን አዕምሮ Shift ማድረግ እንዳለባቸው ስለማያውቁ ነው። ንቁ አዕምሮ ዘር ዘሪ ነው፤
            ድብቁ አዕምሮ ግን ለም መሬት ነው — የ95% ባህሪያችንን እና ውጤታችንን ይቆጣጠራል።
          </p>

          <div className="mind-grid">
            <div
              className="card mind-meter-card tilt"
              style={{ '--mg': 'var(--gD)' } as React.CSSProperties}
            >
              <span className="chipn">⚡ THE POWER SPLIT · የአዕምሮ ኃይል ድርሻ</span>
              <h3 style={{ fontSize: '1.18rem', marginBottom: 8 }}>
                ድብቁን አዕምሮ ሳይቀይሩ ሕይወት አይቀየርም
              </h3>
              <p style={{ fontSize: '0.84rem', marginBottom: 14 }}>
                ንቁ አዕምሮ በሰከንድ 40–50 መረጃ ብቻ ሲያስተናግድ፣ ድብቁ አዕምሮ ከ40 ሚሊዮን በላይ መረጃዎችን
                በራስ-ሰር ያስፈጽማል።
              </p>

              <div className="mind-split">
                <div className="mind-bar-row">
                  <div className="mind-bar-top">
                    <span>🧠 ንቁ አዕምሮ (Conscious · Beta State)</span>
                    <b className="am">5% ኃይል · 40–50/sec</b>
                  </div>
                  <div className="mind-bar-track">
                    <div
                      className="mind-bar-fill"
                      style={{ width: '10%', background: 'var(--gB)' }}
                    />
                  </div>
                </div>

                <div className="mind-bar-row" style={{ borderColor: 'rgba(46, 230, 168, 0.34)' }}>
                  <div className="mind-bar-top">
                    <span>🌌 ድብቁ አዕምሮ (Subconscious · Alpha/Theta)</span>
                    <b style={{ color: '#2ee6a8' }}>95% ኃይል · 40M+/sec</b>
                  </div>
                  <div className="mind-bar-track">
                    <div
                      className="mind-bar-fill glow-bar"
                      style={{ width: '95%' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="card mind-meter-card super tilt"
              style={{ '--mg': 'var(--gA)', '--dl': '1.2s' } as React.CSSProperties}
            >
              <span
                className="chipn"
                style={{
                  color: 'var(--a1)',
                  borderColor: 'rgba(255,200,61,.4)',
                  background: 'rgba(255,200,61,.08)',
                }}
              >
                ✨ SUPERCONSCIOUS CONNECTION
              </span>
              <h3 style={{ fontSize: '1.18rem', marginBottom: 8 }}>
                ታላቁ ሁለንተናዊ አዕምሮ (Universal Thinking Substance)
              </h3>
              <p style={{ fontSize: '0.84rem' }}>
                በዋላስ ዲ. ዋትልስ «ቅርጽ አልባ የማሰብ ችሎታ ያለው ንጥረ ነገር» የተባለው፤ ከድብቁ አዕምሯችን ጋር
                በመገናኘት አዳዲስ የፈጠራ ሀሳቦችን (Inspiration) እና የሀብት ዕድሎችን የሚልክልን ታላቅ ምንጭ ነው።
              </p>
              <div className="fm" style={{ marginTop: 12 }}>
                ግልጽ የአሁን-ጊዜ ዓረፍተ ነገር + ስሜት + ድግግሞሽ = Subconscious Shift
              </div>
            </div>
          </div>

          <div className="tabs" role="tablist" style={{ marginTop: 26 }}>
            <button
              type="button"
              role="tab"
              className="tab"
              aria-selected={mindTab === 'mind'}
              onClick={() => setMindTab('mind')}
            >
              ንቁ vs. ድብቁ አዕምሮ (6 ልዩነቶች)
            </button>
            <button
              type="button"
              role="tab"
              className="tab"
              aria-selected={mindTab === 'paradigm'}
              onClick={() => setMindTab('paradigm')}
            >
              ፓራዳይም ሺፍት (አሮጌ vs. አዲስ)
            </button>
            <button
              type="button"
              role="tab"
              className="tab"
              aria-selected={mindTab === 'repetition'}
              onClick={() => setMindTab('repetition')}
            >
              በድግግሞሽ የመቅረጽ 5 እርምጃዎች
            </button>
          </div>

          {mindTab === 'mind' && (
            <div className="card mind-panel-shell">
              <div className="mind-legend">
                <span style={{ color: '#9ba5d8' }}>🧠 ንቁ አዕምሮ (Conscious · 5% ኃይል)</span>
                <span className="mind-legend-vs">VS</span>
                <span style={{ color: '#2ee6a8' }}>🌌 ድብቁ አዕምሮ (Subconscious · 95% ኃይል)</span>
              </div>

              <div className="mind-compare-grid">
                {MIND_SCIENCE_COMPARISON.map((row, idx) => (
                  <article
                    key={row.dimension}
                    className="mind-card-row tilt"
                    style={{ '--j': idx } as React.CSSProperties}
                    onPointerMove={handleCardMove}
                    onPointerLeave={handleCardLeave}
                  >
                    <span className="mind-card-wm" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div className="mind-card-top">
                      <div className="mind-card-title">
                        <span className="mind-card-ic" aria-hidden="true">
                          {row.icon ?? '⚡'}
                        </span>
                        <strong>{row.dimension}</strong>
                      </div>
                      {row.metricBadge && (
                        <span className="mind-metric-tag">{row.metricBadge}</span>
                      )}
                    </div>

                    <div className="mind-card-sides">
                      <div className="mind-side conscious">
                        <small>ንቁ አዕምሮ (5%)</small>
                        <p>{row.conscious}</p>
                      </div>
                      <span className="mind-bridge" aria-hidden="true">⇄</span>
                      <div className="mind-side subconscious">
                        <small>ድብቁ አዕምሮ (95%)</small>
                        <p>{row.subconscious}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div
                className="mind-takeaway tilt"
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
              >
                <div className="mind-takeaway-inner">
                  <div className="takeaway-orb" aria-hidden="true">
                    💡
                  </div>
                  <div className="takeaway-body">
                    <span className="takeaway-kicker">
                      ⚡ THE CORE SECRET · ዋናው ሚስጥር (ምዕራፍ 0)
                    </span>
                    <p className="takeaway-text">
                      ንቁ አዕምሮ በንባብና በሎጂክ ይማራል፤ ድብቁ አዕምሮ ግን መቃወም ስለማይችል{' '}
                      <span className="takeaway-hl-gold">በምስል፣ በስሜትና በድግግሞሽ</span>{' '}
                      የምትዘራውን ሁሉ ወደ{' '}
                      <span className="takeaway-hl-emerald">95% የሕይወት ውጤት</span>{' '}
                      ይቀይረዋል።
                    </p>
                  </div>
                  <div className="takeaway-crest">
                    <b>95%</b>
                    <small>SUBCONSCIOUS LAW</small>
                  </div>
                </div>
              </div>
            </div>
          )}

          {mindTab === 'paradigm' && (
            <div className="card mind-panel-shell">
              <div className="paradigm-list">
                {PARADIGM_SHIFTS.map((item, idx) => (
                  <article
                    key={idx}
                    className="paradigm-card tilt"
                    style={{ '--j': idx } as React.CSSProperties}
                    onPointerMove={handleCardMove}
                    onPointerLeave={handleCardLeave}
                  >
                    <div className="paradigm-old">
                      <small>✕ አሮጌ የውስንነት ፕሮግራም</small>
                      {item.oldParadigm}
                    </div>
                    <span className="paradigm-arrow">SHIFT ➜</span>
                    <div className="paradigm-new">
                      <small>✓ የሀብታምነት ሳይንስ ፓራዳይም</small>
                      {item.newParadigm}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {mindTab === 'repetition' && (
            <div className="card mind-panel-shell">
              <div className="rep-steps">
                {REPETITION_STEPS.map((st, idx) => (
                  <article
                    key={st.step}
                    className="rep-card tilt"
                    style={{ '--j': idx } as React.CSSProperties}
                    onPointerMove={handleCardMove}
                    onPointerLeave={handleCardLeave}
                  >
                    <span className="rn">{st.step}</span>
                    <b style={{ display: 'block', fontSize: '0.94rem', marginBottom: 4 }}>
                      {st.titleAm}
                    </b>
                    <small
                      style={{
                        display: 'block',
                        color: 'var(--cy)',
                        fontSize: '0.73rem',
                        fontWeight: 700,
                        marginBottom: 8,
                      }}
                    >
                      {st.titleEn}
                    </small>
                    <p style={{ fontSize: '0.8rem', margin: 0, lineHeight: 1.55 }}>{st.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
