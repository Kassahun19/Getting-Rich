import React, { useMemo, useState } from 'react';
import {
  POVERTY_TRAPS,
  WEALTH_VEHICLES,
  WEALTH_VEHICLE_CATEGORIES,
} from '../data/ebookData';

export const TrapsAndVehiclesSection: React.FC = () => {
  const [sectionTab, setSectionTab] = useState<'vehicles' | 'traps'>('vehicles');
  const [vehicleCat, setVehicleCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllVehicles, setShowAllVehicles] = useState(false);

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

  const displayedVehicles =
    showAllVehicles || searchQuery.trim().length > 0 || vehicleCat !== 'all'
      ? filteredVehicles
      : filteredVehicles.slice(0, 12);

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

              <input
                type="search"
                className="search-box"
                placeholder="በአማርኛ ወይም English ፈልግ (ለምሳሌ AI, Freelancing)..."
                aria-label="50 የሀብት መንገዶችን ፈልግ"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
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
                  {displayedVehicles.map((v) => (
                    <div key={v.id} className="card vehicle-card tilt">
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        <span className="vehicle-id">{v.id}</span>
                        <small style={{ fontSize: '0.7rem', color: 'var(--cy)', fontWeight: 700 }}>
                          {v.categoryLabel}
                        </small>
                      </div>
                      <b style={{ fontSize: '0.92rem', lineHeight: 1.35, color: 'var(--tx)' }}>
                        {v.title}
                      </b>
                      <p style={{ fontSize: '0.79rem', margin: 0, lineHeight: 1.55 }}>
                        {v.executionPath}
                      </p>
                    </div>
                  ))}
                </div>

                {vehicleCat === 'all' && searchQuery.trim() === '' && (
                  <div style={{ marginTop: 20, textAlign: 'center' }}>
                    <button
                      type="button"
                      className="tab"
                      onClick={() => setShowAllVehicles((prev) => !prev)}
                    >
                      {showAllVehicles
                        ? '▲ 12ቱን ብቻ አሳይ'
                        : `▼ ሁሉንም ${WEALTH_VEHICLES.length} የሀብት መንገዶችን አሳይ (${WEALTH_VEHICLES.length - 12} ተጨማሪ)`}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {sectionTab === 'traps' && (
          <div className="traps-grid">
            {POVERTY_TRAPS.map((item) => (
              <div key={item.num} className="card trap-card tilt">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span className="trap-num">{item.num}</span>
                  <small style={{ fontSize: '0.7rem', fontWeight: 800, color: '#ff8a99', letterSpacing: '0.1em' }}>
                    POVERTY TRAP
                  </small>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--tx)', fontWeight: 600, marginBottom: 8 }}>
                  {item.trap}
                </p>
                <div className="antidote-box">
                  <strong style={{ color: '#2ee6a8', display: 'block', fontSize: '0.72rem', marginBottom: 2 }}>
                    ✓ ሳይንሳዊ መዳኛ መፍትሔ (Antidote):
                  </strong>
                  {item.antidote}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
