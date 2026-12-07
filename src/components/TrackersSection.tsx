import React from 'react';
import { PRINTABLE_TRACKERS } from '../data/ebookData';
import { CtaLink } from './CtaLink';

export const TrackersSection: React.FC = () => {
  return (
    <section id="trackers">
      <div className="w">
        <p className="eyebrow">Chapter 13 · Print-Ready Worksheets</p>
        <h2>
          <span data-count="6">6</span> <span className="am">Printable</span> ቅጾች —
          በየቀኑ ይለኩ፣ ያሳድጉ
        </h2>
        <p className="sub">
          አትመው (Print) ወይም በደብተርዎ ገልብጠው ለ180 ቀናት በየዕለቱ የሚሞሏቸው ተግባራዊ የሀብት፣
          የልማድ እና የፋይናንስ መከታተያ ቅጾች።
        </p>

        <div className="trkhead">
          <span className="q">«የማይለካ ነገር አያድግም!»</span>
        </div>

        <div className="trk2">
          {PRINTABLE_TRACKERS.map((tracker) => (
            <div
              key={tracker.num}
              className="card tcard tilt"
              style={
                {
                  '--g': tracker.gradient,
                  '--s': tracker.shadow,
                  '--dl': tracker.delay,
                } as React.CSSProperties
              }
            >
              <span className="tn" aria-hidden="true">{tracker.num}</span>
              <span className="tic" aria-hidden="true">{tracker.icon}</span>
              <b>{tracker.title}</b>
              <small
                style={{
                  display: 'block',
                  color: 'var(--a1)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  marginBottom: 6,
                }}
              >
                {tracker.titleAm}
              </small>
              <p>{tracker.description}</p>
              <div className="sk" aria-hidden="true">
                {tracker.bars.map((w, k) => (
                  <i key={k} style={{ '--w': w, '--k': k } as React.CSSProperties} />
                ))}
              </div>
              <span className="tag">PRINTABLE FORM {tracker.num} ↗</span>
            </div>
          ))}
        </div>

        {/* Appendix Highlights from Ch. 14 */}
        <div className="three" style={{ marginBottom: 26 }}>
          <div className="mini" style={{ '--n': 0 } as React.CSSProperties}>
            <span className="num">✓</span>
            <div>
              <b>8-Point Readiness Checklist</b>
              <small>የ6 ወር መሰወር ዝግጁነት ፈተና (Ch. 14.1)</small>
            </div>
          </div>
          <div className="mini" style={{ '--n': 1 } as React.CSSProperties}>
            <span className="num">📖</span>
            <div>
              <b>Bilingual Wealth Glossary</b>
              <small>የሀብት ቃላት መፍቻ በአማርኛና እንግሊዝኛ (Ch. 14.2)</small>
            </div>
          </div>
          <div className="mini" style={{ '--n': 2 } as React.CSSProperties}>
            <span className="num">🏆</span>
            <div>
              <b>Mastery Completion Certificate</b>
              <small>የ6 ወር የለውጥ ጉዞ የብቃት ምስክር ወረቀት (p. 38)</small>
            </div>
          </div>
        </div>

        <CtaLink className="cta sm">
          ሁሉንም <span data-count="6">6</span> ቅጾች ከመጽሐፉ ጋር ያግኙ{' '}
          <span className="ar" aria-hidden="true">→</span>
        </CtaLink>
      </div>
    </section>
  );
};
