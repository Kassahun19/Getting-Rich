import React, { useState } from 'react';
import { READER_PROFILES } from '../data/ebookData';
import { CtaLink } from './CtaLink';

export const AudienceSection: React.FC = () => {
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);

  const spawnBurst = (x: number, y: number) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#ffd34d', '#2ee6a8', '#ec4899', '#22d3ee', '#7c6bff'];
    for (let i = 0; i < 10; i++) {
      const span = document.createElement('span');
      const angle = (i / 10) * Math.PI * 2;
      const radius = 40 + Math.random() * 40;
      span.className = 'bp';
      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
      span.style.background = colors[i % colors.length];
      span.style.setProperty('--bx', `${Math.cos(angle) * radius}px`);
      span.style.setProperty('--by', `${Math.sin(angle) * radius}px`);
      document.body.appendChild(span);
      window.setTimeout(() => span.remove(), 750);
    }
  };

  const toggleProfile = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const isAdding = !selectedIndices.includes(idx);
    if (isAdding) {
      let x = e.clientX;
      let y = e.clientY;
      if (!e.detail) {
        const r = e.currentTarget.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      spawnBurst(x, y);
      setSelectedIndices((prev) => [...prev, idx]);
    } else {
      setSelectedIndices((prev) => prev.filter((item) => item !== idx));
    }
  };

  const count = selectedIndices.length;

  return (
    <section id="who">
      <div className="w">
        <p className="eyebrow">Who it&apos;s for</p>
        <h2>
          ይህ መጽሐፍ <span className="gC">ለማን</span> የተዘጋጀ ነው?
        </h2>
        <p className="sub">
          የሚመስልዎትን መግለጫ ይጫኑና መጽሐፉ ለእርስዎ ጉዞ እንዴት እንደተዘጋጀ ይመልከቱ።
        </p>

        <div className="who">
          {READER_PROFILES.map((profile, idx) => {
            const pressed = selectedIndices.includes(idx);
            return (
              <button
                key={profile.title}
                type="button"
                className="card wc tilt"
                aria-pressed={pressed}
                style={
                  {
                    '--g': profile.gradient,
                    '--s': profile.shadow,
                    '--dl': profile.delay,
                  } as React.CSSProperties
                }
                onClick={(e) => toggleProfile(idx, e)}
              >
                <span className="wi" aria-hidden="true">{profile.icon}</span>
                <span className="wt">
                  <b>{profile.title}</b>
                  <small>{profile.description}</small>
                </span>
                <span className="wk" aria-hidden="true">✓</span>
              </button>
            );
          })}
        </div>

        <div className={`wsel${count > 0 ? ' ok' : ''}`}>
          <span>
            {count > 0
              ? `🎉 ይህ መጽሐፍ ለእርስዎ ተዘጋጅቷል! (${count} / ${READER_PROFILES.length} ተመርጧል)`
              : '👆 የሚመስልዎትን ይምረጡ — ይህ መጽሐፍ ለእርስዎ መሆኑን ይመልከቱ።'}
          </span>
          <CtaLink className="cta sm">
            መጽሐፉን ያግኙ <span className="ar" aria-hidden="true">→</span>
          </CtaLink>
        </div>
      </div>
    </section>
  );
};
