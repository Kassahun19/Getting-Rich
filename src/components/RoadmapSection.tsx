import React, { useState } from 'react';
import {
  DAILY_SCHEDULE,
  MONK_MODE_RULES,
  ROADMAP_PHASES,
} from '../data/ebookData';

export const RoadmapSection: React.FC = () => {
  const [subView, setSubView] = useState<'phases' | 'rules' | 'schedule'>('phases');

  return (
    <section id="roadmap">
      <div className="w">
        <div className="two">
          <div>
            <p className="eyebrow">6-Month Disappearance · Days 1–180</p>
            <h2>
              ለ6 ወር <span className="am">ተሰወር፣</span> በ180 ቀን{' '}
              <span className="gB">ውጤቱን ዕይ</span>
            </h2>
            <p>
              «ለ 6 ወራት ይህን አድርግና ውጤቱን ዕይ» የሚለውን ቃልኪዳን ወደ ተግባር ለመቀየር፣ 180ዎቹን ቀናት
              በሦስት ምዕራፎች (ወር 1–2፣ ወር 3–4፣ ወር 5–6)፣ በ5ቱ Monk-Mode ህጎች እና ከንጋቱ 5:00 AM
              ጀምሮ በተቀመጠ የዕለት ሰዓት ሰሌዳ ይተገበራል።
            </p>
          </div>

          <div className="card">
            <h3
              style={{
                fontSize: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>6-Month Monk-Mode Cycle</span>
              <span className="am" style={{ fontSize: '0.75rem' }}>
                ቀን 1 → ቀን 180
              </span>
            </h3>

            <div className="days" aria-label="የ6 ወር የለውጥ ዑደት">
              {['ወር 1', 'ወር 2', 'ወር 3', 'ወር 4', 'ወር 5', 'ወር 6'].map((label, i) => (
                <div key={label} style={{ '--i': i } as React.CSSProperties}>
                  {label}
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: '0.9rem', marginBottom: 10 }}>
              180-Day Execution Progress
            </h3>
            <div className="bars">
              <span>
                <i style={{ '--k': 0 } as React.CSSProperties} />
                ቀን 1–60
              </span>
              <span>
                <i style={{ '--k': 1 } as React.CSSProperties} />
                ቀን 61–120
              </span>
              <span>
                <i style={{ '--k': 2 } as React.CSSProperties} />
                ቀን 121–180
              </span>
            </div>
            <p className="road">
              <b>Purge &amp; Foundation</b> → <b>Traction &amp; Cash Flow</b> →{' '}
              <b>Systemize &amp; Multiply</b>
            </p>
          </div>
        </div>

        <div className="tabs" role="tablist" style={{ marginTop: 28 }}>
          <button
            type="button"
            role="tab"
            className="tab"
            aria-selected={subView === 'phases'}
            onClick={() => setSubView('phases')}
          >
            3ቱ የ180 ቀን ምዕራፎች
          </button>
          <button
            type="button"
            role="tab"
            className="tab"
            aria-selected={subView === 'rules'}
            onClick={() => setSubView('rules')}
          >
            5ቱ የመሰወር ህጎች (Monk-Mode Rules)
          </button>
          <button
            type="button"
            role="tab"
            className="tab"
            aria-selected={subView === 'schedule'}
            onClick={() => setSubView('schedule')}
          >
            ዕለታዊ የጊዜ ሰሌዳ (5:00 AM – 9:00 PM)
          </button>
        </div>

        {subView === 'phases' && (
          <div className="phase-grid">
            {ROADMAP_PHASES.map((ph) => (
              <div key={ph.phase} className="card tilt" style={{ padding: 22 }}>
                <span className="chap">{ph.days}</span>
                <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>{ph.phase}</h3>
                <small
                  style={{
                    display: 'block',
                    color: 'var(--a1)',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    marginBottom: 10,
                  }}
                >
                  {ph.titleEn}
                </small>
                <p style={{ fontSize: '0.82rem', marginBottom: 12 }}>{ph.objective}</p>
                <ul className="chk" style={{ marginBottom: 0 }}>
                  {ph.actions.map((act) => (
                    <li key={act} style={{ fontSize: '0.82rem' }}>
                      {act}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {subView === 'rules' && (
          <div className="card" style={{ padding: 22 }}>
            <div className="mind-table">
              <div className="mind-row head">
                <span>የመሰወር ህግ</span>
                <span style={{ color: '#ff8a99' }}>ተራው ሰው (Ordinary)</span>
                <span style={{ color: '#2ee6a8' }}>ለ6 ወር የተሰወረው (Monk Mode)</span>
              </div>
              {MONK_MODE_RULES.map((rule) => (
                <div key={rule.num} className="mind-row">
                  <strong style={{ color: 'var(--a1)' }}>
                    {rule.num}. {rule.title}
                  </strong>
                  <span style={{ color: '#ffb3bd' }}>{rule.ordinary}</span>
                  <span style={{ color: '#c4f7e6', fontWeight: 600 }}>{rule.monkMode}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {subView === 'schedule' && (
          <div className="card" style={{ padding: 22 }}>
            <div className="schedule-grid">
              {DAILY_SCHEDULE.map((blk) => (
                <div key={blk.timeEn} className="schedule-row">
                  <div>
                    <b style={{ display: 'block', color: 'var(--a1)', fontSize: '0.86rem' }}>
                      {blk.timeAm}
                    </b>
                    <small style={{ color: 'var(--cy)', fontSize: '0.74rem', fontWeight: 700 }}>
                      {blk.timeEn}
                    </small>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--tx)', fontWeight: 600 }}>
                    {blk.protocol}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--mu)' }}>
                    🎯 {blk.purpose}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
