import React, { useRef, useState } from 'react';
import { APPROACH_STEPS } from '../data/portfolioData';

/**
 * Restrained 4-step analytical workflow inspired by AffectUI's structured trace cards,
 * styled cleanly in warm ivory paper and botanical sage borders with full ARIA tab keyboard support.
 */
export const ApproachSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeStep = APPROACH_STEPS[activeIndex];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIdx = (idx + 1) % APPROACH_STEPS.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + APPROACH_STEPS.length) % APPROACH_STEPS.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = APPROACH_STEPS.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section id="approach" className="section">
      <div className="section-header">
        <h2 className="section-title">How I approach data</h2>
        <p className="section-lead">
          A repeatable four-stage sequence I use across academic models and retail reporting—so every chart rests on reconciled numbers.
        </p>
      </div>

      <div className="approach-shell">
        <div
          className="approach-steps"
          role="tablist"
          aria-label="Data analysis stages"
          aria-orientation="vertical"
        >
          {APPROACH_STEPS.map((step, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={step.number}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`approach-tab-${step.number}`}
                aria-selected={isSelected}
                aria-controls={`approach-panel-${step.number}`}
                tabIndex={isSelected ? 0 : -1}
                className="approach-step-btn"
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                <span className="step-num">{step.number}</span>
                <span>
                  <span className="step-title">{step.title}</span>
                  <span className="step-sub">{step.subtitle}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`approach-panel-${activeStep.number}`}
          aria-labelledby={`approach-tab-${activeStep.number}`}
          className="approach-detail-card"
        >
          <div className="approach-detail-head">
            <h3 className="approach-detail-title">{activeStep.title}</h3>
            <span className="approach-detail-phase">Stage {activeStep.number} of 04</span>
          </div>

          <p className="approach-detail-summary">{activeStep.summary}</p>

          <ul className="approach-list">
            {activeStep.practices.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="project-tools">
            {activeStep.toolsUsed.map((tool) => (
              <span key={tool} className="tool-chip">
                {tool}
              </span>
            ))}
          </div>

          <div className="approach-deliverable">
            <span>Output</span>
            <strong>{activeStep.deliverable}</strong>
          </div>
        </div>
      </div>
    </section>
  );
};
