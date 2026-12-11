import React, { useMemo, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  POVERTY_TRAPS,
  WEALTH_VEHICLES,
  WEALTH_VEHICLE_CATEGORIES,
} from '../data/ebookData';
import { CtaLink } from './CtaLink';

const CATEGORY_THEME: Record<
  'digital' | 'knowledge' | 'commerce' | 'remote' | 'investing',
  { gradient: string; accent: string; shadow: string; defaultIcon: string; defaultEdge: string }
> = {
  digital: {
    gradient: 'linear-gradient(135deg, #ffd34d, #ff9d0a)',
    accent: '#ffd34d',
    shadow: 'rgba(255, 180, 40, 0.35)',
    defaultIcon: '⚡',
    defaultEdge: '0 ካፒታል · በክህሎት ላይ የተመሠረተ ፈጣን ገቢ',
  },
  knowledge: {
    gradient: 'linear-gradient(135deg, #00e5ff, #6b7cff)',
    accent: '#00e5ff',
    shadow: 'rgba(0, 229, 255, 0.32)',
    defaultIcon: '📚',
    defaultEdge: 'አንድ ጊዜ ተሠርቶ · ለሺዎች ደጋግሞ የሚሸጥ',
  },
  commerce: {
    gradient: 'linear-gradient(135deg, #f472b6, #a855f7)',
    accent: '#f472b6',
    shadow: 'rgba(236, 72, 153, 0.32)',
    defaultIcon: '🛍️',
    defaultEdge: 'ተደጋጋሚ የገበያ ፍላጎት · በብራንድ የሚያድግ ገቢ',
  },
  remote: {
    gradient: 'linear-gradient(135deg, #2ee6a8, #00e5ff)',
    accent: '#2ee6a8',
    shadow: 'rgba(46, 230, 168, 0.32)',
    defaultIcon: '🌍',
    defaultEdge: 'ያለ ሱቅ ኪራይ · ዓለም አቀፍ ወይም ቀጥታ አገልግሎት',
  },
  investing: {
    gradient: 'linear-gradient(135deg, #ffd34d, #7c6bff)',
    accent: '#c4b5fd',
    shadow: 'rgba(124, 107, 255, 0.35)',
    defaultIcon: '💎',
    defaultEdge: 'ዘላቂ ሀብት (Asset) · የረጅም ጊዜ Compounding',
  },
};

const VEHICLE_META: Record<string, { icon: string; edge: string }> = {
  W1: { icon: '🤖', edge: 'ያለ ከፍተኛ ካፒታል · ለንግዶች የጊዜ ቁጠባና B2B ክፍያ' },
  W2: { icon: '✍️', edge: 'በሽያጭ ጽሑፍ ብቻ · የሽያጭ መጨመርና ኮሚሽን ዕድል' },
  W3: { icon: '🎬', edge: 'ከፍተኛ የማኅበራዊ ሚዲያ ፍላጎት · ወርሃዊ ኮንትራት' },
  W4: { icon: '🌐', edge: 'ፈጣን ርክክብ · በፕሮጀክትና በጥገና ተከታታይ ገቢ' },
  W5: { icon: '📣', edge: 'ለድርጅቶች ቀጥታ ሽያጭ · ከውጤት ጋር የሚያድግ ኮሚሽን' },
  W6: { icon: '🎨', edge: 'ለአዳዲስ ንግዶች የማያቋርጥ ፍላጎት · የብራንድ ጥቅል' },
  W7: { icon: '🤝', edge: '0 ካፒታል · ከትላልቅ B2B ሽያጮች ከፍተኛ ኮሚሽን' },
  W8: { icon: '📊', edge: 'ለነጋዴዎች ወሳኝ ቁጥጥር · የሲስተምና የማማከር ክፍያ' },
  W9: { icon: '📈', edge: 'በመረጃ የተደገፈ ትርፍ · ከፍተኛ ዋጋ ያለው BI አገልግሎት' },
};

export const TrapsAndVehiclesSection: React.FC = () => {
  const [sectionTab, setSectionTab] = useState<'vehicles' | 'traps'>('vehicles');
  const [vehicleCat, setVehicleCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.setProperty('--ry', `${((px - 0.5) * 9).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - py) * 9).toFixed(2)}deg`);
  };

  const handleCardLeave = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const filteredVehicles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WEALTH_VEHICLES.filter((v) => {
      const catMatch = vehicleCat === 'all' || v.category === vehicleCat;
      const textMatch =
        !q ||
        v.id.toLowerCase().includes(q) ||
        v.title.toLowerCase().includes(q) ||
        v.executionPath.toLowerCase().includes(q) ||
        v.categoryLabel.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [vehicleCat, searchQuery]);

  const displayedVehicles = filteredVehicles.slice(0, 3);
  const lockedInCategory = Math.max(0, filteredVehicles.length - displayedVehicles.length);
  const totalLocked = Math.max(0, WEALTH_VEHICLES.length - displayedVehicles.length);

  return (
    <section id="vehicles">
      <div className="w">
        <p className="eyebrow">Chapters 10 &amp; 11 · Guardrails &amp; Vehicles</p>
        <h2>
          15 <span style={{ color: '#ff7a8c' }}>የድህነት ወጥመዶች</span> እና 50{' '}
          <span className="gA">የሀብት መንገዶች</span>
        </h2>
        <p className="sub">
          ሀብትን የሚገድሉ 15 ልማዶችን ከሳይንሳዊ መዳኛዎቻቸው ጋር ይወቁ፤ በ6 ወር ውስጥ ትኩረት ሰጥተው
          ሊገነቧቸው ከሚችሏቸው 50 የሀብት መንገዶች (W1–W50) ውስጥ አንዱን ይምረጡ።
        </p>

        <div className="tabs" role="tablist" aria-label="ወጥመዶች እና የሀብት መንገዶች">
          <button
            type="button"
            role="tab"
            className="tab"
            aria-selected={sectionTab === 'vehicles'}
            onClick={() => setSectionTab('vehicles')}
          >
            💎 50 የሀብት መንገዶች (ምዕራፍ 11)
          </button>
          <button
            type="button"
            role="tab"
            className="tab"
            aria-selected={sectionTab === 'traps'}
            onClick={() => setSectionTab('traps')}
          >
            🚨 15 የድህነት ወጥመዶችና መዳኛቸው (ምዕራፍ 10)
          </button>
        </div>

        {sectionTab === 'vehicles' && (
          <div>
            <div className="vehicle-rule-bar">
              <b>🎯 የምዕራፍ 11 ወርቃማ መርህ፦</b>
              <span>
                50ውን መንገድ በአንድ ጊዜ አትሞክር — አንዱን ብቻ መርጠህ ለ180 ቀናት (6 ወር) ጥልቅ ትኩረት ስጠው!
              </span>
            </div>

            <div className="vehicles-toolbar">
              <div className="tabs" style={{ marginBottom: 0 }}>
                {WEALTH_VEHICLE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    className="tab"
                    style={{ padding: '7px 14px', fontSize: '0.74rem' }}
                    aria-selected={vehicleCat === cat.id}
                    onClick={() => setVehicleCat(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div
                className="vehicle-search-shell"
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
              >
                <div className="vehicle-search-inner">
                  <div className="search-input-row">
                    <span className="search-orb" aria-hidden="true">
                      🔍
                    </span>
                    <input
                      type="search"
                      className="search-box"
                      placeholder="የሚፈልጉትን የሀብት መንገድ በአማርኛ ወይም English ይፈልጉ (ለምሳሌ፦ AI, Copywriting, Freelancing, SaaS)..."
                      aria-label="50 የሀብት መንገዶችን ፈልግ"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery.trim().length > 0 && (
                      <button
                        type="button"
                        className="search-clear-btn"
                        onClick={() => setSearchQuery('')}
                      >
                        ✕ አጽዳ
                      </button>
                    )}
                    <span className="search-count-badge">
                      ✨ {displayedVehicles.length} / {filteredVehicles.length} ቅድመ-ዕይታ
                    </span>
                  </div>

                  <div className="search-hints">
                    <span className="search-hints-label">⚡ ፈጣን ፍለጋ (Quick Pick)፦</span>
                    {[
                      { label: '🤖 AI', query: 'AI' },
                      { label: '✍️ Copywriting', query: 'Copywriting' },
                      { label: '🌐 Web', query: 'Web' },
                      { label: '📚 eBooks', query: 'eBooks' },
                      { label: '🌍 Freelancing', query: 'Freelancing' },
                      { label: '💎 SaaS', query: 'SaaS' },
                    ].map((hint) => {
                      const isActive =
                        searchQuery.trim().toLowerCase() === hint.query.toLowerCase();
                      return (
                        <button
                          key={hint.query}
                          type="button"
                          className={`search-hint-btn${isActive ? ' active' : ''}`}
                          onClick={() => setSearchQuery(isActive ? '' : hint.query)}
                        >
                          {hint.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {filteredVehicles.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: 30 }}>
                <p style={{ margin: 0 }}>
                  ለ «{searchQuery}» የሚዛመድ የሀብት መንገድ አልተገኘም። ሌላ ቃል ይሞክሩ።
                </p>
              </div>
            ) : (
              <>
                <div className="vehicles-grid">
                  {displayedVehicles.map((v, idx) => {
                    const theme = CATEGORY_THEME[v.category];
                    const meta = VEHICLE_META[v.id];
                    const icon = meta?.icon ?? theme.defaultIcon;
                    const edge = meta?.edge ?? theme.defaultEdge;

                    return (
                      <article
                        key={`${v.id}-${vehicleCat}-${searchQuery}`}
                        className="vehicle-card tilt"
                        style={
                          {
                            '--j': idx,
                            '--vg': theme.gradient,
                            '--va': theme.accent,
                            '--vs': theme.shadow,
                          } as React.CSSProperties
                        }
                        onPointerMove={handleCardMove}
                        onPointerLeave={handleCardLeave}
                      >
                        <span className="vehicle-wm" aria-hidden="true">
                          {v.id}
                        </span>

                        <div className="vehicle-head">
                          <div className="vehicle-id-wrap">
                            <span className="vehicle-ic" aria-hidden="true">
                              {icon}
                            </span>
                            <span className="vehicle-id">{v.id}</span>
                          </div>
                          <small className="vehicle-cat">· {v.categoryLabel}</small>
                        </div>

                        <b className="vehicle-title">{v.title}</b>
                        <p className="vehicle-desc">{v.executionPath}</p>

                        <div className="vehicle-edge">
                          <span aria-hidden="true">✦</span>
                          <span>{edge}</span>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {totalLocked > 0 && (
                  <div className="vehicle-lock-box">
                    <p className="vehicle-lock-note">
                      🔒 በቅድመ-ዕይታ <b>{displayedVehicles.length}</b> የሀብት መንገዶች ብቻ ቀርበዋል።{' '}
                      {vehicleCat !== 'all' && lockedInCategory > 0 ? (
                        <>
                          በዚህ ዘርፍ ውስጥ ያሉትን ቀሪ <b>{lockedInCategory}</b> መንገዶችንና ሙሉ{' '}
                          <b>{WEALTH_VEHICLES.length}</b> የሀብት መንገዶችን ለመክፈት መጽሐፉን ይግዙ።
                        </>
                      ) : (
                        <>
                          የተቀሩትን <b>{totalLocked}</b> የሀብት መንገዶችን (ጠቅላላ{' '}
                          <b>{WEALTH_VEHICLES.length}</b>) ለማግኘት መጽሐፉን ይግዙ።
                        </>
                      )}
                    </p>
                    <CtaLink className="cta">
                      {vehicleCat !== 'all' && lockedInCategory > 0
                        ? `ቀሪዎቹን ${lockedInCategory} (እና ሁሉንም ${WEALTH_VEHICLES.length}) ለማየት ይግዙ`
                        : `ሁሉንም ${WEALTH_VEHICLES.length} የሀብት መንገዶችን ለማየት ይግዙ`}{' '}
                      <em>
                        {totalLocked} ቀሪ · {SITE_CONFIG.priceAmount} {SITE_CONFIG.currency}
                      </em>{' '}
                      <span className="ar" aria-hidden="true">→</span>
                    </CtaLink>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {sectionTab === 'traps' && (
          <div>
            <div className="traps-grid">
              {POVERTY_TRAPS.slice(0, 3).map((item, idx) => (
                <article
                  key={item.num}
                  className="trap-card tilt"
                  style={{ '--j': idx } as React.CSSProperties}
                  onPointerMove={handleCardMove}
                  onPointerLeave={handleCardLeave}
                >
                  <span className="trap-wm" aria-hidden="true">
                    {item.num}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <span className="trap-num">{item.num}</span>
                    <small
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: '#ff8a99',
                        letterSpacing: '0.1em',
                      }}
                    >
                      ⚠️ POVERTY TRAP
                    </small>
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--tx)', fontWeight: 700, marginBottom: 10, lineHeight: 1.5 }}>
                    {item.trap}
                  </p>
                  <div className="antidote-box">
                    <strong style={{ color: '#2ee6a8', display: 'block', fontSize: '0.73rem', marginBottom: 4 }}>
                      🛡️ ሳይንሳዊ መዳኛ መፍትሔ (Antidote):
                    </strong>
                    {item.antidote}
                  </div>
                </article>
              ))}
            </div>

            {POVERTY_TRAPS.length > 3 && (
              <div className="vehicle-lock-box">
                <p className="vehicle-lock-note">
                  🔒 በቅድመ-ዕይታ <b>3</b> የድህነት ወጥመዶች ብቻ ቀርበዋል። የተቀሩትን{' '}
                  <b>{POVERTY_TRAPS.length - 3}</b> የድህነት ወጥመዶች ከሳይንሳዊ መዳኛዎቻቸው ጋር
                  (ጠቅላላ <b>{POVERTY_TRAPS.length}</b>) ለመክፈት መጽሐፉን ይግዙ።
                </p>
                <CtaLink className="cta">
                  ቀሪዎቹን {POVERTY_TRAPS.length - 3} ወጥመዶች (ሁሉንም {POVERTY_TRAPS.length}) ለማየት ይግዙ{' '}
                  <em>
                    {POVERTY_TRAPS.length - 3} ቀሪ · {SITE_CONFIG.priceAmount} {SITE_CONFIG.currency}
                  </em>{' '}
                  <span className="ar" aria-hidden="true">→</span>
                </CtaLink>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
