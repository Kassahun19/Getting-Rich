import React, { useState } from 'react';
import { CtaLink } from './CtaLink';

interface WealthPreset {
  label: string;
  income: number;
  investRate: number;
  annualReturn: number;
}

const PRESETS: WealthPreset[] = [
  { label: '🌱 ጀማሪ (20,000 ብር)', income: 20000, investRate: 25, annualReturn: 15 },
  { label: '⚡ መካከለኛ (50,000 ብር)', income: 50000, investRate: 30, annualReturn: 20 },
  { label: '🚀 ከፍተኛ (150,000 ብር)', income: 150000, investRate: 30, annualReturn: 24 },
];

export const WealthCalculatorSection: React.FC = () => {
  const [monthlyIncome, setMonthlyIncome] = useState<number>(50000);
  const [investPct, setInvestPct] = useState<number>(30);
  const [annualReturn, setAnnualReturn] = useState<number>(20);
  const [activePreset, setActivePreset] = useState<number>(1);

  const essentials = Math.round(monthlyIncome * 0.5);
  const wealthAllocation = Math.round(monthlyIncome * (investPct / 100));
  const emergencyGiving = Math.max(0, monthlyIncome - essentials - wealthAllocation);

  // Rule of 72 from Chapter 9: Years to double = 72 / annualReturn
  const ruleOf72Years = annualReturn > 0 ? +(72 / annualReturn).toFixed(1) : 0;

  // Compounding over 6 months (Monk Mode) and 5 years (60 months)
  const monthlyRate = annualReturn / 100 / 12;
  const compoundFutureValue = (months: number) => {
    if (monthlyRate === 0) return wealthAllocation * months;
    return Math.round(
      wealthAllocation * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate),
    );
  };

  const sixMonthAssets = compoundFutureValue(6);
  const fiveYearAssets = compoundFutureValue(60);
  const payYourselfRatio = Math.min((investPct / 30) * 100, 100);
  const meetsLaw = investPct >= 20;

  const formatNum = (val: number) => val.toLocaleString('en-US');

  return (
    <section id="math">
      <div className="w two">
        <div>
          <p className="eyebrow">Chapter 9 · Interactive Wealth Math</p>
          <h2>
            የሀብት ሒሳብዎን (50/30/20 &amp; Rule of 72){' '}
            <span className="am">አሁኑኑ ይሞክሩ</span>
          </h2>
          <p>
            በምዕራፍ 9 የተቀመጠው የሀብት ሒሳብ፦ «ቅድሚያ ለራስህ ክፈል (Pay Yourself First 20–30%)»፣
            50% መሠረታዊ ወጪ፣ 30% ለሀብትና ኢንቨስትመንት፣ 20% ለመጠባበቂያና ልግስና፣ እንዲሁም የብዜት ህግ
            (Rule of 72)።
          </p>
          <p className="fm">
            Rule of 72 = 72 ÷ ዓመታዊ ትርፍ (%) · 50% Essentials / 30% Assets / 20% Reserve
          </p>
        </div>

        <div className="card calc">
          <span className="live">🔥 የምዕራፍ 9 ቀጥታ ማስያ</span>

          <div className="presets">
            <span>ምሳሌ ይምረጡ፦</span>
            {PRESETS.map((preset, idx) => (
              <button
                key={preset.label}
                type="button"
                className={activePreset === idx ? 'on' : ''}
                onClick={() => {
                  setActivePreset(idx);
                  setMonthlyIncome(preset.income);
                  setInvestPct(preset.investRate);
                  setAnnualReturn(preset.annualReturn);
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="fld">
            <label htmlFor="wm-income">ወርሃዊ ገቢ (ብር)</label>
            <input
              id="wm-income"
              type="number"
              min={1000}
              max={1000000}
              value={monthlyIncome}
              onChange={(e) => {
                setActivePreset(-1);
                setMonthlyIncome(Math.max(0, Number(e.target.value) || 0));
              }}
            />
            <input
              className="rg"
              type="range"
              min={5000}
              max={300000}
              step={1000}
              value={Math.min(monthlyIncome, 300000)}
              style={
                {
                  '--pct': `${((Math.min(monthlyIncome, 300000) - 5000) / (300000 - 5000)) * 100}%`,
                } as React.CSSProperties
              }
              aria-label="ወርሃዊ ገቢ"
              onChange={(e) => {
                setActivePreset(-1);
                setMonthlyIncome(Number(e.target.value));
              }}
            />
          </div>

          <div className="fld">
            <label htmlFor="wm-invest">ቅድሚያ ለራስ መክፈል (Pay Yourself First %)</label>
            <input
              id="wm-invest"
              type="number"
              min={5}
              max={50}
              value={investPct}
              onChange={(e) => {
                setActivePreset(-1);
                setInvestPct(Math.max(0, Math.min(50, Number(e.target.value) || 0)));
              }}
            />
            <input
              className="rg"
              type="range"
              min={5}
              max={50}
              step={1}
              value={investPct}
              style={{ '--pct': `${((investPct - 5) / (50 - 5)) * 100}%` } as React.CSSProperties}
              aria-label="ቅድሚያ ለራስ መክፈል መቶኛ"
              onChange={(e) => {
                setActivePreset(-1);
                setInvestPct(Number(e.target.value));
              }}
            />
          </div>

          <div className="fld">
            <label htmlFor="wm-ret">የኢንቨስትመንት ዓመታዊ ትርፍ (% — ለRule of 72)</label>
            <input
              id="wm-ret"
              type="number"
              min={1}
              max={72}
              value={annualReturn}
              onChange={(e) => {
                setActivePreset(-1);
                setAnnualReturn(Math.max(1, Math.min(72, Number(e.target.value) || 1)));
              }}
            />
            <input
              className="rg"
              type="range"
              min={4}
              max={50}
              step={1}
              value={Math.min(Math.max(annualReturn, 4), 50)}
              style={
                {
                  '--pct': `${((Math.min(Math.max(annualReturn, 4), 50) - 4) / (50 - 4)) * 100}%`,
                } as React.CSSProperties
              }
              aria-label="ዓመታዊ የትርፍ መጠን"
              onChange={(e) => {
                setActivePreset(-1);
                setAnnualReturn(Number(e.target.value));
              }}
            />
          </div>

          <div className="res">
            <div>
              <span>{formatNum(wealthAllocation)} ብር</span>
              <small>ለሀብትና ንብረት ({investPct}% በወር)</small>
            </div>
            <div>
              <span>{ruleOf72Years} ዓመት</span>
              <small>Rule of 72 (ገንዘብ 2× የሚሆንበት)</small>
            </div>
            <div>
              <span>{formatNum(sixMonthAssets)} ብር</span>
              <small>በ6 ወር (180 ቀን) የተጠራቀመ ንብረት</small>
            </div>
            <div>
              <span>{formatNum(fiveYearAssets)} ብር</span>
              <small>በ5 ዓመት Compounding</small>
            </div>
          </div>

          <div className="meter">
            <div className="mt">
              <span>Pay Yourself First ህግ (ቢያንስ 20%–30%)</span>
              <b>{investPct}%</b>
            </div>
            <div className="mb">
              <i
                className={meetsLaw ? 'ok' : ''}
                style={{ width: `${payYourselfRatio}%` }}
              />
            </div>
          </div>

          <div
            className="vd"
            style={{
              borderColor: meetsLaw ? 'rgba(46,230,168,.5)' : 'rgba(255,90,110,.45)',
              background: meetsLaw ? 'rgba(46,230,168,.09)' : 'rgba(255,90,110,.08)',
            }}
          >
            <span>
              {meetsLaw
                ? `✓ 50% ለኑሮ (${formatNum(essentials)} ብር) · ${investPct}% ለንብረት · ${formatNum(emergencyGiving)} ብር ለመጠባበቂያና ልግስና`
                : '⚠️ የምዕራፍ 9 ህግ ቢያንስ 20% ቅድሚያ ለራስ መክፈልን ይመክራል።'}
            </span>
            <b style={{ color: meetsLaw ? '#2ee6a8' : '#ff7a8c' }}>{investPct}%</b>
          </div>

          <CtaLink className="cta sm">
            ሙሉ 6 ቅጾችንና መጽሐፉን ያግኙ <span className="ar" aria-hidden="true">→</span>
          </CtaLink>
        </div>
      </div>
    </section>
  );
};
