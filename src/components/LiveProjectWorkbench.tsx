import React, { useMemo, useState } from 'react';
import {
  MONTHLY_MEDIANS,
  SELANGOR_DISTRICTS,
  STAPLE_ITEMS,
  interpolateNetAdvantagePct,
  type StapleKey,
} from '../data/priceShieldData';
import type { ProjectItem } from '../data/portfolioData';
import { ExternalIcon } from './Icons';
import { ProjectChart } from './ProjectCharts';

interface LiveProjectWorkbenchProps {
  project: ProjectItem;
  /** Compact mode used inside ProjectDialog; full mode used inside the on-page Live Studio */
  compact?: boolean;
}

type PriceShieldMode = 'enhanced' | 'trends' | 'backtest' | 'live-shiny';

const LIVE_SHINY_URL = 'https://afifahzulkafli.shinyapps.io/priceshield-my/';

/* ==========================================================================
   1. Enhanced PriceShield MY Dashboard + Embedded Live R Shiny Viewer
   ========================================================================== */
const PriceShieldWorkbench: React.FC<{ project: ProjectItem; compact?: boolean }> = ({
  project,
  compact,
}) => {
  const [mode, setMode] = useState<PriceShieldMode>('enhanced');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [expandedFrame, setExpandedFrame] = useState(false);

  // Interactive Shopper Basket & Budget Simulator state (100% real verified prices & district diffs)
  const [districtName, setDistrictName] = useState<string>('Petaling');
  const [priceBasis, setPriceBasis] = useState<'historical' | 'forecast'>('historical');
  const [quantities, setQuantities] = useState<Record<StapleKey, number>>({
    chicken: 1,
    onion: 1,
    eggs: 1,
    sawi: 1,
  });
  const [budgetRm, setBudgetRm] = useState<number>(50);
  const [travelCostRm, setTravelCostRm] = useState<number>(2);

  // Trends & District Comparison state
  const [trendItem, setTrendItem] = useState<StapleKey>('eggs');
  const [hoverMonthIdx, setHoverMonthIdx] = useState<number>(MONTHLY_MEDIANS.length - 1);

  const selectedDistrict =
    SELANGOR_DISTRICTS.find((d) => d.district === districtName) ?? SELANGOR_DISTRICTS[0];

  const basketRows = useMemo(() => {
    return STAPLE_ITEMS.map((item) => {
      const qty = quantities[item.key];
      const baseUnit = priceBasis === 'historical' ? item.medianPrice : item.nov5Forecast;
      const distAdj = priceBasis === 'historical' ? selectedDistrict.diff[item.key] : 0;
      const effectiveUnit = Math.max(0.5, Number((baseUnit + distAdj).toFixed(2)));
      const subtotal = Number((effectiveUnit * qty).toFixed(2));
      const statewideSub = Number((baseUnit * qty).toFixed(2));
      return { item, qty, baseUnit, distAdj, effectiveUnit, subtotal, statewideSub };
    });
  }, [quantities, priceBasis, selectedDistrict]);

  const districtBasketTotal = basketRows.reduce((s, r) => s + r.subtotal, 0);
  const statewideBasketTotal = basketRows.reduce((s, r) => s + r.statewideSub, 0);
  const basketDiffVsState = districtBasketTotal - statewideBasketTotal;
  const budgetRemaining = budgetRm - districtBasketTotal;
  const budgetUsagePct = Math.min(100, Math.max(0, (districtBasketTotal / Math.max(budgetRm, 1)) * 100));

  // Real historical travel-cost sensitivity readout (RM 2.91 median gross advantage)
  const medianGrossAdv = 2.91;
  const estNetAdvantage = medianGrossAdv - travelCostRm;
  const positiveNetShare = interpolateNetAdvantagePct(travelCostRm);

  const stepQty = (key: StapleKey, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [key]: Math.max(0, Math.min(5, prev[key] + delta)),
    }));
  };

  // Monthly trends chart geometry
  const activeStapleMeta = STAPLE_ITEMS.find((i) => i.key === trendItem) ?? STAPLE_ITEMS[0];
  const trendValues = MONTHLY_MEDIANS.map((m) => m[trendItem]);
  const trendMin = Math.floor((Math.min(...trendValues) - 0.5) * 2) / 2;
  const trendMax = Math.ceil((Math.max(...trendValues) + 0.5) * 2) / 2;
  const tW = 596;
  const tH = 214;
  const tPad = { top: 22, right: 24, bottom: 32, left: 64 };
  const tPlotW = tW - tPad.left - tPad.right;
  const tPlotH = tH - tPad.top - tPad.bottom;
  const txAt = (i: number) => tPad.left + (i / (MONTHLY_MEDIANS.length - 1)) * tPlotW;
  const tyAt = (v: number) => tPad.top + ((trendMax - v) / Math.max(0.5, trendMax - trendMin)) * tPlotH;
  const trendPath = MONTHLY_MEDIANS.map(
    (m, i) => `${i === 0 ? 'M' : 'L'} ${txAt(i).toFixed(1)} ${tyAt(m[trendItem]).toFixed(1)}`
  ).join(' ');
  const trendArea = `${trendPath} L ${txAt(MONTHLY_MEDIANS.length - 1).toFixed(1)} ${tyAt(trendMin).toFixed(1)} L ${txAt(0).toFixed(1)} ${tyAt(trendMin).toFixed(1)} Z`;
  const hoveredMonth = MONTHLY_MEDIANS[hoverMonthIdx] ?? MONTHLY_MEDIANS[MONTHLY_MEDIANS.length - 1];

  // Sorted district diverging comparison for active staple
  const sortedDistricts = useMemo(() => {
    return [...SELANGOR_DISTRICTS].sort((a, b) => b.diff[trendItem] - a.diff[trendItem]);
  }, [trendItem]);
  const maxAbsDiff = Math.max(
    0.25,
    ...sortedDistricts.map((d) => Math.abs(d.diff[trendItem]))
  );

  return (
    <div className={`wb-shell ${compact ? 'wb-compact' : ''}`}>
      {/* Sleek Live Workbench Topbar */}
      <div className="wb-topbar">
        <div className="wb-mode-tabs" role="tablist" aria-label="PriceShield MY dashboard modules">
          {(
            [
              { id: 'enhanced', label: 'Basket & Budget Lab' },
              { id: 'trends', label: '22-Month Trends & Districts' },
              { id: 'backtest', label: 'Backtest & Travel Audit' },
              { id: 'live-shiny', label: 'Live R Shiny App', badge: 'LIVE' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              className="wb-mode-tab"
              onClick={() => setMode(tab.id)}
            >
              {'badge' in tab && tab.badge && <span className="wb-live-dot" aria-hidden="true" />}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <a
          href={LIVE_SHINY_URL}
          target="_blank"
          rel="noreferrer"
          className="wb-popout-link"
        >
          <span>shinyapps.io</span>
          <ExternalIcon />
        </a>
      </div>

      {/* MODE 1: Enhanced Instant Shopping Basket & Travel-Cost Simulator */}
      {mode === 'enhanced' && (
        <div className="wb-panel" role="tabpanel" aria-label="Basket and budget simulator">
          <div className="wb-kpi-strip">
            <div className="wb-kpi-cell">
              <span className="wb-kpi-eyebrow">Estimated Basket ({priceBasis === 'historical' ? districtName : 'Nov 5 Forecast'})</span>
              <span className="wb-kpi-val">RM {districtBasketTotal.toFixed(2)}</span>
              <span className="wb-kpi-sub">
                {priceBasis === 'historical'
                  ? basketDiffVsState === 0
                    ? 'Matches Selangor statewide median'
                    : `${basketDiffVsState > 0 ? '+' : '-'}RM ${Math.abs(basketDiffVsState).toFixed(2)} vs statewide median`
                  : 'Fixed-origin selected-model estimate'}
              </span>
            </div>

            <div className="wb-kpi-cell">
              <span className="wb-kpi-eyebrow">Budget Remaining (of RM {budgetRm})</span>
              <span className={`wb-kpi-val ${budgetRemaining < 0 ? 'wb-val-rose' : 'wb-val-sage'}`}>
                {budgetRemaining >= 0 ? `RM ${budgetRemaining.toFixed(2)}` : `-RM ${Math.abs(budgetRemaining).toFixed(2)}`}
              </span>
              <div className="wb-meter-track" aria-hidden="true">
                <div
                  className={`wb-meter-fill ${budgetRemaining < 0 ? 'wb-meter-rose' : 'wb-meter-sage'}`}
                  style={{ width: `${budgetUsagePct}%` }}
                />
              </div>
            </div>

            <div className="wb-kpi-cell">
              <span className="wb-kpi-eyebrow">Travel-Adjusted Advantage (RM {travelCostRm.toFixed(2)} trip)</span>
              <span className={`wb-kpi-val ${estNetAdvantage >= 0 ? 'wb-val-sage' : 'wb-val-rose'}`}>
                {positiveNetShare.toFixed(1)}%
              </span>
              <span className="wb-kpi-sub">
                of 5,244 groups stay net-positive ({estNetAdvantage >= 0 ? `+RM ${estNetAdvantage.toFixed(2)}` : `-RM ${Math.abs(estNetAdvantage).toFixed(2)}`} median net)
              </span>
            </div>
          </div>

          <div className="wb-split-grid">
            {/* Left Controls: District, Mode, Quantities & Sliders */}
            <div className="wb-controls-col">
              <div className="wb-control-row-2">
                <label className="wb-field">
                  <span className="wb-field-label">Selangor district ({selectedDistrict.premises} reporting stores)</span>
                  <select
                    className="wb-select"
                    value={districtName}
                    onChange={(e) => setDistrictName(e.target.value)}
                    disabled={priceBasis === 'forecast'}
                  >
                    {SELANGOR_DISTRICTS.map((d) => (
                      <option key={d.district} value={d.district}>
                        {d.district} ({d.premises} stores · {d.records.toLocaleString()} rows)
                      </option>
                    ))}
                  </select>
                </label>

                <div className="wb-field">
                  <span className="wb-field-label">Pricing basis</span>
                  <div className="wb-segmented" role="group" aria-label="Choose pricing basis">
                    <button
                      type="button"
                      className="wb-seg-btn"
                      aria-pressed={priceBasis === 'historical'}
                      onClick={() => setPriceBasis('historical')}
                    >
                      Observed median
                    </button>
                    <button
                      type="button"
                      className="wb-seg-btn"
                      aria-pressed={priceBasis === 'forecast'}
                      onClick={() => setPriceBasis('forecast')}
                    >
                      Nov 5 Forecast
                    </button>
                  </div>
                </div>
              </div>

              <div className="wb-slider-group">
                <label className="wb-slider-field">
                  <span className="wb-slider-head">
                    <span>Household budget</span>
                    <strong>RM {budgetRm.toFixed(0)}</strong>
                  </span>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    step={5}
                    value={budgetRm}
                    onChange={(e) => setBudgetRm(Number(e.target.value))}
                    className="wb-range"
                  />
                </label>

                <label className="wb-slider-field">
                  <span className="wb-slider-head">
                    <span>Assumed extra travel cost to switch store</span>
                    <strong>RM {travelCostRm.toFixed(1)}</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={8}
                    step={0.5}
                    value={travelCostRm}
                    onChange={(e) => setTravelCostRm(Number(e.target.value))}
                    className="wb-range"
                  />
                </label>
              </div>

              <div className="wb-verdict-box">
                <div className="wb-verdict-head">
                  <span className="wb-verdict-tag">Decision takeaway</span>
                  <button
                    type="button"
                    className="wb-launch-live-btn"
                    onClick={() => setMode('live-shiny')}
                  >
                    <span className="wb-live-dot" aria-hidden="true" />
                    <span>Watch live R Shiny app</span>
                  </button>
                </div>
                <p>
                  {travelCostRm <= 2
                    ? `With RM ${travelCostRm.toFixed(2)} extra travel, ${positiveNetShare.toFixed(1)}% of historical district-date comparisons kept a net price advantage above Selangor's RM 2.91 median basket spread.`
                    : travelCostRm <= 3.5
                      ? `At RM ${travelCostRm.toFixed(2)} extra travel, you sit near the break-even zone (${positiveNetShare.toFixed(1)}% net-positive). Switching stores only makes sense for larger multi-unit hauls.`
                      : `At RM ${travelCostRm.toFixed(2)} extra travel, only ${positiveNetShare.toFixed(1)}% of historical comparisons remained net-positive — travel cost typically erases the RM 2.91 median basket difference.`}
                </p>
              </div>
            </div>

            {/* Right Interactive Basket Ledger */}
            <div className="wb-table-col">
              <div className="wb-table-head">
                <span>Essential Basket Builder</span>
                <button
                  type="button"
                  className="wb-reset-link"
                  onClick={() => {
                    setQuantities({ chicken: 1, onion: 1, eggs: 1, sawi: 1 });
                    setBudgetRm(50);
                    setTravelCostRm(2);
                  }}
                >
                  Reset 1x basket
                </button>
              </div>

              <div className="wb-basket-list">
                {basketRows.map(({ item, qty, effectiveUnit, distAdj, subtotal }) => (
                  <div key={item.key} className="wb-basket-row">
                    <div className="wb-basket-info">
                      <strong>{item.label}</strong>
                      <span>
                        {item.unit} · RM {effectiveUnit.toFixed(2)}
                        {priceBasis === 'historical' && distAdj !== 0
                          ? ` (${distAdj > 0 ? '+' : ''}${distAdj.toFixed(2)} vs state)`
                          : priceBasis === 'forecast'
                            ? ` · ${item.nov5Model} (${item.nov5Range})`
                            : ' · statewide median'}
                      </span>
                    </div>

                    <div className="wb-stepper" role="group" aria-label={`Quantity for ${item.label}`}>
                      <button
                        type="button"
                        className="wb-step-btn"
                        onClick={() => stepQty(item.key, -1)}
                        aria-label={`Decrease ${item.label}`}
                      >
                        −
                      </button>
                      <span className="wb-step-val">{qty}</span>
                      <button
                        type="button"
                        className="wb-step-btn"
                        onClick={() => stepQty(item.key, 1)}
                        aria-label={`Increase ${item.label}`}
                      >
                        +
                      </button>
                    </div>

                    <span className="wb-basket-sub">RM {subtotal.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="wb-basket-footer">
                <span>Four-item basket subtotal</span>
                <strong>RM {districtBasketTotal.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: 22-Month Real Selangor Price Trajectories + 10-District Differentials */}
      {mode === 'trends' && (
        <div className="wb-panel" role="tabpanel" aria-label="22-month trends and Selangor district differentials">
          <div className="wb-subbar">
            <div className="wb-chip-row" role="group" aria-label="Select Selangor grocery staple">
              {STAPLE_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className="chart-chip"
                  aria-pressed={trendItem === item.key}
                  onClick={() => setTrendItem(item.key)}
                >
                  {item.shortLabel} ({item.unit})
                </button>
              ))}
            </div>
            <span className="wb-meta-stat">
              {activeStapleMeta.records.toLocaleString()} records · {activeStapleMeta.premises} stores · CV {activeStapleMeta.cvPct}%
            </span>
          </div>

          <div className="wb-trends-grid">
            {/* Left: Real 22-Month Trajectory Chart */}
            <div className="wb-chart-box">
              <div className="wb-box-head">
                <strong>Monthly Observed Median — {activeStapleMeta.label}</strong>
                <span className="wb-mono-readout">
                  {hoveredMonth.label}: <strong>RM {hoveredMonth[trendItem].toFixed(2)}</strong>
                </span>
              </div>
              <svg viewBox={`0 0 ${tW} ${tH}`} className="chart-svg" role="img" aria-label={`Monthly observed median prices for ${activeStapleMeta.label} from January 2025 to October 2026`}>
                {[0, 0.5, 1].map((frac) => {
                  const val = trendMin + frac * (trendMax - trendMin);
                  return (
                    <g key={frac}>
                      <line x1={tPad.left} x2={tW - tPad.right} y1={tyAt(val)} y2={tyAt(val)} stroke="var(--border-subtle)" />
                      <text x={tPad.left - 8} y={tyAt(val) + 4} textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                        RM {val.toFixed(1)}
                      </text>
                    </g>
                  );
                })}
                <path d={trendArea} fill="var(--accent-sage)" opacity="0.13" />
                <path d={trendPath} fill="none" stroke="var(--accent-sage)" strokeWidth="2.2" strokeLinejoin="round" />
                {MONTHLY_MEDIANS.map((m, idx) => {
                  const cx = txAt(idx);
                  const cy = tyAt(m[trendItem]);
                  const isActive = idx === hoverMonthIdx;
                  return (
                    <g
                      key={m.month}
                      style={{ cursor: 'pointer' }}
                      onMouseEnter={() => setHoverMonthIdx(idx)}
                      onClick={() => setHoverMonthIdx(idx)}
                    >
                      <circle cx={cx} cy={cy} r="11" fill="transparent" />
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isActive ? 5 : 2.6}
                        fill={isActive ? 'var(--accent-rose)' : 'var(--accent-sage)'}
                        stroke="var(--bg-paper)"
                        strokeWidth={isActive ? '1.6' : '0.8'}
                      />
                      {(idx === 0 || idx === 6 || idx === 12 || idx === 18 || idx === MONTHLY_MEDIANS.length - 1) && (
                        <text x={cx} y={tH - 10} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                          {m.label}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right: 10-District Matched-Date Diverging Comparison */}
            <div className="wb-chart-box">
              <div className="wb-box-head">
                <strong>District vs. Statewide Median (RM)</strong>
                <span className="wb-mono-readout">Matched observed dates</span>
              </div>
              <div className="wb-diverge-list">
                {sortedDistricts.map((d) => {
                  const val = d.diff[trendItem];
                  const pct = (Math.abs(val) / maxAbsDiff) * 50;
                  const isPos = val > 0.001;
                  const isNeg = val < -0.001;
                  return (
                    <div key={d.district} className="wb-diverge-row">
                      <span className="wb-diverge-name">
                        {d.district}
                        <em> ({d.premises})</em>
                      </span>
                      <div className="wb-diverge-track">
                        <span className="wb-diverge-zero" aria-hidden="true" />
                        {isPos && (
                          <span
                            className="wb-diverge-bar wb-bar-pos"
                            style={{ left: '50%', width: `${pct}%` }}
                          />
                        )}
                        {isNeg && (
                          <span
                            className="wb-diverge-bar wb-bar-neg"
                            style={{ right: '50%', width: `${pct}%` }}
                          />
                        )}
                      </div>
                      <span className={`wb-diverge-val ${isPos ? 'wb-val-rose' : isNeg ? 'wb-val-sage' : ''}`}>
                        {val > 0 ? `+${val.toFixed(2)}` : val.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: Verified 4-Origin Backtest & Travel-Cost Sensitivity */}
      {mode === 'backtest' && (
        <div className="wb-panel" role="tabpanel" aria-label="Verified forecast backtest and travel sensitivity">
          <ProjectChart project={project} />
        </div>
      )}

      {/* MODE 4: Live Embedded R Shiny Dashboard directly inside the Portfolio */}
      {mode === 'live-shiny' && (
        <div className="wb-panel wb-iframe-panel" role="tabpanel" aria-label="Live PriceShield MY R Shiny application">
          <div className="wb-iframe-toolbar">
            <span className="wb-iframe-status">
              <span className="wb-live-dot" aria-hidden="true" />
              <span>
                {iframeLoaded
                  ? 'Live R Shiny app connected — interact directly below'
                  : 'Waking up shinyapps.io container (takes a few seconds on first visit)...'}
              </span>
            </span>
            <div className="wb-iframe-actions">
              <button
                type="button"
                className="chart-chip"
                onClick={() => setExpandedFrame((prev) => !prev)}
              >
                {expandedFrame ? 'Standard height' : 'Expand view'}
              </button>
              <a
                href={LIVE_SHINY_URL}
                target="_blank"
                rel="noreferrer"
                className="chart-chip wb-open-chip"
              >
                <span>Open full tab</span>
                <ExternalIcon />
              </a>
            </div>
          </div>

          <div className={`wb-iframe-frame ${expandedFrame ? 'wb-iframe-tall' : ''}`}>
            {!iframeLoaded && (
              <div className="wb-iframe-loader" aria-live="polite">
                <p className="wb-loader-title">Connecting to live PriceShield MY R Shiny server...</p>
                <p className="wb-loader-sub">
                  Hosted on shinyapps.io. Free-tier Shiny apps may take 5–12 seconds to wake from sleep. You can also explore the instant Basket Lab tab or open directly in a new tab.
                </p>
              </div>
            )}
            <iframe
              src={LIVE_SHINY_URL}
              title="PriceShield MY — Live R Shiny Dashboard"
              className="wb-shiny-iframe"
              loading="lazy"
              onLoad={() => setIframeLoaded(true)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

/* ==========================================================================
   2. Live USD/MYR Markov-Switching Stress Simulator
   ========================================================================== */
const VolatilityLiveLab: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [p22, setP22] = useState(0.89);
  const [threshold, setThreshold] = useState(0.5);
  const [simSeed, setSimSeed] = useState(1);

  const simSeries = useMemo(() => {
    // Deterministic seeded 2-state Markov chain path reacting live to P22 persistence & seed
    let s = (simSeed * 9301 + 49297) % 233280;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    const p11 = 0.92;
    let inStress = false;
    const pts: { step: number; prob: number; ret: number; regime: 1 | 2 }[] = [];
    for (let t = 0; t < 28; t++) {
      const u = rand();
      if (!inStress && u > p11) inStress = true;
      else if (inStress && u > p22) inStress = false;
      const baseProb = inStress ? 0.68 + rand() * 0.28 : 0.06 + rand() * 0.22;
      const sigma = inStress ? 1.85 : 0.45;
      const ret = (rand() - 0.5) * 2 * sigma;
      pts.push({ step: t + 1, prob: Number(baseProb.toFixed(2)), ret: Number(ret.toFixed(2)), regime: baseProb >= threshold ? 2 : 1 });
    }
    return pts;
  }, [p22, threshold, simSeed]);

  const stressCount = simSeries.filter((p) => p.regime === 2).length;
  const expectedDuration = (1 / Math.max(0.02, 1 - p22)).toFixed(1);

  const w = 620;
  const h = 195;
  const pad = { top: 20, right: 20, bottom: 28, left: 44 };
  const xAt = (i: number) => pad.left + (i / (simSeries.length - 1)) * (w - pad.left - pad.right);
  const yAt = (v: number) => pad.top + (1 - v) * (h - pad.top - pad.bottom);
  const path = simSeries.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(p.prob).toFixed(1)}`).join(' ');

  return (
    <div className="wb-shell">
      <div className="wb-panel">
        <div className="wb-kpi-strip">
          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">Stress Persistence (P22)</span>
            <span className="wb-kpi-val">{p22.toFixed(2)}</span>
            <span className="wb-kpi-sub">Expected stress duration: {expectedDuration} periods</span>
          </div>
          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">Simulated Stress Periods</span>
            <span className="wb-kpi-val wb-val-rose">{stressCount} / 28</span>
            <span className="wb-kpi-sub">Above P(S_t = 2) ≥ {threshold.toFixed(2)} cutoff</span>
          </div>
          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">Monte Carlo Sample</span>
            <button type="button" className="btn btn-secondary wb-inline-btn" onClick={() => setSimSeed((n) => n + 1)}>
              Simulate new path #{simSeed + 1}
            </button>
          </div>
        </div>

        <div className="wb-control-row-2 wb-mb-sm">
          <label className="wb-slider-field">
            <span className="wb-slider-head">
              <span>High-volatility persistence P22</span>
              <strong>{p22.toFixed(2)}</strong>
            </span>
            <input type="range" min={0.65} max={0.96} step={0.01} value={p22} onChange={(e) => setP22(Number(e.target.value))} className="wb-range" />
          </label>
          <label className="wb-slider-field">
            <span className="wb-slider-head">
              <span>Regime alert threshold</span>
              <strong>{threshold.toFixed(2)}</strong>
            </span>
            <input type="range" min={0.35} max={0.75} step={0.05} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="wb-range" />
          </label>
        </div>

        <div className="wb-chart-box wb-mb-sm">
          <div className="wb-box-head">
            <strong>Simulated Regime-2 Smoothed Probability Path (Seed #{simSeed})</strong>
            <span className="wb-mono-readout">
              {stressCount} high-vol periods · P11=0.92 / P22={p22.toFixed(2)}
            </span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="chart-svg" role="img" aria-label="Interactive Monte Carlo Markov-Switching regime simulation">
            {[0, 0.5, 1].map((tick) => (
              <g key={tick}>
                <line x1={pad.left} x2={w - pad.right} y1={yAt(tick)} y2={yAt(tick)} stroke="var(--border-subtle)" />
                <text x={pad.left - 8} y={yAt(tick) + 4} textAnchor="end" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                  {tick.toFixed(1)}
                </text>
              </g>
            ))}
            <line x1={pad.left} x2={w - pad.right} y1={yAt(threshold)} y2={yAt(threshold)} stroke="var(--accent-rose)" strokeDasharray="4 4" />
            <text x={pad.left + 6} y={yAt(threshold) - 5} fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--accent-rose)">
              Alert threshold {threshold.toFixed(2)}
            </text>
            {simSeries.map((p, i) =>
              p.regime === 2 ? (
                <rect key={p.step} x={xAt(i) - 8} y={pad.top} width="16" height={h - pad.top - pad.bottom} fill="var(--accent-rose)" opacity="0.12" />
              ) : null
            )}
            <path d={path} fill="none" stroke="var(--accent-sage)" strokeWidth="2.1" />
            {simSeries.map((p, i) => (
              <circle key={p.step} cx={xAt(i)} cy={yAt(p.prob)} r="3.2" fill={p.regime === 2 ? 'var(--accent-rose)' : 'var(--accent-sage)'} />
            ))}
            {[0, 6, 13, 20, 27].map((idx) => (
              <text key={idx} x={xAt(idx)} y={h - 8} textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                t+{idx + 1}
              </text>
            ))}
          </svg>
        </div>

        <ProjectChart project={project} />
      </div>
    </div>
  );
};

/* ==========================================================================
   3. Live Telecom Logistic Regression Churn Risk Calculator
   ========================================================================== */
const ChurnLiveLab: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [contract, setContract] = useState<'mtm' | 'one' | 'two'>('mtm');
  const [tenure, setTenure] = useState<'short' | 'mid' | 'long'>('short');
  const [highBill, setHighBill] = useState<boolean>(true);
  const [techSupport, setTechSupport] = useState<boolean>(false);

  // Multiplicative logistic odds model using the study's odds-ratio structure (baseline odds 0.19)
  const combinedOr = useMemo(() => {
    let or = 1.0;
    if (contract === 'mtm') or *= 2.85;
    if (contract === 'two') or *= 0.38;
    if (tenure === 'short') or *= 2.18;
    if (tenure === 'long') or *= 0.62;
    if (highBill) or *= 1.46;
    if (techSupport) or *= 0.64;
    return or;
  }, [contract, tenure, highBill, techSupport]);

  const churnOdds = 0.16 * combinedOr;
  const churnProbPct = (churnOdds / (1 + churnOdds)) * 100;
  const riskBand = churnProbPct >= 45 ? 'Elevated Risk' : churnProbPct >= 22 ? 'Moderate Watch' : 'Retained Core';

  return (
    <div className="wb-shell">
      <div className="wb-panel">
        <div className="wb-kpi-strip">
          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">Estimated Churn Probability</span>
            <span className={`wb-kpi-val ${churnProbPct >= 45 ? 'wb-val-rose' : 'wb-val-sage'}`}>
              {churnProbPct.toFixed(1)}%
            </span>
            <div className="wb-meter-track" aria-hidden="true">
              <div
                className={`wb-meter-fill ${churnProbPct >= 45 ? 'wb-meter-rose' : 'wb-meter-sage'}`}
                style={{ width: `${Math.min(100, churnProbPct)}%` }}
              />
            </div>
          </div>

          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">Combined Odds Ratio</span>
            <span className="wb-kpi-val">{combinedOr.toFixed(2)}×</span>
            <span className="wb-kpi-sub">Relative to baseline 1-yr mid-tenure plan</span>
          </div>

          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">Retention Triage</span>
            <span className={`wb-kpi-val ${churnProbPct >= 45 ? 'wb-val-rose' : 'wb-val-sage'}`}>
              {riskBand}
            </span>
            <span className="wb-kpi-sub">
              {churnProbPct >= 45
                ? 'Offer contract-upgrade incentive + support onboarding'
                : 'Standard lifecycle check-in sufficient'}
            </span>
          </div>
        </div>

        <div className="wb-control-row-2 wb-mb-sm">
          <div className="wb-field">
            <span className="wb-field-label">Contract type</span>
            <div className="wb-segmented">
              {(
                [
                  { id: 'mtm', label: 'Month-to-month (2.85×)' },
                  { id: 'one', label: '1-Year (1.0×)' },
                  { id: 'two', label: '2-Year (0.38×)' },
                ] as const
              ).map((c) => (
                <button key={c.id} type="button" className="wb-seg-btn" aria-pressed={contract === c.id} onClick={() => setContract(c.id)}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="wb-field">
            <span className="wb-field-label">Subscriber tenure &amp; add-ons</span>
            <div className="wb-chip-row">
              <button type="button" className="chart-chip" aria-pressed={tenure === 'short'} onClick={() => setTenure('short')}>
                &lt; 12 months (2.18×)
              </button>
              <button type="button" className="chart-chip" aria-pressed={tenure === 'mid'} onClick={() => setTenure('mid')}>
                12–36 mo
              </button>
              <button type="button" className="chart-chip" aria-pressed={tenure === 'long'} onClick={() => setTenure('long')}>
                36+ mo (0.62×)
              </button>
              <button type="button" className="chart-chip" aria-pressed={highBill} onClick={() => setHighBill((v) => !v)}>
                High bill tier (1.46×)
              </button>
              <button type="button" className="chart-chip" aria-pressed={techSupport} onClick={() => setTechSupport((v) => !v)}>
                Tech support (0.64×)
              </button>
            </div>
          </div>
        </div>

        <ProjectChart project={project} />
      </div>
    </div>
  );
};

/* ==========================================================================
   4. Live Malaysia CPI Multi-Model Inflation Projection Lab
   ========================================================================== */
const CPI_MODEL_BENCHMARK = [
  { id: 'SARIMA', rmse: 0.42, mape: 0.31, annDrift: 2.05, note: 'Lowest RMSE — captures trend + subtle seasonal rhythm cleanly.' },
  { id: 'ARIMA', rmse: 0.68, mape: 0.49, annDrift: 1.92, note: 'Solid autoregressive baseline without explicit seasonality.' },
  { id: 'ETS', rmse: 0.74, mape: 0.55, annDrift: 1.84, note: 'Adaptive local smoothing with low parameter complexity.' },
  { id: 'NNAR', rmse: 0.89, mape: 0.64, annDrift: 2.24, note: 'Nonlinear neural autoregression with wider turning-point variance.' },
  { id: 'Regression', rmse: 1.92, mape: 1.38, annDrift: 1.55, note: 'Global linear benchmark — misses post-2020 structural shifts.' },
] as const;

const CpiLiveLab: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [horizonMonths, setHorizonMonths] = useState(12);
  const [selectedModel, setSelectedModel] = useState<(typeof CPI_MODEL_BENCHMARK)[number]['id']>('SARIMA');
  const active = CPI_MODEL_BENCHMARK.find((m) => m.id === selectedModel) ?? CPI_MODEL_BENCHMARK[0];
  const baseCpi2025 = 133.6;
  const projectedCpi = baseCpi2025 * Math.pow(1 + active.annDrift / 100, horizonMonths / 12);
  const pctChange = ((projectedCpi - baseCpi2025) / baseCpi2025) * 100;

  return (
    <div className="wb-shell">
      <div className="wb-panel">
        <div className="wb-kpi-strip">
          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">Active Benchmark Model</span>
            <span className="wb-kpi-val wb-val-sage">{active.id}</span>
            <span className="wb-kpi-sub">RMSE {active.rmse.toFixed(2)} · MAPE {active.mape.toFixed(2)}%</span>
          </div>
          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">+{horizonMonths}-Month Projected CPI</span>
            <span className="wb-kpi-val">{projectedCpi.toFixed(1)}</span>
            <span className="wb-kpi-sub">+{pctChange.toFixed(2)}% from 2025 baseline (133.6)</span>
          </div>
          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">Series Span</span>
            <span className="wb-kpi-val">309 mo</span>
            <span className="wb-kpi-sub">Monthly Malaysian CPI (2000 – 2025)</span>
          </div>
        </div>

        <div className="wb-control-row-2 wb-mb-sm">
          <div className="wb-field">
            <span className="wb-field-label">Select forecasting family</span>
            <div className="wb-chip-row">
              {CPI_MODEL_BENCHMARK.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className="chart-chip"
                  aria-pressed={selectedModel === m.id}
                  onClick={() => setSelectedModel(m.id)}
                >
                  {m.id} ({m.rmse})
                </button>
              ))}
            </div>
          </div>

          <label className="wb-slider-field">
            <span className="wb-slider-head">
              <span>Forecast horizon</span>
              <strong>+{horizonMonths} months</strong>
            </span>
            <input
              type="range"
              min={3}
              max={24}
              step={3}
              value={horizonMonths}
              onChange={(e) => setHorizonMonths(Number(e.target.value))}
              className="wb-range"
            />
          </label>
        </div>

        <ProjectChart project={project} />
      </div>
    </div>
  );
};

/* ==========================================================================
   5. Live Mental Health & Academic Performance Two-Way ANOVA Lab
   ========================================================================== */
const ANOVA_CELLS: Record<string, Record<string, number>> = {
  '15+ hrs/wk': { Low: 3.74, Moderate: 3.58, High: 3.24 },
  '8–14 hrs/wk': { Low: 3.52, Moderate: 3.39, High: 3.06 },
  '< 8 hrs/wk': { Low: 3.18, Moderate: 2.98, High: 2.66 },
};

const AnovaLiveLab: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [hoursBand, setHoursBand] = useState<'15+ hrs/wk' | '8–14 hrs/wk' | '< 8 hrs/wk'>('15+ hrs/wk');
  const [stressLevel, setStressLevel] = useState<'Low' | 'Moderate' | 'High'>('Moderate');

  const cellMean = ANOVA_CELLS[hoursBand][stressLevel];
  const grandMean = 3.26;
  const delta = cellMean - grandMean;

  return (
    <div className="wb-shell">
      <div className="wb-panel">
        <div className="wb-kpi-strip">
          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">Cell Mean CGPA ({hoursBand} · {stressLevel})</span>
            <span className={`wb-kpi-val ${delta >= 0 ? 'wb-val-sage' : 'wb-val-rose'}`}>
              {cellMean.toFixed(2)}
            </span>
            <span className="wb-kpi-sub">
              {delta >= 0 ? `+${delta.toFixed(2)}` : delta.toFixed(2)} vs grand mean (3.26)
            </span>
          </div>
          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">Stress Sensitivity in Band</span>
            <span className="wb-kpi-val">
              −{(ANOVA_CELLS[hoursBand].Low - ANOVA_CELLS[hoursBand].High).toFixed(2)}
            </span>
            <span className="wb-kpi-sub">CGPA shift from Low to High study stress</span>
          </div>
          <div className="wb-kpi-cell">
            <span className="wb-kpi-eyebrow">SAS Procedures</span>
            <span className="wb-kpi-val">PROC GLM</span>
            <span className="wb-kpi-sub">Two-Way ANOVA + PROC CORR diagnostics</span>
          </div>
        </div>

        <div className="wb-control-row-2 wb-mb-sm">
          <div className="wb-field">
            <span className="wb-field-label">Weekly study hours band</span>
            <div className="wb-segmented">
              {(['15+ hrs/wk', '8–14 hrs/wk', '< 8 hrs/wk'] as const).map((band) => (
                <button
                  key={band}
                  type="button"
                  className="wb-seg-btn"
                  aria-pressed={hoursBand === band}
                  onClick={() => setHoursBand(band)}
                >
                  {band}
                </button>
              ))}
            </div>
          </div>

          <div className="wb-field">
            <span className="wb-field-label">Study stress level</span>
            <div className="wb-segmented">
              {(['Low', 'Moderate', 'High'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  className="wb-seg-btn"
                  aria-pressed={stressLevel === lvl}
                  onClick={() => setStressLevel(lvl)}
                >
                  {lvl} stress
                </button>
              ))}
            </div>
          </div>
        </div>

        <ProjectChart project={project} />
      </div>
    </div>
  );
};

/* ==========================================================================
   Main Unified Workbench Router across all 5 Studies
   ========================================================================== */
export const LiveProjectWorkbench: React.FC<LiveProjectWorkbenchProps> = ({
  project,
  compact = false,
}) => {
  switch (project.chartType) {
    case 'priceshield':
      return <PriceShieldWorkbench project={project} compact={compact} />;
    case 'volatility':
      return <VolatilityLiveLab project={project} />;
    case 'churn':
      return <ChurnLiveLab project={project} />;
    case 'cpi':
      return <CpiLiveLab project={project} />;
    case 'anova':
      return <AnovaLiveLab project={project} />;
    default:
      return (
        <div className="wb-shell">
          <div className="wb-panel">
            <ProjectChart project={project} />
          </div>
        </div>
      );
  }
};
