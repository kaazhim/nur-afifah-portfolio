import React, { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ArrowRightIcon, ExternalIcon } from './Icons';
import { LiveProjectWorkbench } from './LiveProjectWorkbench';

interface LiveProjectStudioProps {
  onSelectProject: (project: ProjectItem) => void;
}

const SHORT_TAB_NAMES: Record<string, string> = {
  'priceshield-my': 'PriceShield MY',
  'usd-myr-volatility': 'USD/MYR Regimes',
  'malaysia-cpi-forecasting': 'Malaysia CPI',
  'customer-churn-logistic': 'Telecom Churn',
  'mental-health-sas-anova': 'Student ANOVA',
};

/**
 * On-page Interactive Live Analytics Studio allowing recruiters to watch & interact
 * directly with all 5 statistical projects (including the embedded live R Shiny app
 * and enhanced Selangor shopping-basket & travel-cost dashboard for PriceShield MY).
 */
export const LiveProjectStudio: React.FC<LiveProjectStudioProps> = ({ onSelectProject }) => {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const activeProject = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  return (
    <section
      id="live-studio"
      className="section parallax-section scroll-reveal-section live-studio-section"
      aria-labelledby="live-studio-heading"
    >
      <div className="section-header">
        <div>
          <span className="studio-eyebrow">Interactive Analytics Studio · Watch Live</span>
          <h2 id="live-studio-heading" className="section-title">
            Try every project live right here.
          </h2>
        </div>
        <p className="section-lead">
          Interact with PriceShield MY (enhanced Selangor basket &amp; district lab plus the embedded live R Shiny app) and run live simulations across all four university statistical models.
        </p>
      </div>

      <div className="studio-frame">
        {/* 5-Study Switcher Bar */}
        <div className="studio-tabbar" role="tablist" aria-label="Select live project dashboard">
          {PROJECTS.map((proj, idx) => {
            const isLiveExternal = Boolean(proj.liveRepoOrReportUrl);
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={proj.id === activeProject.id}
                className="studio-tab"
                onClick={() => setActiveId(proj.id)}
              >
                <span className="studio-tab-num">0{idx + 1}</span>
                <span className="studio-tab-name">{SHORT_TAB_NAMES[proj.id] ?? proj.shortTitle}</span>
                {isLiveExternal && <span className="studio-tab-badge">LIVE</span>}
              </button>
            );
          })}
        </div>

        {/* Active Study Summary Ribbon */}
        <div className="studio-context-ribbon">
          <div className="studio-context-info">
            <span className="studio-context-meta">{activeProject.context}</span>
            <h3 className="studio-context-title">{activeProject.shortTitle}</h3>
          </div>

          <div className="studio-context-actions">
            <button
              type="button"
              className="btn btn-secondary k-icon-trigger"
              onClick={() => onSelectProject(activeProject)}
            >
              <span>Full case study</span>
              <ArrowRightIcon />
            </button>
            {activeProject.liveRepoOrReportUrl && (
              <a
                href={activeProject.liveRepoOrReportUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary k-icon-trigger"
              >
                <span>Open live R Shiny app</span>
                <ExternalIcon />
              </a>
            )}
          </div>
        </div>

        {/* Active Interactive Dashboard Body */}
        <LiveProjectWorkbench project={activeProject} />
      </div>
    </section>
  );
};
