import React from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface DataStatsStripProps {
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Anti-AI-slop, Edward-Tufte-inspired editorial Statistical Ledger placed front and center
 * in the Hero. Uses 100% factual metrics from Nur Afifah's academic and operational record,
 * crisp 1px archival hairline borders, tabular numerals, and minimalist SVG micro-sparklines.
 */
export const DataStatsStrip: React.FC<DataStatsStripProps> = ({ onSelectProject }) => {
  const priceShieldProject = PROJECTS.find((p) => p.id === 'priceshield-my') ?? PROJECTS[0];
  const cpiProject = PROJECTS.find((p) => p.id === 'malaysia-cpi-forecasting') ?? PROJECTS[2];

  return (
    <div className="stats-ledger-wrap" aria-label="Key statistical and analytical highlights">
      <div className="stats-ledger-head">
        <span className="stats-ledger-eyebrow">Quantitative Profile · Academic &amp; Work Highlights</span>
        <span className="stats-ledger-note">Select a study to inspect the full analysis</span>
      </div>

      <div className="stats-ledger-grid">
        {/* Cell 1: Academic Standing (UPM + ASPer) */}
        <a href="#about" className="stat-cell">
          <div className="stat-cell-top">
            <span className="stat-cell-code">01 · UPM</span>
            <span className="stat-cell-meta">2022–2027</span>
          </div>
          <div className="stat-cell-figure">
            <span className="stat-num">3.45</span>
            <span className="stat-unit">/ 4.00</span>
          </div>
          <span className="stat-label">B.Sc. Statistics (Hons.)</span>
          <p className="stat-detail">Following 3.85 CGPA in Foundation in Agricultural Science (ASPer UPM).</p>
          {/* Tufte horizontal proportion bars */}
          <svg viewBox="0 0 180 28" className="stat-spark" aria-hidden="true">
            <text x="0" y="9" className="spark-txt">B.Sc.</text>
            <rect x="34" y="3" width="146" height="5" rx="2.5" className="spark-track" />
            <rect x="34" y="3" width="126" height="5" rx="2.5" className="spark-sage" />
            <text x="0" y="23" className="spark-txt">ASPer</text>
            <rect x="34" y="17" width="146" height="5" rx="2.5" className="spark-track" />
            <rect x="34" y="17" width="140.5" height="5" rx="2.5" className="spark-rose" />
          </svg>
        </a>

        {/* Cell 2: PriceShield MY Live R Shiny App (MDIT Datathon 2026) */}
        <button
          type="button"
          className="stat-cell stat-cell-btn"
          onClick={() => priceShieldProject && onSelectProject(priceShieldProject)}
        >
          <div className="stat-cell-top">
            <span className="stat-cell-code">02 · Live R Shiny</span>
            <span className="stat-cell-meta">MDIT 2026</span>
          </div>
          <div className="stat-cell-figure">
            <span className="stat-num">172k</span>
            <span className="stat-unit">records</span>
          </div>
          <span className="stat-label">PriceShield MY Dashboard</span>
          <p className="stat-detail">145 Selangor premises, 26,920 baskets &amp; zero-leakage Naive, SARIMA &amp; XGBoost backtests.</p>
          {/* Minimalist travel-cost decay sparkline */}
          <svg viewBox="0 0 180 28" className="stat-spark" aria-hidden="true">
            <polyline
              points="4,4 34,8 66,12 98,17 136,23 176,26"
              fill="none"
              className="spark-line-rose"
            />
            <circle cx="66" cy="12" r="2.6" className="spark-dot-rose" />
            <circle cx="136" cy="23" r="2.2" className="spark-sage" />
          </svg>
        </button>

        {/* Cell 3: 309-Month Malaysian CPI Forecast Benchmark */}
        <button
          type="button"
          className="stat-cell stat-cell-btn"
          onClick={() => cpiProject && onSelectProject(cpiProject)}
        >
          <div className="stat-cell-top">
            <span className="stat-cell-code">03 · Time Series</span>
            <span className="stat-cell-meta">5 Models</span>
          </div>
          <div className="stat-cell-figure">
            <span className="stat-num">309</span>
            <span className="stat-unit">months</span>
          </div>
          <span className="stat-label">Malaysian CPI Forecast Study</span>
          <p className="stat-detail">2000–2025 series benchmarking ARIMA, SARIMA, ETS, NNAR, and Regression.</p>
          {/* Minimalist CPI trajectory + forecast cone sparkline */}
          <svg viewBox="0 0 180 28" className="stat-spark" aria-hidden="true">
            <polygon points="132,12 178,4 178,18 132,15" className="spark-band-sage" />
            <polyline
              points="2,24 28,22 54,19 82,17 108,14 132,13 156,11 178,9"
              fill="none"
              className="spark-line-sage"
            />
            <circle cx="132" cy="13" r="2.4" className="spark-dot-rose" />
          </svg>
        </button>

        {/* Cell 4: 100% POS Reconciliation & Commercial Rigour */}
        <a href="#experience" className="stat-cell">
          <div className="stat-cell-top">
            <span className="stat-cell-code">04 · Operations</span>
            <span className="stat-cell-meta">~100 / day</span>
          </div>
          <div className="stat-cell-figure">
            <span className="stat-num">100%</span>
            <span className="stat-unit">accuracy</span>
          </div>
          <span className="stat-label">End-of-Shift Reconciliation</span>
          <p className="stat-detail">Zero-variance POS balancing across cash, e-wallet &amp; card at Watsons + daily KPI logs.</p>
          {/* Clean parity ledger ticks */}
          <svg viewBox="0 0 180 28" className="stat-spark" aria-hidden="true">
            <line x1="2" y1="14" x2="178" y2="14" className="spark-baseline" />
            {[14, 34, 54, 74, 94, 114, 134, 154, 170].map((cx) => (
              <circle key={cx} cx={cx} cy="14" r="3" className="spark-sage" />
            ))}
          </svg>
        </a>
      </div>

      <div className="stats-stack-line">
        <span className="stats-stack-label">Analytical toolkit</span>
        <span className="stats-stack-values">
          R &amp; R Shiny · Python (Jupyter) · XGBoost · SQL · SAS · SPSS · Power BI · Tableau · Microsoft Excel
        </span>
      </div>
    </div>
  );
};
