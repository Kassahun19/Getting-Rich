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
            <div className="card mind-meter-card tilt">
              <span className="chipn">⚡ THE POWER SPLIT · የአዕምሮ ኃይል ድርሻ</span>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>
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
                    <b className="am">5% ኃይል</b>
                  </div>
                  <div className="mind-bar-track">
                    <div
                      className="mind-bar-fill"
                      style={{ width: '10%', background: 'var(--gB)' }}
                    />
                  </div>
                </div>

                <div className="mind-bar-row">
                  <div className="mind-bar-top">
                    <span>🌌 ድብቁ አዕምሮ (Subconscious · Alpha/Theta)</span>
                    <b style={{ color: '#2ee6a8' }}>95% ኃይል</b>
                  </div>
                  <div className="mind-bar-track">
                    <div
                      className="mind-bar-fill"
                      style={{ width: '95%', background: 'var(--gD)' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="card mind-meter-card tilt">
              <span className="chipn" style={{ color: 'var(--a1)', borderColor: 'rgba(255,200,61,.4)', background: 'rgba(255,200,61,.08)' }}>
                ✨ SUPERCONSCIOUS CONNECTION
              </span>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>
                ታላቁ ሁለንተናዊ አዕምሮ (Universal Thinking Substance)
              </h3>
              <p style={{ fontSize: '0.84rem' }}>
                በዋላስ ዲ. ዋትልስ «ቅርጽ አልባ የማሰብ ችሎታ ያለው ንጥረ ነገር» የተባለው፤ ከድብቁ አዕምሯችን ጋር
                በመገናኘት አዳዲስ የፈጠራ ሀሳቦችን (Inspiration) እና የሀብት ዕድሎችን የሚልክልን ታላቅ ምንጭ ነው።
              </p>
              <div className="fm" style={{ marginTop: 8 }}>
                ግልጽ የአሁን-ጊዜ ዓረፍተ ነገር + ስሜት + ድግግሞሽ = Subconscious Shift
              </div>
            </div>
          </div>

          <div className="tabs" role="tablist" style={{ marginTop: 24 }}>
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
            <div className="card" style={{ padding: 20 }}>
              <div className="mind-table">
                <div className="mind-row head">
                  <span>መለኪያ (Dimension)</span>
                  <span>ንቁ አዕምሮ (Conscious 5%)</span>
                  <span>ድብቁ አዕምሮ (Subconscious 95%)</span>
                </div>
                {MIND_SCIENCE_COMPARISON.map((row) => (
                  <div key={row.dimension} className="mind-row">
                    <strong style={{ color: 'var(--a1)' }}>{row.dimension}</strong>
                    <span style={{ color: 'var(--mu)' }}>{row.conscious}</span>
                    <span style={{ color: 'var(--tx)', fontWeight: 600 }}>{row.subconscious}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mindTab === 'paradigm' && (
            <div className="card" style={{ padding: 20 }}>
              <div className="mind-table">
                <div className="mind-row head" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  <span style={{ color: '#ff8a99' }}>✕ የድህነትና ውስንነት ፓራዳይም</span>
                  <span style={{ color: '#2ee6a8' }}>✓ የሀብታምነት ሳይንስ ፓራዳይም ሺፍት</span>
                </div>
                {PARADIGM_SHIFTS.map((item, idx) => (
                  <div
                    key={idx}
                    className="mind-row"
                    style={{ gridTemplateColumns: '1fr 1fr' }}
                  >
                    <span style={{ color: '#ffb3bd' }}>{item.oldParadigm}</span>
                    <span style={{ color: '#c4f7e6', fontWeight: 600 }}>{item.newParadigm}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mindTab === 'repetition' && (
            <div className="card" style={{ padding: 20 }}>
              <div className="rep-steps">
                {REPETITION_STEPS.map((st) => (
                  <div key={st.step} className="rep-card">
                    <span className="rn">{st.step}</span>
                    <b style={{ display: 'block', fontSize: '0.9rem', marginBottom: 4 }}>
                      {st.titleAm}
                    </b>
                    <small style={{ display: 'block', color: 'var(--cy)', fontSize: '0.72rem', fontWeight: 700, marginBottom: 8 }}>
                      {st.titleEn}
                    </small>
                    <p style={{ fontSize: '0.78rem', margin: 0 }}>{st.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
