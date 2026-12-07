import React, { useState } from 'react';
import { SKILLS, type SkillCategory } from '../data/portfolioData';
import { SkillLogo } from './SkillLogos';

const CATEGORIES: ('All' | SkillCategory)[] = [
  'All',
  'Programming & Query',
  'BI & Visualization',
  'Statistical Methods',
];

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="section">
      <div className="section-header">
        <h2 className="section-title">Technical toolkit</h2>
        <p className="section-lead">
          Statistical languages, querying tools, business intelligence suites, and quantitative methods applied across coursework and research.
        </p>
      </div>

      <div className="filter-bar" role="group" aria-label="Filter skills by category">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className="filter-pill"
            aria-pressed={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <ul className="skills-grid" role="list">
        {visibleSkills.map((skill) => (
          <li key={skill.name} className="skill-cell k-icon-trigger">
            <div className="skill-head">
              <div className="skill-title-group">
                <span className="skill-logo-tile">
                  <SkillLogo logo={skill.logo} />
                </span>
                <div>
                  <h3 className="skill-name">{skill.name}</h3>
                  <span className="skill-cat">{skill.category}</span>
                </div>
              </div>
            </div>
            <p className="skill-note">{skill.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};
