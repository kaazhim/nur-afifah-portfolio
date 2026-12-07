import React, { useMemo, useState } from 'react';
import { CheckIcon, CopyIcon } from './Icons';

interface MatchEvidence {
  tool: string;
  proof: string;
  context: string;
}

const MATCH_LIBRARY: MatchEvidence[] = [
  {
    tool: 'R Programming & Shiny',
    proof: 'Deployed live 6-module R Shiny grocery forecasting app (PriceShield MY) + R logistic regression churn modelling',
    context: 'MDIT Datathon 2026 · UPM',
  },
  {
    tool: 'Python (Jupyter)',
    proof: 'Zero-leakage pandas/statsmodels/XGBoost backtest on 172,214 KPDN records + USD/MYR Markov-Switching FYP',
    context: 'MDIT 2026 & Final Year Project',
  },
  {
    tool: 'Time-Series Forecasting',
    proof: "4-origin rolling Naive/SARIMA/XGBoost benchmark (PriceShield MY) & 309-month Malaysia CPI forecast comparison",
    context: 'MDIT 2026 & Time Series Analysis',
  },
  {
    tool: 'SAS',
    proof: 'Mental Health & Academic Performance study using Two-Way ANOVA, correlation matrices & regression modelling',
    context: 'Statistical Packages · UPM',
  },
  {
    tool: 'Power BI',
    proof: 'Hands-on dashboard design, visual storytelling, and calculated measures from Seminar Visualisasi Data (UPM)',
    context: 'BI Workshop · June 2026',
  },
  {
    tool: 'SQL',
    proof: 'Structured relational querying, data filtering, and clean analytical table preparation for statistical reporting',
    context: 'Core Data Stack',
  },
  {
    tool: 'Tableau',
    proof: 'Exploratory chart building and executive visual storytelling for business stakeholders',
    context: 'BI & Visualization',
  },
  {
    tool: 'Microsoft Excel',
    proof: '100% accuracy in daily POS financial reconciliation (Watsons) & end-of-day sales/inventory reporting (Skintific)',
    context: 'Commercial Retail Experience',
  },
  {
    tool: 'Regression & Modelling',
    proof: 'Multivariable binary logistic regression, ANOVA, and economic regression modelling across 5 analytical studies',
    context: 'B.Sc. Statistics (Hons.)',
  },
  {
    tool: 'SPSS',
    proof: 'Descriptive summaries, hypothesis testing, and behavioural survey diagnostics',
    context: 'Statistical Methods',
  },
];

interface RoleFitMatcherProps {
  onAnnounce: (msg: string) => void;
}

export const RoleFitMatcher: React.FC<RoleFitMatcherProps> = ({ onAnnounce }) => {
  const [selectedTools, setSelectedTools] = useState<string[]>([
    'Python (Jupyter)',
    'SQL',
    'Power BI',
    'Microsoft Excel',
  ]);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const toggleTool = (tool: string) => {
    setSelectedTools((prev) =>
      prev.includes(tool) ? prev.filter((item) => item !== tool) : [...prev, tool]
    );
  };

  const matchedEvidence = useMemo(
    () => MATCH_LIBRARY.filter((entry) => selectedTools.includes(entry.tool)),
    [selectedTools]
  );

  const handleCopyShortlist = async () => {
    const lines = [
      `Nur Afifah Binti Zulkafli@Zalkafli — Data Analyst Internship Fit Summary`,
      `Education: B.Sc. Statistics (Hons.), UPM (CGPA 3.45) | Foundation CGPA 3.85`,
      `Selected Role Stack (${matchedEvidence.length} matched): ${selectedTools.join(', ')}`,
      '',
      ...matchedEvidence.map((e) => `• ${e.tool}: ${e.proof} (${e.context})`),
      '',
      `Contact: nurafifahzulkafli2503@gmail.com | LinkedIn: https://www.linkedin.com/in/nur-afifah-615436430`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedSummary(true);
      onAnnounce('Copied tailored recruiter role-fit summary to clipboard.');
      window.setTimeout(() => setCopiedSummary(false), 2600);
    } catch {
      onAnnounce('Unable to copy automatically — please select the text manually.');
    }
  };

  return (
    <div className="rolefit-panel">
      <div className="rolefit-head">
        <div>
          <h3 className="rolefit-title">Internship role-fit matcher</h3>
          <p className="rolefit-sub">
            Select the tools your analytics team uses to review matching projects and work experience immediately.
          </p>
        </div>
        <span className="rolefit-score">
          {matchedEvidence.length} / {MATCH_LIBRARY.length} tools selected
        </span>
      </div>

      <div className="rolefit-chips" role="group" aria-label="Select required internship tools">
        {MATCH_LIBRARY.map((entry) => {
          const active = selectedTools.includes(entry.tool);
          return (
            <button
              key={entry.tool}
              type="button"
              className="filter-pill"
              aria-pressed={active}
              onClick={() => toggleTool(entry.tool)}
            >
              {entry.tool}
            </button>
          );
        })}
      </div>

      {matchedEvidence.length === 0 ? (
        <p className="rolefit-empty">
          Select one or more tools above to generate tailored internship evidence for your team.
        </p>
      ) : (
        <>
          <ul className="rolefit-results" role="list">
            {matchedEvidence.map((item) => (
              <li key={item.tool} className="rolefit-row">
                <span className="rolefit-tool-tag">{item.tool}</span>
                <span className="rolefit-proof">{item.proof}</span>
                <span className="rolefit-ctx">{item.context}</span>
              </li>
            ))}
          </ul>

          <div className="rolefit-actions">
            <button
              type="button"
              className="btn btn-secondary k-icon-trigger"
              onClick={handleCopyShortlist}
            >
              {copiedSummary ? <CheckIcon /> : <CopyIcon />}
              <span>{copiedSummary ? 'Copied role-fit summary' : 'Copy role-fit summary'}</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};
