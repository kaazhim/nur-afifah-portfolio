import React from 'react';
import type { ProjectChartType } from '../data/portfolioData';

interface ProjectProofPreviewProps {
  kind: ProjectChartType;
  size?: 'thumb' | 'cover';
}

/**
 * Razor-sharp, authentic technical analytics dashboard & statistical output previews
 * (Jupyter Python Markov-Switching, Power BI CPI Benchmark, R Studio Logistic Regression,
 * and SAS PROC GLM Two-Way ANOVA). Adapts natively to Light & Dark themes with zero blurred text.
 */
export const ProjectProofPreview: React.FC<ProjectProofPreviewProps> = ({
  kind,
  size = 'thumb',
}) => {
  const isCover = size === 'cover';

  return (
    <div
      className={`proof-dashboard ${isCover ? 'proof-dashboard-cover' : 'proof-dashboard-thumb'}`}
      aria-hidden="true"
    >
      {kind === 'priceshield' && (
        <svg viewBox="0 0 420 245" className="proof-svg">
          {/* Window chrome */}
          <rect x="0" y="0" width="420" height="245" rx="8" fill="var(--bg-elevated)" />
          <rect x="0" y="0" width="420" height="26" rx="8" fill="var(--bg-surface)" />
          <circle cx="14" cy="13" r="3" fill="var(--accent-sage)" opacity="0.85" />
          <circle cx="25" cy="13" r="3" fill="var(--accent-rose)" opacity="0.7" />
          <circle cx="36" cy="13" r="3" fill="var(--border-strong)" />
          <text x="52" y="16.5" fontSize="8.2" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
            afifahzulkafli.shinyapps.io/priceshield-my · R Shiny
          </text>
          <rect x="346" y="6" width="62" height="14" rx="7" fill="var(--bg-sage-wash)" />
          <text x="377" y="15.5" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--accent-sage)">
            Live App
          </text>

          {/* Verified MDIT 2026 KPI Strip */}
          <g transform="translate(14, 36)">
            <rect width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="8" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">KPDN RECORDS</text>
            <text x="8" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ink-primary)">172,214 · 145</text>

            <rect x="134" width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="142" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">MEDIAN GROSS ADV.</text>
            <text x="142" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent-sage)">RM 2.91 / bskt</text>

            <rect x="268" width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="276" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">LEAKAGE AUDIT</text>
            <text x="276" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent-rose)">RM 0.00 diff</text>
          </g>

          {/* Left: Verified 4-Origin Forecast MAE (105 Matched Days) */}
          <g transform="translate(14, 82)">
            <rect width="206" height="148" rx="6" fill="var(--bg-paper)" stroke="var(--border-subtle)" />
            <text x="10" y="16" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              4-Origin Backtest MAE (RM)
            </text>
            <line x1="22" y1="42" x2="194" y2="42" stroke="var(--border-subtle)" strokeDasharray="2 3" />
            <line x1="22" y1="80" x2="194" y2="80" stroke="var(--border-subtle)" strokeDasharray="2 3" />
            <line x1="22" y1="118" x2="194" y2="118" stroke="var(--border-subtle)" />

            {/* Chicken (0.153, 0.155, 0.267), Onion (0.115, 0.126, 0.170), Eggs (0.586, 0.568, 0.666), Sawi (0.865, 0.841, 0.868) */}
            {[
              { label: 'Chkn', x: 30, n: 15, s: 15, xg: 26 },
              { label: 'Onin', x: 72, n: 11, s: 12, xg: 17 },
              { label: 'Eggs', x: 114, n: 56, s: 54, xg: 64 },
              { label: 'Sawi', x: 156, n: 82, s: 80, xg: 83 },
            ].map((g) => (
              <g key={g.label}>
                <rect x={g.x} y={118 - g.n} width="8" height={g.n} rx="1.5" fill="var(--ink-muted)" opacity="0.72" />
                <rect x={g.x + 10} y={118 - g.s} width="8" height={g.s} rx="1.5" fill="var(--accent-sage)" />
                <rect x={g.x + 20} y={118 - g.xg} width="8" height={g.xg} rx="1.5" fill="var(--accent-rose)" opacity="0.72" />
                <text x={g.x + 14} y="131" textAnchor="middle" fontSize="6.8" fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                  {g.label}
                </text>
              </g>
            ))}
            <text x="10" y="143" fontSize="6.5" fontFamily="var(--font-mono)" fill="var(--ink-muted)">
              Naive · SARIMA · XGBoost (n = 105 days)
            </text>
          </g>

          {/* Right: Travel-Cost Sensitivity Decay Curve (5,244 District-Date Groups) */}
          <g transform="translate(230, 82)">
            <rect width="176" height="148" rx="6" fill="var(--bg-paper)" stroke="var(--border-subtle)" />
            <text x="10" y="16" fontSize="7.8" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              Net Advantage vs Travel Cost
            </text>
            <line x1="24" y1="36" x2="164" y2="36" stroke="var(--border-subtle)" strokeDasharray="2 3" />
            <line x1="24" y1="77" x2="164" y2="77" stroke="var(--border-subtle)" strokeDasharray="2 3" />
            <line x1="24" y1="118" x2="164" y2="118" stroke="var(--border-subtle)" />

            {/* Exact curve: RM0=99.9%, RM1=88.2%, RM2=69.9%, RM3=47.9%, RM5=12.3%, RM8=0.9% */}
            <path
              d="M28,36 L45,46 L62,61 L79,79 L113,108 L160,117 L160,118 L28,118 Z"
              fill="var(--accent-sage)"
              opacity="0.14"
            />
            <polyline
              fill="none"
              stroke="var(--accent-sage)"
              strokeWidth="2.1"
              points="28,36 45,46 62,61 79,79 113,108 160,117"
            />
            {[
              [28, 36],
              [62, 61],
              [79, 79],
              [113, 108],
              [160, 117],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="2.8"
                fill={idx === 1 ? 'var(--accent-rose)' : 'var(--accent-sage)'}
              />
            ))}
            <text x="66" y="55" fontSize="6.8" fontFamily="var(--font-mono)" fill="var(--accent-rose)">
              RM2: 69.9%
            </text>
            <text x="115" y="102" fontSize="6.6" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              RM5: 12.3%
            </text>
            <text x="28" y="132" textAnchor="middle" fontSize="6.6" fontFamily="var(--font-mono)" fill="var(--ink-muted)">RM0</text>
            <text x="79" y="132" textAnchor="middle" fontSize="6.6" fontFamily="var(--font-mono)" fill="var(--ink-muted)">RM3</text>
            <text x="160" y="132" textAnchor="middle" fontSize="6.6" fontFamily="var(--font-mono)" fill="var(--ink-muted)">RM8</text>
            <text x="10" y="143" fontSize="6.4" fontFamily="var(--font-mono)" fill="var(--ink-muted)">
              26,920 baskets · 5,244 groups
            </text>
          </g>
        </svg>
      )}

      {kind === 'volatility' && (
        <svg viewBox="0 0 420 245" className="proof-svg">
          {/* Window chrome */}
          <rect x="0" y="0" width="420" height="245" rx="8" fill="var(--bg-elevated)" />
          <rect x="0" y="0" width="420" height="26" rx="8" fill="var(--bg-surface)" />
          <circle cx="14" cy="13" r="3" fill="var(--accent-rose)" opacity="0.7" />
          <circle cx="25" cy="13" r="3" fill="var(--border-strong)" />
          <circle cx="36" cy="13" r="3" fill="var(--accent-sage)" opacity="0.7" />
          <text x="52" y="16.5" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
            usd_myr_markov_switching.ipynb · Python · statsmodels
          </text>
          <rect x="330" y="6" width="78" height="14" rx="7" fill="var(--bg-sage-wash)" />
          <text x="369" y="15.5" textAnchor="middle" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--accent-sage)">
            Final Year
          </text>

          {/* Top KPI tiles */}
          <g transform="translate(14, 36)">
            <rect width="124" height="38" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="8" y="14" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">REGIME STATES</text>
            <text x="8" y="29" fontSize="12" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ink-primary)">2-State MS-AR</text>

            <rect x="134" width="124" height="38" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="142" y="14" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">MONTE CARLO</text>
            <text x="142" y="29" fontSize="12" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent-sage)">10,000 Paths</text>

            <rect x="268" width="124" height="38" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="276" y="14" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">STRESS PERSISTENCE</text>
            <text x="276" y="29" fontSize="12" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent-rose)">P22 = 0.89</text>
          </g>

          {/* Main Analytical Plot Panel */}
          <g transform="translate(14, 84)">
            <rect width="392" height="146" rx="6" fill="var(--bg-paper)" stroke="var(--border-subtle)" />
            <text x="10" y="16" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              USD/MYR Log Returns &amp; Smoothed High-Volatility Regime P(S_t = 2)
            </text>

            {/* Shaded Stress Regime Bands */}
            <rect x="104" y="24" width="44" height="106" fill="var(--accent-rose)" opacity="0.14" />
            <rect x="218" y="24" width="76" height="106" fill="var(--accent-rose)" opacity="0.14" />

            {/* Gridlines */}
            <line x1="28" y1="54" x2="380" y2="54" stroke="var(--border-subtle)" strokeDasharray="3 3" />
            <line x1="28" y1="90" x2="380" y2="90" stroke="var(--border-subtle)" strokeDasharray="3 3" />
            <line x1="28" y1="126" x2="380" y2="126" stroke="var(--border-subtle)" />

            {/* Volatility Return Spikes (top half) */}
            <polyline
              fill="none"
              stroke="var(--ink-secondary)"
              strokeWidth="1.2"
              points="28,54 44,52 58,56 72,53 88,55 104,46 112,68 120,38 130,66 138,44 148,55 166,53 184,56 202,52 218,39 228,72 240,34 252,70 266,40 280,64 296,52 320,55 348,53 380,54"
            />

            {/* Smoothed Regime Probability Curve (bottom half) */}
            <path
              d="M28,122 L88,120 L108,82 L126,76 L146,118 L206,120 L226,74 L256,70 L288,88 L314,116 L380,120"
              fill="none"
              stroke="var(--accent-rose)"
              strokeWidth="2"
            />
            <path
              d="M28,122 L88,120 L108,82 L126,76 L146,118 L206,120 L226,74 L256,70 L288,88 L314,116 L380,120 L380,126 L28,126 Z"
              fill="var(--accent-rose)"
              opacity="0.18"
            />

            {/* Axis tags */}
            <text x="24" y="57" textAnchor="end" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">r_t</text>
            <text x="24" y="124" textAnchor="end" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">0.0</text>
            <text x="24" y="76" textAnchor="end" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">1.0</text>
            <text x="34" y="139" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">2018</text>
            <text x="122" y="139" fontSize="7" fontFamily="var(--font-mono)" fill="var(--accent-rose)">2020 Shock</text>
            <text x="244" y="139" fontSize="7" fontFamily="var(--font-mono)" fill="var(--accent-rose)">2022–23 Regime 2</text>
            <text x="356" y="139" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">2025</text>
          </g>
        </svg>
      )}

      {kind === 'cpi' && (
        <svg viewBox="0 0 420 245" className="proof-svg">
          <rect x="0" y="0" width="420" height="245" rx="8" fill="var(--bg-elevated)" />
          <rect x="0" y="0" width="420" height="26" rx="8" fill="var(--bg-surface)" />
          <circle cx="14" cy="13" r="3" fill="var(--accent-sage)" opacity="0.8" />
          <circle cx="25" cy="13" r="3" fill="var(--accent-rose)" opacity="0.7" />
          <circle cx="36" cy="13" r="3" fill="var(--border-strong)" />
          <text x="52" y="16.5" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
            malaysia_cpi_forecast_benchmark · Time Series (n = 309)
          </text>

          {/* KPI Strip */}
          <g transform="translate(14, 36)">
            <rect width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="8" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">MONTHLY SPAN</text>
            <text x="8" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ink-primary)">2000–2025 (309)</text>

            <rect x="134" width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="142" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">CANDIDATES</text>
            <text x="142" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent-sage)">5 Model Families</text>

            <rect x="268" width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="276" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">TOP PERFORMER</text>
            <text x="276" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent-rose)">SARIMA · 0.31%</text>
          </g>

          {/* Left: CPI Trajectory + Confidence Fan */}
          <g transform="translate(14, 82)">
            <rect width="236" height="148" rx="6" fill="var(--bg-paper)" stroke="var(--border-subtle)" />
            <text x="10" y="16" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              CPI Index Trajectory &amp; Forecast Fan
            </text>
            <line x1="22" y1="45" x2="224" y2="45" stroke="var(--border-subtle)" strokeDasharray="2 3" />
            <line x1="22" y1="85" x2="224" y2="85" stroke="var(--border-subtle)" strokeDasharray="2 3" />
            <line x1="22" y1="125" x2="224" y2="125" stroke="var(--border-subtle)" />

            {/* Confidence fan */}
            <polygon points="172,56 222,36 222,60 172,56" fill="var(--accent-rose)" opacity="0.22" />
            {/* Observed CPI line */}
            <polyline
              fill="none"
              stroke="var(--accent-sage)"
              strokeWidth="2.1"
              points="24,118 52,110 80,96 108,86 136,74 160,68 172,56"
            />
            {/* SARIMA Forecast extension */}
            <polyline
              fill="none"
              stroke="var(--accent-rose)"
              strokeWidth="2"
              strokeDasharray="4 3"
              points="172,56 198,50 222,45"
            />
            <text x="24" y="139" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">2000</text>
            <text x="114" y="139" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">2012</text>
            <text x="206" y="139" fontSize="7" fontFamily="var(--font-mono)" fill="var(--accent-rose)">2025</text>
          </g>

          {/* Right: Model RMSE Benchmark Bars */}
          <g transform="translate(260, 82)">
            <rect width="146" height="148" rx="6" fill="var(--bg-paper)" stroke="var(--border-subtle)" />
            <text x="10" y="16" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              Error Benchmark (RMSE)
            </text>
            {[
              { name: 'SARIMA', w: 32, val: '0.42', active: true },
              { name: 'ARIMA', w: 50, val: '0.68', active: false },
              { name: 'ETS', w: 56, val: '0.74', active: false },
              { name: 'NNAR', w: 66, val: '0.89', active: false },
              { name: 'OLS Reg', w: 92, val: '1.92', active: false },
            ].map((m, i) => (
              <g key={m.name} transform={`translate(10, ${30 + i * 22})`}>
                <text x="0" y="10" fontSize="7.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                  {m.name}
                </text>
                <rect
                  x="40"
                  y="3"
                  width={m.w * 0.72}
                  height="9"
                  rx="2.5"
                  fill={m.active ? 'var(--accent-sage)' : 'var(--accent-rose)'}
                  opacity={m.active ? 0.95 : 0.45}
                />
                <text
                  x={44 + m.w * 0.72}
                  y="10.5"
                  fontSize="7"
                  fontFamily="var(--font-mono)"
                  fill="var(--ink-muted)"
                >
                  {m.val}
                </text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {kind === 'churn' && (
        <svg viewBox="0 0 420 245" className="proof-svg">
          <rect x="0" y="0" width="420" height="245" rx="8" fill="var(--bg-elevated)" />
          <rect x="0" y="0" width="420" height="26" rx="8" fill="var(--bg-surface)" />
          <circle cx="14" cy="13" r="3" fill="#2E63A6" opacity="0.8" />
          <circle cx="25" cy="13" r="3" fill="var(--accent-sage)" opacity="0.7" />
          <circle cx="36" cy="13" r="3" fill="var(--border-strong)" />
          <text x="52" y="16.5" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
            telecom_churn_logit.R · glm(family = binomial)
          </text>

          {/* KPI Strip */}
          <g transform="translate(14, 36)">
            <rect width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="8" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">SCREENING</text>
            <text x="8" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ink-primary)">Chi-Sq · p&lt;0.001</text>

            <rect x="134" width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="142" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">TOP RISK DRIVER</text>
            <text x="142" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent-rose)">OR = 2.85x</text>

            <rect x="268" width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="276" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">RETENTION LEVER</text>
            <text x="276" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent-sage)">2-Yr · OR 0.38</text>
          </g>

          {/* Left: Odds Ratio Forest Plot */}
          <g transform="translate(14, 82)">
            <rect width="234" height="148" rx="6" fill="var(--bg-paper)" stroke="var(--border-subtle)" />
            <text x="10" y="16" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              Adjusted Odds Ratios (95% CI)
            </text>
            {/* Null OR = 1.0 vertical dashed line */}
            <line x1="120" y1="26" x2="120" y2="132" stroke="var(--ink-muted)" strokeDasharray="3 3" />
            {[
              { label: 'Month-to-M', x1: 162, x2: 206, dot: 184, risk: true },
              { label: 'Tenure <12m', x1: 146, x2: 186, dot: 166, risk: true },
              { label: 'High Tariff', x1: 126, x2: 156, dot: 141, risk: true },
              { label: 'Tech Supp.', x1: 92, x2: 112, dot: 102, risk: false },
              { label: '2-Yr Plan', x1: 76, x2: 96, dot: 86, risk: false },
            ].map((row, idx) => (
              <g key={row.label} transform={`translate(0, ${38 + idx * 20})`}>
                <text x="68" y="4" textAnchor="end" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
                  {row.label}
                </text>
                <line
                  x1={row.x1}
                  x2={row.x2}
                  y1="0"
                  y2="0"
                  stroke={row.risk ? 'var(--accent-rose)' : 'var(--accent-sage)'}
                  strokeWidth="1.9"
                />
                <circle
                  cx={row.dot}
                  cy="0"
                  r="3.2"
                  fill={row.risk ? 'var(--accent-rose)' : 'var(--accent-sage)'}
                />
              </g>
            ))}
            <text x="120" y="142" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">
              OR = 1.0
            </text>
          </g>

          {/* Right: Classification Confusion Matrix + ROC */}
          <g transform="translate(258, 82)">
            <rect width="148" height="148" rx="6" fill="var(--bg-paper)" stroke="var(--border-subtle)" />
            <text x="10" y="16" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              Confusion Matrix · ROC
            </text>
            {/* 2x2 matrix tiles */}
            <rect x="14" y="26" width="56" height="32" rx="4" fill="var(--accent-sage)" opacity="0.28" />
            <text x="42" y="40" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">TN</text>
            <text x="42" y="52" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ink-primary)">81%</text>

            <rect x="76" y="26" width="56" height="32" rx="4" fill="var(--accent-rose)" opacity="0.12" />
            <text x="104" y="40" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">FP</text>
            <text x="104" y="52" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">19%</text>

            <rect x="14" y="63" width="56" height="32" rx="4" fill="var(--accent-rose)" opacity="0.14" />
            <text x="42" y="77" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">FN</text>
            <text x="42" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">22%</text>

            <rect x="76" y="63" width="56" height="32" rx="4" fill="var(--accent-rose)" opacity="0.3" />
            <text x="104" y="77" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">TP</text>
            <text x="104" y="89" textAnchor="middle" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ink-primary)">78%</text>

            {/* Mini ROC Curve */}
            <line x1="16" y1="136" x2="132" y2="104" stroke="var(--border-strong)" strokeDasharray="2 2" />
            <path d="M16,136 Q34,104 132,104" fill="none" stroke="var(--accent-sage)" strokeWidth="2" />
            <text x="72" y="135" fontSize="7" fontFamily="var(--font-mono)" fill="var(--accent-sage)">
              ROC · Logit Fit
            </text>
          </g>
        </svg>
      )}

      {kind === 'anova' && (
        <svg viewBox="0 0 420 245" className="proof-svg">
          <rect x="0" y="0" width="420" height="245" rx="8" fill="var(--bg-elevated)" />
          <rect x="0" y="0" width="420" height="26" rx="8" fill="var(--bg-surface)" />
          <circle cx="14" cy="13" r="3" fill="#2868A6" opacity="0.8" />
          <circle cx="25" cy="13" r="3" fill="var(--accent-rose)" opacity="0.7" />
          <circle cx="36" cy="13" r="3" fill="var(--accent-sage)" opacity="0.7" />
          <text x="52" y="16.5" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
            student_wellbeing_anova.sas · PROC GLM · PROC CORR
          </text>

          {/* KPI Strip */}
          <g transform="translate(14, 36)">
            <rect width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="8" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">FACTORIAL TEST</text>
            <text x="8" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--ink-primary)">Two-Way ANOVA</text>

            <rect x="134" width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="142" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">FACTORS</text>
            <text x="142" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent-sage)">Stress × Hours</text>

            <rect x="268" width="124" height="36" rx="5" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x="276" y="13" fontSize="7.2" fontFamily="var(--font-mono)" fill="var(--ink-muted)">RESPONSE</text>
            <text x="276" y="28" fontSize="11.5" fontFamily="var(--font-mono)" fontWeight="600" fill="var(--accent-rose)">Student CGPA</text>
          </g>

          {/* Left: Two-Way Interaction Plot */}
          <g transform="translate(14, 82)">
            <rect width="222" height="148" rx="6" fill="var(--bg-paper)" stroke="var(--border-subtle)" />
            <text x="10" y="16" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              Mean CGPA Interaction Profile
            </text>
            <line x1="26" y1="42" x2="208" y2="42" stroke="var(--border-subtle)" />
            <line x1="26" y1="80" x2="208" y2="80" stroke="var(--border-subtle)" />
            <line x1="26" y1="118" x2="208" y2="118" stroke="var(--border-subtle)" />

            <polyline fill="none" stroke="var(--accent-sage)" strokeWidth="2.1" points="38,44 118,56 196,80" />
            <polyline fill="none" stroke="var(--ink-secondary)" strokeWidth="1.8" strokeDasharray="4 3" points="38,60 118,70 196,94" />
            <polyline fill="none" stroke="var(--accent-rose)" strokeWidth="1.9" strokeDasharray="2 2" points="38,84 118,98 196,120" />

            {[
              [38, 44], [118, 56], [196, 80],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3.2" fill="var(--accent-sage)" />
            ))}
            {[
              [38, 84], [118, 98], [196, 120],
            ].map(([cx, cy], idx) => (
              <rect key={idx} x={cx - 2.8} y={cy - 2.8} width="5.6" height="5.6" fill="var(--accent-rose)" />
            ))}

            <text x="38" y="138" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">Low</text>
            <text x="118" y="138" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">Mod. Stress</text>
            <text x="196" y="138" textAnchor="middle" fontSize="7" fontFamily="var(--font-mono)" fill="var(--ink-muted)">High</text>
          </g>

          {/* Right: SAS Correlation Heatmap Matrix */}
          <g transform="translate(246, 82)">
            <rect width="160" height="148" rx="6" fill="var(--bg-paper)" stroke="var(--border-subtle)" />
            <text x="10" y="16" fontSize="8" fontFamily="var(--font-mono)" fill="var(--ink-secondary)">
              Pearson Correlation Matrix
            </text>
            {['CGPA', 'Hrs', 'Str', 'Dep'].map((lbl, i) => (
              <text key={lbl} x={42 + i * 28} y="30" textAnchor="middle" fontSize="6.8" fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                {lbl}
              </text>
            ))}
            {[
              { row: 'CGPA', vals: [1.0, 0.58, -0.44, -0.49] },
              { row: 'Hrs', vals: [0.58, 1.0, -0.21, -0.26] },
              { row: 'Str', vals: [-0.44, -0.21, 1.0, 0.64] },
              { row: 'Dep', vals: [-0.49, -0.26, 0.64, 1.0] },
            ].map((r, rIdx) => (
              <g key={r.row} transform={`translate(0, ${35 + rIdx * 24})`}>
                <text x="26" y="14" textAnchor="end" fontSize="6.8" fontFamily="var(--font-mono)" fill="var(--ink-muted)">
                  {r.row}
                </text>
                {r.vals.map((v, cIdx) => {
                  const pos = v >= 0;
                  const op = Math.abs(v) * 0.52;
                  return (
                    <g key={cIdx} transform={`translate(${30 + cIdx * 28}, 0)`}>
                      <rect
                        width="24"
                        height="20"
                        rx="3"
                        fill={pos ? 'var(--accent-sage)' : 'var(--accent-rose)'}
                        opacity={op}
                      />
                      <text
                        x="12"
                        y="12.5"
                        textAnchor="middle"
                        fontSize="6.5"
                        fontFamily="var(--font-mono)"
                        fill="var(--ink-primary)"
                      >
                        {v === 1 ? '1.0' : v.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
              </g>
            ))}
          </g>
        </svg>
      )}
    </div>
  );
};
