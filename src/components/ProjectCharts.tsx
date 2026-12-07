import React, { useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

/**
 * Publication-grade, accessible SVG charts following Cleveland & McGill perceptual hierarchy
 * and colorblind-safe sage/rose/charcoal encodings with shape & stroke redundancy plus
 * expandable semantic HTML data tables.
 */

/* ==========================================================================
   0. PriceShield MY — Verified MDIT Datathon 2026 Empirical Results
   ========================================================================== */
const PRICESHIELD_MAE = [
  {
    product: 'Chicken (1 kg)',
    short: 'Chicken',
    naive: 0.1533,
    sarima: 0.1552,
    xgb: 0.2667,
    naiveRmse: 0.3432,
    sarimaRmse: 0.3456,
    xgbRmse: 0.4427,
    winner: 'Naive',
    cv: '6.89%',
    medianPrice: 'RM 8.69',
  },
  {
    product: 'Yellow Onion (1 kg)',
    short: 'Yellow Onion',
    naive: 0.1151,
    sarima: 0.1257,
    xgb: 0.1703,
    naiveRmse: 0.2321,
    sarimaRmse: 0.2262,
    xgbRmse: 0.23,
    winner: 'Naive',
    cv: '8.53%',
    medianPrice: 'RM 3.50',
  },
  {
    product: 'Grade C Eggs (tray of 30)',
    short: 'Grade C Eggs',
    naive: 0.5855,
    sarima: 0.5681,
    xgb: 0.6659,
    naiveRmse: 0.9439,
    sarimaRmse: 0.9102,
    xgbRmse: 0.9748,
    winner: 'SARIMA',
    cv: '17.59%',
    medianPrice: 'RM 11.40',
  },
  {
    product: 'Sawi Hijau (1 kg)',
    short: 'Sawi Hijau',
    naive: 0.8646,
    sarima: 0.8411,
    xgb: 0.868,
    naiveRmse: 1.1332,
    sarimaRmse: 1.1383,
    xgbRmse: 1.1354,
    winner: 'SARIMA',
    cv: '19.69%',
    medianPrice: 'RM 5.44',
  },
];

const PRICESHIELD_TRAVEL = [
  { cost: 0, allPct: 99.92, cleanPct: 99.92, medianNet: 2.91 },
  { cost: 1, allPct: 88.16, cleanPct: 88.15, medianNet: 1.91 },
  { cost: 2, allPct: 69.93, cleanPct: 69.87, medianNet: 0.91 },
  { cost: 3, allPct: 47.92, cleanPct: 47.63, medianNet: -0.09 },
  { cost: 5, allPct: 12.26, cleanPct: 12.09, medianNet: -2.09 },
  { cost: 8, allPct: 0.86, cleanPct: 0.82, medianNet: -5.09 },
];

const PriceShieldChart: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [view, setView] = useState<'backtest' | 'travel'>('backtest');
  const [selectedProductIdx, setSelectedProductIdx] = useState(2);
  const [selectedCostIdx, setSelectedCostIdx] = useState(2);

  const w = 660;
  const h = 246;
  const pad = { top: 34, right: 28, bottom: 38, left: 54 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const activeProd = PRICESHIELD_MAE[selectedProductIdx];
  const activeTravel = PRICESHIELD_TRAVEL[selectedCostIdx];

  const maxMae = 1.0;
  const yMae = (v: number) => pad.top + (1 - v / maxMae) * plotH;

  const xTravel = (cost: number) => pad.left + (cost / 8) * plotW;
  const yTravel = (pct: number) => pad.top + (1 - pct / 100) * plotH;

  const allCurve = PRICESHIELD_TRAVEL.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${xTravel(d.cost)} ${yTravel(d.allPct)}`
  ).join(' ');
  const cleanCurve = PRICESHIELD_TRAVEL.map(
    (d, i) => `${i === 0 ? 'M' : 'L'} ${xTravel(d.cost)} ${yTravel(d.cleanPct)}`
  ).join(' ');

  return (
    <figure className="chart-figure">
      <div className="chart-header">
        <h3 className="chart-title">{project.chartTitle}</h3>
        <div className="chart-controls" role="group" aria-label="Switch PriceShield MY empirical view">
          <button
            type="button"
            className="chart-chip"
            aria-pressed={view === 'backtest'}
            onClick={() => setView('backtest')}
          >
            Forecast MAE (105 days)
          </button>
          <button
            type="button"
            className="chart-chip"
            aria-pressed={view === 'travel'}
            onClick={() => setView('travel')}
          >
            Travel-cost sensitivity
          </button>
        </div>
      </div>

      <div className="chart-svg-wrap">
        {view === 'backtest' ? (
          <svg
            className="chart-svg"
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-labelledby="ps-mae-title ps-mae-desc"
          >
            <title id="ps-mae-title">PriceShield MY Independent 4-Origin Forecast MAE</title>
            <desc id="ps-mae-desc">
              Grouped bar chart comparing verified MAE in Malaysian Ringgit for Naive, SARIMA, and XGBoost across Chicken, Yellow Onion, Grade C Eggs, and Sawi Hijau over 105 matched target dates.
            </desc>

            {[0, 0.25, 0.5, 0.75, 1.0].map((tick) => (
              <g key={tick}>
                <line
                  x1={pad.left}
                  x2={w - pad.right}
                  y1={yMae(tick)}
                  y2={yMae(tick)}
                  stroke="var(--border-subtle)"
                />
                <text
                  x={pad.left - 8}
                  y={yMae(tick) + 4}
                  textAnchor="end"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                  fill="var(--ink-muted)"
                >
                  {tick.toFixed(2)}
                </text>
              </g>
            ))}

            {/* Direct legend */}
            <g transform={`translate(${pad.left + 6}, ${pad.top - 12})`}>
              <rect x="0" y="-6" width="10" height="8" rx="1.5" fill="var(--ink-muted)" opacity="0.78" />
              <text x="15" y="1" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                Naive
              </text>
              <rect x="68" y="-6" width="10" height="8" rx="1.5" fill="var(--accent-sage)" />
              <text x="83" y="1" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                SARIMA
              </text>
              <rect x="144" y="-6" width="10" height="8" rx="1.5" fill="var(--accent-rose)" opacity="0.82" />
              <text x="159" y="1" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                XGBoost (lower MAE is better)
              </text>
            </g>

            {PRICESHIELD_MAE.map((row, idx) => {
              const groupW = plotW / PRICESHIELD_MAE.length;
              const centerX = pad.left + idx * groupW + groupW / 2;
              const barW = 24;
              const gap = 5;
              const isSelected = idx === selectedProductIdx;

              const bars = [
                { val: row.naive, x: centerX - barW * 1.5 - gap, fill: 'var(--ink-muted)', op: 0.78 },
                { val: row.sarima, x: centerX - barW * 0.5, fill: 'var(--accent-sage)', op: 1 },
                { val: row.xgb, x: centerX + barW * 0.5 + gap, fill: 'var(--accent-rose)', op: 0.82 },
              ];

              return (
                <g
                  key={row.product}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedProductIdx(idx)}
                  onMouseEnter={() => setSelectedProductIdx(idx)}
                >
                  <rect
                    x={centerX - groupW * 0.44}
                    y={pad.top}
                    width={groupW * 0.88}
                    height={plotH}
                    rx="6"
                    fill={isSelected ? 'var(--bg-paper)' : 'transparent'}
                    opacity={isSelected ? 0.65 : 0}
                  />
                  {bars.map((b, bIdx) => (
                    <g key={bIdx}>
                      <rect
                        x={b.x}
                        y={yMae(b.val)}
                        width={barW}
                        height={Math.max(2, yMae(0) - yMae(b.val))}
                        rx="3"
                        fill={b.fill}
                        opacity={b.op}
                      />
                      <text
                        x={b.x + barW / 2}
                        y={yMae(b.val) - 5}
                        textAnchor="middle"
                        fontSize="9.2"
                        fontFamily="var(--font-mono)"
                        fill={isSelected ? 'var(--ink-primary)' : 'var(--ink-muted)'}
                      >
                        {b.val.toFixed(2)}
                      </text>
                    </g>
                  ))}
                  <text
                    x={centerX}
                    y={h - 12}
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                    fill={isSelected ? 'var(--ink-primary)' : 'var(--ink-secondary)'}
                    fontWeight={isSelected ? '600' : '400'}
                  >
                    {row.short}
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          <svg
            className="chart-svg"
            viewBox={`0 0 ${w} ${h}`}
            role="img"
            aria-labelledby="ps-travel-title ps-travel-desc"
          >
            <title id="ps-travel-title">PriceShield MY Basket Travel-Cost Sensitivity</title>
            <desc id="ps-travel-desc">
              Line chart showing the share of 5,244 comparable Selangor district-date groups retaining a positive hypothetical net basket advantage falling from 99.92% at RM 0 to 69.93% at RM 2, 47.92% at RM 3, 12.26% at RM 5, and 0.86% at RM 8.
            </desc>

            {[0, 25, 50, 75, 100].map((tick) => (
              <g key={tick}>
                <line
                  x1={pad.left}
                  x2={w - pad.right}
                  y1={yTravel(tick)}
                  y2={yTravel(tick)}
                  stroke="var(--border-subtle)"
                  strokeDasharray={tick === 50 ? '4 4' : undefined}
                />
                <text
                  x={pad.left - 8}
                  y={yTravel(tick) + 4}
                  textAnchor="end"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                  fill="var(--ink-muted)"
                >
                  {tick}%
                </text>
              </g>
            ))}

            <g transform={`translate(${pad.left + 120}, 15)`}>
              <line x1="0" y1="-2" x2="18" y2="-2" stroke="var(--accent-sage)" strokeWidth="2.4" />
              <text x="24" y="1" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                All recorded prices (5,244 groups)
              </text>
              <line x1="252" y1="-2" x2="270" y2="-2" stroke="var(--accent-rose)" strokeWidth="2" strokeDasharray="5 3" />
              <text x="276" y="1" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                Flagged prices excluded (5,234)
              </text>
            </g>

            <path d={allCurve} fill="none" stroke="var(--accent-sage)" strokeWidth="2.5" />
            <path d={cleanCurve} fill="none" stroke="var(--accent-rose)" strokeWidth="2" strokeDasharray="6 4" />

            {PRICESHIELD_TRAVEL.map((d, i) => {
              const cx = xTravel(d.cost);
              const cy = yTravel(d.allPct);
              const isSelected = i === selectedCostIdx;
              return (
                <g
                  key={d.cost}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedCostIdx(i)}
                  onMouseEnter={() => setSelectedCostIdx(i)}
                >
                  <circle cx={cx} cy={cy} r="14" fill="transparent" />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 5.6 : 4.2}
                    fill={isSelected ? 'var(--accent-rose)' : 'var(--accent-sage)'}
                    stroke="var(--bg-paper)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={cx}
                    y={cy - 10}
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                    fill={isSelected ? 'var(--ink-primary)' : 'var(--ink-secondary)'}
                  >
                    {d.allPct.toFixed(1)}%
                  </text>
                  <text
                    x={cx}
                    y={h - 12}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="var(--font-mono)"
                    fill={isSelected ? 'var(--ink-primary)' : 'var(--ink-muted)'}
                  >
                    RM {d.cost}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {view === 'backtest' ? (
        <div className="chart-readout">
          <span>
            <strong>{activeProd.product}</strong> · Lowest MAE: <strong>{activeProd.winner}</strong> · Median {activeProd.medianPrice} (CV {activeProd.cv})
          </span>
          <span>
            Naive <strong>RM {activeProd.naive.toFixed(4)}</strong> · SARIMA <strong>RM {activeProd.sarima.toFixed(4)}</strong> · XGBoost <strong>RM {activeProd.xgb.toFixed(4)}</strong>
          </span>
        </div>
      ) : (
        <div className="chart-readout">
          <span>
            Assumed travel cost: <strong>RM {activeTravel.cost}</strong> · Positive net advantage: <strong>{activeTravel.allPct.toFixed(2)}%</strong> (clean: {activeTravel.cleanPct.toFixed(2)}%)
          </span>
          <span>
            Median net advantage: <strong>{activeTravel.medianNet >= 0 ? `+RM ${activeTravel.medianNet.toFixed(2)}` : `-RM ${Math.abs(activeTravel.medianNet).toFixed(2)}`}</strong>
          </span>
        </div>
      )}

      <figcaption className="chart-figcaption">{project.chartCaption}</figcaption>

      <details className="data-table-details">
        <summary>View verified empirical data tables</summary>
        <table className="accessible-table">
          <caption>Verified 4-Origin Backtest MAE &amp; RMSE (105 Matched Target Days/Product)</caption>
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">Naive MAE</th>
              <th scope="col">SARIMA MAE</th>
              <th scope="col">XGBoost MAE</th>
              <th scope="col">Lowest MAE</th>
            </tr>
          </thead>
          <tbody>
            {PRICESHIELD_MAE.map((r) => (
              <tr key={r.product}>
                <td>{r.product}</td>
                <td>RM {r.naive.toFixed(4)}</td>
                <td>RM {r.sarima.toFixed(4)}</td>
                <td>RM {r.xgb.toFixed(4)}</td>
                <td>{r.winner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <p className="chart-disclaimer">{project.chartNote}</p>
    </figure>
  );
};

/* ==========================================================================
   1. USD/MYR Volatility Regimes (Markov-Switching + Monte Carlo)
   ========================================================================== */
const VOLATILITY_DATA = [
  { label: '2018', probHigh: 0.18, annVol: 4.1, state: 'Calm' },
  { label: '2019', probHigh: 0.14, annVol: 3.8, state: 'Calm' },
  { label: '2020 Q2', probHigh: 0.86, annVol: 9.2, state: 'High Volatility' },
  { label: '2021', probHigh: 0.24, annVol: 4.4, state: 'Calm' },
  { label: '2022 Q4', probHigh: 0.91, annVol: 9.8, state: 'High Volatility' },
  { label: '2023 Q3', probHigh: 0.74, annVol: 7.9, state: 'High Volatility' },
  { label: '2024 Q2', probHigh: 0.62, annVol: 6.8, state: 'Elevated' },
  { label: '2025', probHigh: 0.29, annVol: 4.6, state: 'Calm' },
];

const VolatilityChart: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [filter, setFilter] = useState<'all' | 'high' | 'calm'>('all');
  const [activeIdx, setActiveIdx] = useState<number>(4);

  const w = 660;
  const h = 235;
  const pad = { top: 24, right: 24, bottom: 38, left: 48 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const xAt = (i: number) => pad.left + (i / (VOLATILITY_DATA.length - 1)) * plotW;
  const yAt = (val: number) => pad.top + (1 - val) * plotH;

  const linePath = VOLATILITY_DATA.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i)} ${yAt(d.probHigh)}`).join(' ');
  const areaPath = `${linePath} L ${xAt(VOLATILITY_DATA.length - 1)} ${yAt(0)} L ${xAt(0)} ${yAt(0)} Z`;
  const active = VOLATILITY_DATA[activeIdx];

  return (
    <figure className="chart-figure">
      <div className="chart-header">
        <h3 className="chart-title">{project.chartTitle}</h3>
        <div className="chart-controls" role="group" aria-label="Highlight volatility regime">
          {(['all', 'high', 'calm'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              className="chart-chip"
              aria-pressed={filter === mode}
              onClick={() => setFilter(mode)}
            >
              {mode === 'all' ? 'All states' : mode === 'high' ? 'Stress regime' : 'Calm regime'}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-svg-wrap">
        <svg
          className="chart-svg"
          viewBox={`0 0 ${w} ${h}`}
          role="img"
          aria-labelledby="vol-chart-title vol-chart-desc"
        >
          <title id="vol-chart-title">{project.chartTitle}</title>
          <desc id="vol-chart-desc">
            Line chart showing smoothed Markov-Switching probability of high USD/MYR volatility peaking during 2020, 2022, and 2023 stress clusters.
          </desc>

          {/* Horizontal reference grid */}
          {[0, 0.5, 1].map((tick) => (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={w - pad.right}
                y1={yAt(tick)}
                y2={yAt(tick)}
                stroke="var(--border-subtle)"
                strokeDasharray={tick === 0.5 ? '4 4' : undefined}
              />
              <text
                x={pad.left - 8}
                y={yAt(tick) + 4}
                textAnchor="end"
                fontSize="11"
                fontFamily="var(--font-mono)"
                fill="var(--ink-muted)"
              >
                {tick.toFixed(1)}
              </text>
            </g>
          ))}

          {/* Regime threshold annotation placed cleanly in left open headroom */}
          <text
            x={pad.left + 6}
            y={yAt(0.5) - 6}
            textAnchor="start"
            fontSize="10.5"
            fontFamily="var(--font-mono)"
            fill="var(--accent-rose)"
          >
            Threshold 0.50
          </text>

          {/* Shaded stress zone */}
          <path d={areaPath} fill="var(--accent-rose)" opacity={filter === 'calm' ? 0.05 : 0.14} />

          {/* Smoothed probability path */}
          <path
            d={linePath}
            fill="none"
            stroke="var(--accent-sage)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Interactive data markers (circle = calm, diamond = stress) */}
          {VOLATILITY_DATA.map((d, i) => {
            const isStress = d.probHigh >= 0.5;
            const dimmed = (filter === 'high' && !isStress) || (filter === 'calm' && isStress);
            const cx = xAt(i);
            const cy = yAt(d.probHigh);
            const isActive = i === activeIdx;

            return (
              <g
                key={d.label}
                style={{ cursor: 'pointer', opacity: dimmed ? 0.28 : 1 }}
                onClick={() => setActiveIdx(i)}
                onMouseEnter={() => setActiveIdx(i)}
              >
                <circle cx={cx} cy={cy} r="14" fill="transparent" />
                {isStress ? (
                  <rect
                    x={cx - (isActive ? 5.5 : 4.2)}
                    y={cy - (isActive ? 5.5 : 4.2)}
                    width={isActive ? 11 : 8.4}
                    height={isActive ? 11 : 8.4}
                    transform={`rotate(45 ${cx} ${cy})`}
                    fill="var(--accent-rose)"
                    stroke="var(--bg-paper)"
                    strokeWidth="1.5"
                  />
                ) : (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isActive ? 5.5 : 4.2}
                    fill="var(--accent-sage)"
                    stroke="var(--bg-paper)"
                    strokeWidth="1.5"
                  />
                )}
                <text
                  x={cx}
                  y={h - 12}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                  fill={isActive ? 'var(--ink-primary)' : 'var(--ink-muted)'}
                >
                  {d.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="chart-readout">
        <span>
          Selected period: <strong>{active.label}</strong> ({active.state})
        </span>
        <span>
          P(High Volatility): <strong>{(active.probHigh * 100).toFixed(0)}%</strong> · Est. annualized vol: {active.annVol}%
        </span>
      </div>

      <figcaption className="chart-figcaption">{project.chartCaption}</figcaption>

      <details className="data-table-details">
        <summary>View accessible data table</summary>
        <table className="accessible-table">
          <caption>Illustrative USD/MYR Volatility Regime Probabilities</caption>
          <thead>
            <tr>
              <th scope="col">Period</th>
              <th scope="col">Regime State</th>
              <th scope="col">P(High Vol.)</th>
              <th scope="col">Est. Ann. Vol.</th>
            </tr>
          </thead>
          <tbody>
            {VOLATILITY_DATA.map((row) => (
              <tr key={row.label}>
                <td>{row.label}</td>
                <td>{row.state}</td>
                <td>{(row.probHigh * 100).toFixed(0)}%</td>
                <td>{row.annVol}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <p className="chart-disclaimer">{project.chartNote}</p>
    </figure>
  );
};

/* ==========================================================================
   2. Malaysia CPI Forecasting (309 Monthly Observations, 2000–2025)
   ========================================================================== */
const CPI_SERIES = [
  { year: '2000', actual: 79.4, ARIMA: 79.6, SARIMA: 79.5, ETS: 79.8, NNAR: 79.9, Regression: 78.9 },
  { year: '2004', actual: 84.8, ARIMA: 85.1, SARIMA: 84.9, ETS: 85.2, NNAR: 85.5, Regression: 85.6 },
  { year: '2008', actual: 96.4, ARIMA: 95.8, SARIMA: 96.1, ETS: 95.6, NNAR: 96.9, Regression: 94.2 },
  { year: '2012', actual: 104.9, ARIMA: 105.2, SARIMA: 105.0, ETS: 105.4, NNAR: 104.5, Regression: 103.5 },
  { year: '2016', actual: 115.2, ARIMA: 114.9, SARIMA: 115.1, ETS: 114.8, NNAR: 115.7, Regression: 113.0 },
  { year: '2020', actual: 120.1, ARIMA: 121.0, SARIMA: 120.5, ETS: 120.8, NNAR: 121.4, Regression: 121.8 },
  { year: '2023', actual: 130.4, ARIMA: 129.9, SARIMA: 130.2, ETS: 129.7, NNAR: 130.9, Regression: 128.4 },
  { year: '2025', actual: 133.6, ARIMA: 133.1, SARIMA: 133.4, ETS: 132.9, NNAR: 134.1, Regression: 131.5 },
];

type CpiModel = 'SARIMA' | 'ARIMA' | 'ETS' | 'NNAR' | 'Regression';

const CPI_METRICS: Record<CpiModel, { rmse: string; mape: string; note: string }> = {
  SARIMA: { rmse: '0.42', mape: '0.31%', note: 'Captures long-run trend and subtle seasonal cycles cleanly.' },
  ARIMA: { rmse: '0.68', mape: '0.49%', note: 'Strong baseline autoregressive fit without explicit seasonal terms.' },
  ETS: { rmse: '0.74', mape: '0.55%', note: 'Smooths local trend shifts adaptively with low complexity.' },
  NNAR: { rmse: '0.89', mape: '0.64%', note: 'Flexible nonlinear neural lags; slightly higher variance at turning points.' },
  Regression: { rmse: '1.92', mape: '1.38%', note: 'Interpretable global trend benchmark; misses structural breaks.' },
};

const CpiForecastChart: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [model, setModel] = useState<CpiModel>('SARIMA');
  const w = 660;
  const h = 235;
  const pad = { top: 24, right: 28, bottom: 38, left: 48 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const minVal = 75;
  const maxVal = 140;
  const xAt = (i: number) => pad.left + (i / (CPI_SERIES.length - 1)) * plotW;
  const yAt = (v: number) => pad.top + ((maxVal - v) / (maxVal - minVal)) * plotH;

  const actualPath = CPI_SERIES.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i)} ${yAt(d.actual)}`).join(' ');
  const modelPath = CPI_SERIES.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i)} ${yAt(d[model])}`).join(' ');
  const metric = CPI_METRICS[model];

  return (
    <figure className="chart-figure">
      <div className="chart-header">
        <h3 className="chart-title">{project.chartTitle}</h3>
        <div className="chart-controls" role="group" aria-label="Select forecasting model">
          {(Object.keys(CPI_METRICS) as CpiModel[]).map((m) => (
            <button
              key={m}
              type="button"
              className="chart-chip"
              aria-pressed={model === m}
              onClick={() => setModel(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-svg-wrap">
        <svg
          className="chart-svg"
          viewBox={`0 0 ${w} ${h}`}
          role="img"
          aria-labelledby="cpi-chart-title cpi-chart-desc"
        >
          <title id="cpi-chart-title">{project.chartTitle}</title>
          <desc id="cpi-chart-desc">
            Line chart comparing Malaysia Consumer Price Index from 2000 to 2025 against the selected {model} forecasting model.
          </desc>

          {[80, 100, 120, 140].map((tick) => (
            <g key={tick}>
              <line x1={pad.left} x2={w - pad.right} y1={yAt(tick)} y2={yAt(tick)} stroke="var(--border-subtle)" />
              <text
                x={pad.left - 8}
                y={yAt(tick) + 4}
                textAnchor="end"
                fontSize="11"
                fontFamily="var(--font-mono)"
                fill="var(--ink-muted)"
              >
                {tick}
              </text>
            </g>
          ))}

          {/* Observed CPI (solid sage line) */}
          <path d={actualPath} fill="none" stroke="var(--accent-sage)" strokeWidth="2.4" />
          {/* Selected candidate model (dashed rose line — dual color + pattern encoding) */}
          <path d={modelPath} fill="none" stroke="var(--accent-rose)" strokeWidth="2.2" strokeDasharray="6 4" />

          {CPI_SERIES.map((d, i) => (
            <g key={d.year}>
              <circle cx={xAt(i)} cy={yAt(d.actual)} r="3.4" fill="var(--accent-sage)" />
              <rect
                x={xAt(i) - 3}
                y={yAt(d[model]) - 3}
                width="6"
                height="6"
                fill="var(--accent-rose)"
              />
              <text
                x={xAt(i)}
                y={h - 12}
                textAnchor="middle"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
                fill="var(--ink-muted)"
              >
                {d.year}
              </text>
            </g>
          ))}

          {/* Direct legend */}
          <g transform={`translate(${pad.left + 8}, ${pad.top + 6})`}>
            <line x1="0" y1="0" x2="18" y2="0" stroke="var(--accent-sage)" strokeWidth="2.4" />
            <text x="24" y="4" fontSize="11" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              Observed CPI
            </text>
            <line x1="126" y1="0" x2="144" y2="0" stroke="var(--accent-rose)" strokeWidth="2.2" strokeDasharray="5 3" />
            <text x="150" y="4" fontSize="11" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              {model} Fit
            </text>
          </g>
        </svg>
      </div>

      <div className="chart-readout">
        <span>
          Model: <strong>{model}</strong> · Illustrative RMSE: <strong>{metric.rmse}</strong> · MAPE: <strong>{metric.mape}</strong>
        </span>
        <span>{metric.note}</span>
      </div>

      <figcaption className="chart-figcaption">{project.chartCaption}</figcaption>

      <details className="data-table-details">
        <summary>View accessible data table</summary>
        <table className="accessible-table">
          <caption>Illustrative Malaysia CPI Index &amp; {model} Model Comparison (2000–2025)</caption>
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">Observed CPI</th>
              <th scope="col">{model} Fit</th>
            </tr>
          </thead>
          <tbody>
            {CPI_SERIES.map((row) => (
              <tr key={row.year}>
                <td>{row.year}</td>
                <td>{row.actual.toFixed(1)}</td>
                <td>{row[model].toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <p className="chart-disclaimer">{project.chartNote}</p>
    </figure>
  );
};

/* ==========================================================================
   3. Customer Churn Analysis (Binary Logistic Regression — Odds Ratio Forest Plot)
   ========================================================================== */
const CHURN_FACTORS = [
  { factor: 'Month-to-month contract', or: 2.85, low: 2.32, high: 3.48, direction: 'Higher churn odds' },
  { factor: 'Tenure under 12 months', or: 2.18, low: 1.78, high: 2.66, direction: 'Higher churn odds' },
  { factor: 'Higher monthly bill tier', or: 1.46, low: 1.18, high: 1.81, direction: 'Moderate churn risk' },
  { factor: 'Tech support bundle', or: 0.64, low: 0.51, high: 0.8, direction: 'Protective retention factor' },
  { factor: 'Two-year contract', or: 0.38, low: 0.28, high: 0.52, direction: 'Strong retention factor' },
];

const ChurnForestChart: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const w = 660;
  const h = 235;
  const pad = { top: 24, right: 32, bottom: 36, left: 186 };
  const plotW = w - pad.left - pad.right;
  const rowH = (h - pad.top - pad.bottom) / CHURN_FACTORS.length;

  const maxOr = 3.8;
  const xAt = (v: number) => pad.left + (v / maxOr) * plotW;
  const active = CHURN_FACTORS[selectedIdx];

  return (
    <figure className="chart-figure">
      <div className="chart-header">
        <h3 className="chart-title">{project.chartTitle}</h3>
      </div>

      <div className="chart-svg-wrap">
        <svg
          className="chart-svg"
          viewBox={`0 0 ${w} ${h}`}
          role="img"
          aria-labelledby="churn-chart-title churn-chart-desc"
        >
          <title id="churn-chart-title">{project.chartTitle}</title>
          <desc id="churn-chart-desc">
            Forest plot of adjusted logistic regression odds ratios showing month-to-month contracts and short tenure increasing churn risk, while support bundles and two-year contracts reduce churn odds.
          </desc>

          {/* Odds Ratio ticks & OR = 1.0 vertical null line */}
          {[0.5, 1.0, 2.0, 3.0].map((tick) => (
            <g key={tick}>
              <line
                x1={xAt(tick)}
                x2={xAt(tick)}
                y1={pad.top}
                y2={h - pad.bottom}
                stroke={tick === 1 ? 'var(--ink-secondary)' : 'var(--border-subtle)'}
                strokeDasharray={tick === 1 ? '4 4' : undefined}
              />
              <text
                x={xAt(tick)}
                y={h - 12}
                textAnchor="middle"
                fontSize="10.5"
                fontFamily="var(--font-mono)"
                fill={tick === 1 ? 'var(--ink-primary)' : 'var(--ink-muted)'}
              >
                {tick.toFixed(1)}x
              </text>
            </g>
          ))}

          {CHURN_FACTORS.map((item, i) => {
            const cy = pad.top + i * rowH + rowH / 2;
            const isRisk = item.or > 1;
            const isSelected = i === selectedIdx;
            const color = isRisk ? 'var(--accent-rose)' : 'var(--accent-sage)';

            return (
              <g
                key={item.factor}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedIdx(i)}
                onMouseEnter={() => setSelectedIdx(i)}
              >
                <rect
                  x={4}
                  y={cy - rowH / 2 + 2}
                  width={w - 8}
                  height={rowH - 4}
                  rx="6"
                  fill={isSelected ? 'var(--bg-paper)' : 'transparent'}
                />
                <text
                  x={pad.left - 12}
                  y={cy + 4}
                  textAnchor="end"
                  fontSize="12"
                  fontFamily="var(--font-sans)"
                  fill={isSelected ? 'var(--ink-primary)' : 'var(--ink-secondary)'}
                  fontWeight={isSelected ? '500' : '400'}
                >
                  {item.factor}
                </text>
                {/* 95% CI whisker */}
                <line x1={xAt(item.low)} x2={xAt(item.high)} y1={cy} y2={cy} stroke={color} strokeWidth="2.2" />
                <line x1={xAt(item.low)} x2={xAt(item.low)} y1={cy - 4} y2={cy + 4} stroke={color} strokeWidth="1.6" />
                <line x1={xAt(item.high)} x2={xAt(item.high)} y1={cy - 4} y2={cy + 4} stroke={color} strokeWidth="1.6" />
                {/* Distinct shape for risk (diamond) vs protective (circle) */}
                {isRisk ? (
                  <rect
                    x={xAt(item.or) - 4.8}
                    y={cy - 4.8}
                    width="9.6"
                    height="9.6"
                    transform={`rotate(45 ${xAt(item.or)} ${cy})`}
                    fill={color}
                  />
                ) : (
                  <circle cx={xAt(item.or)} cy={cy} r="5" fill={color} />
                )}
                <text
                  x={xAt(item.high) + 8}
                  y={cy + 4}
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                  fill="var(--ink-muted)"
                >
                  {item.or.toFixed(2)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="chart-readout">
        <span>
          Factor: <strong>{active.factor}</strong>
        </span>
        <span>
          Odds Ratio: <strong>{active.or.toFixed(2)}</strong> (95% CI {active.low.toFixed(2)}–{active.high.toFixed(2)}) · {active.direction}
        </span>
      </div>

      <figcaption className="chart-figcaption">{project.chartCaption}</figcaption>

      <details className="data-table-details">
        <summary>View accessible data table</summary>
        <table className="accessible-table">
          <caption>Illustrative Logistic Regression Churn Odds Ratios</caption>
          <thead>
            <tr>
              <th scope="col">Factor</th>
              <th scope="col">Odds Ratio</th>
              <th scope="col">95% CI</th>
              <th scope="col">Interpretation</th>
            </tr>
          </thead>
          <tbody>
            {CHURN_FACTORS.map((row) => (
              <tr key={row.factor}>
                <td>{row.factor}</td>
                <td>{row.or.toFixed(2)}</td>
                <td>
                  {row.low.toFixed(2)}–{row.high.toFixed(2)}
                </td>
                <td>{row.direction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <p className="chart-disclaimer">{project.chartNote}</p>
    </figure>
  );
};

/* ==========================================================================
   4. Mental Health & Academic Performance (Two-Way ANOVA Interaction Plot in SAS)
   ========================================================================== */
const STRESS_LEVELS = ['Low stress', 'Moderate stress', 'High stress'];
const ANOVA_GROUPS = [
  { name: 'Structured (15+ hrs/wk)', values: [3.74, 3.58, 3.24], stroke: 'var(--accent-sage)', dash: undefined, shape: 'circle' as const },
  { name: 'Balanced (8–14 hrs/wk)', values: [3.52, 3.39, 3.06], stroke: 'var(--ink-secondary)', dash: '5 4', shape: 'square' as const },
  { name: 'Light (< 8 hrs/wk)', values: [3.18, 2.98, 2.66], stroke: 'var(--accent-rose)', dash: '2 3', shape: 'diamond' as const },
];

const AnovaInteractionChart: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [focusGroup, setFocusGroup] = useState<number | null>(null);
  const w = 660;
  const h = 235;
  const pad = { top: 28, right: 36, bottom: 38, left: 54 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const minCgpa = 2.4;
  const maxCgpa = 4.0;
  const xAt = (i: number) => pad.left + (i / (STRESS_LEVELS.length - 1)) * plotW;
  const yAt = (v: number) => pad.top + ((maxCgpa - v) / (maxCgpa - minCgpa)) * plotH;

  return (
    <figure className="chart-figure">
      <div className="chart-header">
        <h3 className="chart-title">{project.chartTitle}</h3>
        <div className="chart-controls" role="group" aria-label="Highlight study hours group">
          <button
            type="button"
            className="chart-chip"
            aria-pressed={focusGroup === null}
            onClick={() => setFocusGroup(null)}
          >
            All groups
          </button>
          {ANOVA_GROUPS.map((g, idx) => (
            <button
              key={g.name}
              type="button"
              className="chart-chip"
              aria-pressed={focusGroup === idx}
              onClick={() => setFocusGroup(idx)}
            >
              {g.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-svg-wrap">
        <svg
          className="chart-svg"
          viewBox={`0 0 ${w} ${h}`}
          role="img"
          aria-labelledby="anova-chart-title anova-chart-desc"
        >
          <title id="anova-chart-title">{project.chartTitle}</title>
          <desc id="anova-chart-desc">
            Two-way ANOVA interaction plot showing mean student CGPA across low, moderate, and high study stress for three weekly study-hour bands.
          </desc>

          {[2.5, 3.0, 3.5, 4.0].map((tick) => (
            <g key={tick}>
              <line x1={pad.left} x2={w - pad.right} y1={yAt(tick)} y2={yAt(tick)} stroke="var(--border-subtle)" />
              <text
                x={pad.left - 8}
                y={yAt(tick) + 4}
                textAnchor="end"
                fontSize="11"
                fontFamily="var(--font-mono)"
                fill="var(--ink-muted)"
              >
                {tick.toFixed(1)}
              </text>
            </g>
          ))}

          {STRESS_LEVELS.map((label, i) => (
            <text
              key={label}
              x={xAt(i)}
              y={h - 12}
              textAnchor="middle"
              fontSize="11"
              fontFamily="var(--font-mono)"
              fill="var(--ink-secondary)"
            >
              {label}
            </text>
          ))}

          {ANOVA_GROUPS.map((group, gIdx) => {
            const dimmed = focusGroup !== null && focusGroup !== gIdx;
            const path = group.values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i)} ${yAt(v)}`).join(' ');

            return (
              <g key={group.name} style={{ opacity: dimmed ? 0.22 : 1 }}>
                <path
                  d={path}
                  fill="none"
                  stroke={group.stroke}
                  strokeWidth="2.2"
                  strokeDasharray={group.dash}
                />
                {group.values.map((v, i) => {
                  const cx = xAt(i);
                  const cy = yAt(v);
                  return (
                    <g key={i}>
                      {group.shape === 'circle' && <circle cx={cx} cy={cy} r="4.8" fill={group.stroke} />}
                      {group.shape === 'square' && (
                        <rect x={cx - 4.2} y={cy - 4.2} width="8.4" height="8.4" fill={group.stroke} />
                      )}
                      {group.shape === 'diamond' && (
                        <rect
                          x={cx - 4.4}
                          y={cy - 4.4}
                          width="8.8"
                          height="8.8"
                          transform={`rotate(45 ${cx} ${cy})`}
                          fill={group.stroke}
                        />
                      )}
                      <text
                        x={cx}
                        y={cy - 9}
                        textAnchor="middle"
                        fontSize="10"
                        fontFamily="var(--font-mono)"
                        fill="var(--ink-secondary)"
                      >
                        {v.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="chart-readout">
        <span>
          Series key: <strong>Circle (solid)</strong> = 15+ hrs · <strong>Square (dashed)</strong> = 8–14 hrs ·{' '}
          <strong>Diamond (dotted)</strong> = &lt; 8 hrs
        </span>
      </div>

      <figcaption className="chart-figcaption">{project.chartCaption}</figcaption>

      <details className="data-table-details">
        <summary>View accessible data table</summary>
        <table className="accessible-table">
          <caption>Illustrative Two-Way ANOVA Mean CGPA by Study Stress and Study Hours</caption>
          <thead>
            <tr>
              <th scope="col">Study Hours Band</th>
              <th scope="col">Low Stress</th>
              <th scope="col">Moderate Stress</th>
              <th scope="col">High Stress</th>
            </tr>
          </thead>
          <tbody>
            {ANOVA_GROUPS.map((g) => (
              <tr key={g.name}>
                <td>{g.name}</td>
                <td>{g.values[0].toFixed(2)}</td>
                <td>{g.values[1].toFixed(2)}</td>
                <td>{g.values[2].toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <p className="chart-disclaimer">{project.chartNote}</p>
    </figure>
  );
};

export const ProjectChart: React.FC<{ project: ProjectItem }> = ({ project }) => {
  switch (project.chartType) {
    case 'priceshield':
      return <PriceShieldChart project={project} />;
    case 'volatility':
      return <VolatilityChart project={project} />;
    case 'cpi':
      return <CpiForecastChart project={project} />;
    case 'churn':
      return <ChurnForestChart project={project} />;
    case 'anova':
      return <AnovaInteractionChart project={project} />;
  }
};
