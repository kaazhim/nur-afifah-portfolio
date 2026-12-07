import React, { useState } from 'react';
import { ABOUT_CHAPTERS, EDUCATION, PROFILE } from '../data/portfolioData';
import { MonogramBadge } from './SkillLogos';

/**
 * Oatside-inspired interactive narrative About Me section, refined with anti-AI-slop discipline:
 * - Warm conversational editorial opener
 * - Flat 1px hairline spotlight card + staggered chapter deck (zero floating stickers/clutter)
 * - Clean Academic Milestones ledger
 */
export const AboutStorySection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeChapter = ABOUT_CHAPTERS[activeIdx];

  return (
    <section id="about" className="section parallax-section scroll-reveal-section about-oatside-section">
      <span className="parallax-watermark" data-parallax="" data-parallax-speed="42" aria-hidden="true">
        01
      </span>

      <div className="about-story-opener">
        <span className="about-story-kicker">About Nur Afifah · The Story</span>
        <h2 className="about-story-statement">{PROFILE.aboutLeadStatement}</h2>
      </div>

      <div className="about-oatside-grid">
        {/* Sticky Left Narrative Navigator */}
        <div className="about-sticky-col">
          <div className="about-chapter-tabs" role="tablist" aria-label="About story chapters">
            {ABOUT_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className="about-chapter-pill"
                onClick={() => setActiveIdx(idx)}
              >
                <span className="about-chapter-num">{chap.number}</span>
                <span>{chap.tabLabel}</span>
              </button>
            ))}
          </div>

          <div className="about-spotlight-card about-spotlight-flat" role="tabpanel">
            <span className="about-spotlight-eyebrow">{activeChapter.eyebrow}</span>
            <h3 className="about-spotlight-heading">{activeChapter.headline}</h3>
            <p className="about-spotlight-body">{activeChapter.body}</p>

            <div className="about-spotlight-metric about-spotlight-metric-clean">
              <span className="about-metric-val">{activeChapter.metricValue}</span>
              <span className="about-metric-lbl">{activeChapter.metricLabel}</span>
            </div>
          </div>
        </div>

        {/* Right Modular Story Chapters & Academic Milestones */}
        <div className="about-cards-stack">
          <div className="about-cards-grid">
            {ABOUT_CHAPTERS.map((chap, idx) => (
              <button
                key={chap.id}
                type="button"
                className={`about-mini-card about-mini-card-${idx + 1} ${
                  idx === activeIdx ? 'about-mini-card-active' : ''
                }`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="about-mini-num">{chap.number}</span>
                <span className="about-mini-title">{chap.headline}</span>
                <span className="about-mini-tag">{chap.tabLabel}</span>
              </button>
            ))}
          </div>

          <div className="about-edu-deck">
            <div className="about-edu-deck-head">
              <h3 className="about-edu-title">Academic milestones</h3>
              <span className="about-edu-loc">{PROFILE.location}</span>
            </div>

            <ol className="education-list education-list-clean" role="list">
              {EDUCATION.map((item) => (
                <li key={item.institution} className="education-item">
                  <div className="education-main">
                    <MonogramBadge code={item.badgeCode} tone="sage" />
                    <div>
                      <div className="education-school" lang={item.lang}>
                        {item.institution}
                      </div>
                      <div className="education-program">{item.program}</div>
                    </div>
                  </div>
                  <div className="education-meta">
                    <span>{item.result}</span>
                    <span className="education-period">{item.period}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};
