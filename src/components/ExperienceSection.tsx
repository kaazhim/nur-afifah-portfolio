import React, { useState } from 'react';
import { EXPERIENCES, INVOLVEMENTS } from '../data/portfolioData';
import { MonogramBadge } from './SkillLogos';

type PartitionTab = 'work' | 'involvement';
type InvolvementFilter = 'all' | 'workshops' | 'leadership';

function getInvolvementType(badgeCode: string): 'workshops' | 'leadership' {
  return badgeCode === 'BI' || badgeCode === 'CG' ? 'workshops' : 'leadership';
}

function getExperienceMetric(badgeCode: string): { value: string; label: string } {
  if (badgeCode === 'WT') {
    return {
      value: '100%',
      label: 'End-of-shift payment reconciliation across ~100 daily POS transactions',
    };
  }
  return {
    value: 'Daily KPI',
    label: 'Consistent sales target achievement with structured end-of-day campaign logs',
  };
}

/**
 * Interactive, partitioned Editorial Dossier for Experience & Involvement:
 * - Cleanly separates Work Experience from Leadership, Challenges & Workshops so there is zero data overload.
 * - Left selectable archival ledger + Right partitioned detail frame with 2x2 architectural cells.
 * - Clean flat 1px hairline styling (anti-AI-slop, zero heavy shadows).
 */
export const ExperienceSection: React.FC = () => {
  const [partition, setPartition] = useState<PartitionTab>('work');
  const [selectedWorkIdx, setSelectedWorkIdx] = useState(0);
  const [invFilter, setInvFilter] = useState<InvolvementFilter>('all');
  const [selectedInvTitle, setSelectedInvTitle] = useState<string>(INVOLVEMENTS[0].title);

  const activeWork = EXPERIENCES[selectedWorkIdx] ?? EXPERIENCES[0];
  const workMetric = getExperienceMetric(activeWork.badgeCode);

  const filteredInvolvements = INVOLVEMENTS.filter((item) => {
    if (invFilter === 'all') return true;
    return getInvolvementType(item.badgeCode) === invFilter;
  });

  const activeInv =
    filteredInvolvements.find((item) => item.title === selectedInvTitle) ??
    filteredInvolvements[0] ??
    INVOLVEMENTS[0];

  const handleFilterChange = (nextFilter: InvolvementFilter) => {
    setInvFilter(nextFilter);
    const nextList = INVOLVEMENTS.filter((item) =>
      nextFilter === 'all' ? true : getInvolvementType(item.badgeCode) === nextFilter
    );
    if (nextList.length > 0 && !nextList.some((i) => i.title === selectedInvTitle)) {
      setSelectedInvTitle(nextList[0].title);
    }
  };

  return (
    <section id="experience" className="section parallax-section scroll-reveal-section">
      <span className="parallax-watermark" data-parallax="" data-parallax-speed="42" aria-hidden="true">
        05
      </span>

      <div className="section-header">
        <h2 className="section-title">Experience &amp; involvement</h2>
        <p className="section-lead">
          Hands-on commercial reconciliation and campaign reporting alongside university statistics competitions and leadership.
        </p>
      </div>

      {/* Main Partition Switcher Bar */}
      <div className="exp-dossier-shell">
        <div className="exp-partition-bar" role="tablist" aria-label="Experience and involvement partitions">
          <button
            type="button"
            role="tab"
            aria-selected={partition === 'work'}
            className="exp-partition-tab"
            onClick={() => setPartition('work')}
          >
            <span className="exp-partition-num">01</span>
            <span>Work experience</span>
            <span className="exp-partition-count">{EXPERIENCES.length}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={partition === 'involvement'}
            className="exp-partition-tab"
            onClick={() => setPartition('involvement')}
          >
            <span className="exp-partition-num">02</span>
            <span>Leadership, challenges &amp; workshops</span>
            <span className="exp-partition-count">{INVOLVEMENTS.length}</span>
          </button>
        </div>

        {/* PARTITION 1: WORK EXPERIENCE */}
        {partition === 'work' ? (
          <div className="exp-dossier-body" role="tabpanel" aria-label="Work experience">
            {/* Left Index Rail */}
            <div className="exp-index-rail" role="tablist" aria-label="Select work experience role">
              {EXPERIENCES.map((exp, idx) => (
                <button
                  key={exp.role}
                  type="button"
                  role="tab"
                  aria-selected={idx === selectedWorkIdx}
                  className="exp-rail-item"
                  onClick={() => setSelectedWorkIdx(idx)}
                >
                  <MonogramBadge code={exp.badgeCode} tone="rose" />
                  <span className="exp-rail-text">
                    <span className="exp-rail-period">{exp.period}</span>
                    <span className="exp-rail-title">{exp.role}</span>
                    <span className="exp-rail-org">{exp.organization.split(' (')[0]}</span>
                  </span>
                </button>
              ))}
            </div>

            {/* Right Partitioned Detail Frame */}
            <article className="exp-detail-frame">
              <header className="exp-detail-head">
                <div>
                  <span className="exp-detail-period">{activeWork.period}</span>
                  <h3 className="exp-detail-title">{activeWork.role}</h3>
                  <p className="exp-detail-org">{activeWork.organization}</p>
                </div>

                <div className="exp-detail-kpi">
                  <span className="exp-kpi-value">{workMetric.value}</span>
                  <span className="exp-kpi-label">{workMetric.label}</span>
                </div>
              </header>

              {/* Clean 2x2 Architectural Hairline Partition Box */}
              <div className="exp-quad-grid">
                {activeWork.highlights.map((h, i) => {
                  const isResult = h.label === 'Result';
                  return (
                    <div
                      key={h.label}
                      className={`exp-quad-cell ${isResult ? 'exp-quad-cell-result' : ''}`}
                    >
                      <div className="exp-quad-head">
                        <span className="exp-quad-num">0{i + 1}</span>
                        <span className={`exp-quad-label ${isResult ? 'exp-quad-label-result' : ''}`}>
                          {h.label}
                        </span>
                      </div>
                      <p className="exp-quad-text">{h.detail}</p>
                    </div>
                  );
                })}
              </div>
            </article>
          </div>
        ) : (
          /* PARTITION 2: LEADERSHIP, CHALLENGES & WORKSHOPS */
          <div className="exp-dossier-body" role="tabpanel" aria-label="Leadership, challenges and workshops">
            {/* Left Index Rail with Mini Category Filter */}
            <div className="exp-index-col">
              <div className="exp-subfilter-row" role="group" aria-label="Filter involvement type">
                {(
                  [
                    { id: 'all', label: `All (${INVOLVEMENTS.length})` },
                    {
                      id: 'workshops',
                      label: `Workshops (${INVOLVEMENTS.filter((i) => getInvolvementType(i.badgeCode) === 'workshops').length})`,
                    },
                    {
                      id: 'leadership',
                      label: `Leadership & Data (${INVOLVEMENTS.filter((i) => getInvolvementType(i.badgeCode) === 'leadership').length})`,
                    },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className="exp-subfilter-pill"
                    aria-pressed={invFilter === f.id}
                    onClick={() => handleFilterChange(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="exp-index-rail" role="tablist" aria-label="Select leadership or workshop item">
                {filteredInvolvements.map((inv) => (
                  <button
                    key={inv.title}
                    type="button"
                    role="tab"
                    aria-selected={inv.title === activeInv.title}
                    className="exp-rail-item"
                    onClick={() => setSelectedInvTitle(inv.title)}
                  >
                    <MonogramBadge code={inv.badgeCode} tone="stone" />
                    <span className="exp-rail-text">
                      <span className="exp-rail-period">{inv.period}</span>
                      <span className="exp-rail-title" lang={inv.lang}>
                        {inv.title.replace(/^Participant — |^Protocol Committee — |^President — /, '')}
                      </span>
                      <span className="exp-rail-org">{inv.organization}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Featured Involvement Dossier Box */}
            <article className="exp-detail-frame exp-detail-frame-inv">
              <header className="exp-detail-head exp-detail-head-stack">
                <div className="exp-inv-meta-bar">
                  <span className="exp-detail-period">{activeInv.period}</span>
                  <span className="exp-inv-type-tag">
                    {getInvolvementType(activeInv.badgeCode) === 'workshops'
                      ? 'Technical Workshop'
                      : 'Competition & Leadership'}
                  </span>
                </div>

                <h3 className="exp-detail-title" lang={activeInv.lang}>
                  {activeInv.title}
                </h3>
                <p className="exp-detail-org">{activeInv.organization}</p>

                {activeInv.roleNote && (
                  <div className="exp-progression-box">
                    <span className="exp-progression-label">Role progression</span>
                    <span className="exp-progression-val">{activeInv.roleNote}</span>
                  </div>
                )}
              </header>

              <div className="exp-inv-body-partition">
                <span className="exp-quad-label">Contribution &amp; focus</span>
                <p className="exp-inv-prose">{activeInv.description}</p>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
};
