import React from 'react';
import type { SkillLogoId } from '../data/portfolioData';

/**
 * Clean, recognizable vector brand logos & statistical emblems designed on a unified 24x24 optical grid.
 * Uses subtle brand-true muted hues harmonious with warm ivory light mode and charcoal dark mode.
 * Zero emojis.
 */
export const SkillLogo: React.FC<{ logo: SkillLogoId }> = ({ logo }) => {
  switch (logo) {
    case 'r':
      // Recognizable R Project halo + serif R mark
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <ellipse
              cx="11.2"
              cy="12"
              rx="8.6"
              ry="5.8"
              stroke="#6B83A6"
              strokeWidth="1.9"
              opacity="0.72"
            />
            <path
              className="k-icon-pulse"
              d="M9.6 17.6V7.6h4.2c2.1 0 3.4 1.05 3.4 2.85 0 1.45-.88 2.42-2.25 2.75l2.55 4.4h-2.35l-2.25-4.05h-1.35v4.05H9.6Zm1.95-5.75h2.05c1.05 0 1.65-.52 1.65-1.4s-.6-1.38-1.65-1.38h-2.05v2.78Z"
              fill="#2E63A6"
            />
          </svg>
        </span>
      );

    case 'python':
      // Recognizable Python twin interlocking curves + Jupyter orbit dot
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              className="k-icon-nudge-up"
              d="M11.9 3.6c-3.1 0-2.9 1.35-2.9 1.35v1.6h3.05v.55H7.2S4.8 6.85 4.8 10.1c0 3.25 2.05 3.12 2.05 3.12h1.22v-1.52s-.07-2.05 2.02-2.05h3.48s1.95.03 1.95-1.88V5.5c0-.02.3-1.9-3.62-1.9Zm-1.55 1.1a.68.68 0 1 1 0 1.36.68.68 0 0 1 0-1.36Z"
              fill="#3B72A3"
            />
            <path
              d="M12.1 20.4c3.1 0 2.9-1.35 2.9-1.35v-1.6h-3.05v-.55h4.85s2.4.25 2.4-3c0-3.25-2.05-3.12-2.05-3.12h-1.22v1.52s.07 2.05-2.02 2.05h-3.48s-1.95-.03-1.95 1.88v2.27c0 .02-.3 1.9 3.62 1.9Zm1.55-1.1a.68.68 0 1 1 0-1.36.68.68 0 0 1 0 1.36Z"
              fill="#C79A3B"
            />
          </svg>
        </span>
      );

    case 'sql':
      // Crisp relational SQL cylinder & query badge
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="#4D7888" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="12" cy="6.2" rx="6.8" ry="2.6" fill="#4D7888" fillOpacity="0.14" />
            <path d="M5.2 6.2v11.2c0 1.45 3.05 2.6 6.8 2.6s6.8-1.15 6.8-2.6V6.2" />
            <path className="k-icon-nudge-up" d="M5.2 11.8c0 1.45 3.05 2.6 6.8 2.6s6.8-1.15 6.8-2.6" />
          </svg>
        </span>
      );

    case 'powerbi':
      // Recognizable Power BI ascending stepped analytical bars in warm ochre-gold
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <rect className="k-icon-bar-1" x="4.5" y="12.5" width="3.7" height="7.5" rx="1" fill="#D2A23B" />
            <rect className="k-icon-bar-2" x="10.1" y="8.5" width="3.7" height="11.5" rx="1" fill="#C28D24" />
            <rect className="k-icon-bar-3" x="15.7" y="4.2" width="3.7" height="15.8" rx="1" fill="#A67414" />
          </svg>
        </span>
      );

    case 'tableau':
      // Recognizable Tableau geometric cross-spark cluster
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round">
            {/* Center primary cross */}
            <path className="k-icon-pulse" d="M12 7.5v9M7.5 12h9" stroke="#C76944" strokeWidth="2.1" />
            {/* Top & bottom crosses */}
            <path d="M12 2.8v3.2M10.4 4.4h3.2" stroke="#4D789E" strokeWidth="1.5" />
            <path d="M12 18v3.2M10.4 19.6h3.2" stroke="#4D789E" strokeWidth="1.5" />
            {/* Left & right crosses */}
            <path d="M4.4 10.4v3.2M2.8 12h3.2" stroke="#5A836B" strokeWidth="1.5" />
            <path d="M19.6 10.4v3.2M18 12h3.2" stroke="#B65B62" strokeWidth="1.5" />
            {/* Corner sparks */}
            <path d="M6.8 5.8v2.2M5.7 6.9h2.2" stroke="#C59843" strokeWidth="1.35" />
            <path d="M17.2 5.8v2.2M16.1 6.9h2.2" stroke="#7A8694" strokeWidth="1.35" />
            <path d="M6.8 16v2.2M5.7 17.1h2.2" stroke="#7A8694" strokeWidth="1.35" />
            <path d="M17.2 16v2.2M16.1 17.1h2.2" stroke="#C59843" strokeWidth="1.35" />
          </svg>
        </span>
      );

    case 'excel':
      // Recognizable Microsoft Excel green sheet & X emblem
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="8" y="4.2" width="12" height="15.6" rx="2" fill="#3B7A57" fillOpacity="0.18" stroke="#357350" strokeWidth="1.5" />
            <path d="M14 4.2v15.6M8 9.4h12M8 14.6h12" stroke="#357350" strokeWidth="1.1" opacity="0.5" />
            <rect className="k-icon-nudge-up" x="3.5" y="6.8" width="10.4" height="10.4" rx="2" fill="#2E6B49" />
            <path d="m6.6 9.6 4.2 4.8m0-4.8-4.2 4.8" stroke="#FAF8F3" strokeWidth="1.65" strokeLinecap="round" />
          </svg>
        </span>
      );

    case 'sas':
      // Recognizable SAS analytical blue interlocking swoop / monogram
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="3.2" y="4.8" width="17.6" height="14.4" rx="3.2" fill="#2868A6" fillOpacity="0.14" stroke="#2868A6" strokeWidth="1.5" />
            <path
              className="k-icon-pulse"
              d="M7.5 14.4c1.2-4.6 3.5-6.6 5.2-4.4 1.6 2.1 2.6.8 3.8-2.4"
              stroke="#2868A6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="7.6" cy="14.4" r="1.4" fill="#2868A6" />
            <circle cx="16.4" cy="7.6" r="1.4" fill="#2868A6" />
          </svg>
        </span>
      );

    case 'spss':
      // Recognizable SPSS Sigma & bell distribution emblem
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="3.5" y="4.2" width="17" height="15.6" rx="3" fill="#466992" fillOpacity="0.14" stroke="#466992" strokeWidth="1.5" />
            <path
              className="k-icon-pulse"
              d="M15.8 7.5H8.5l4.2 4.5-4.2 4.5h7.3"
              stroke="#3B5D86"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );

    case 'regression':
      // Fitted regression line with scatter residuals
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round">
            <path d="M4.2 19.2h15.6M4.2 19.2V4.8" stroke="var(--ink-muted)" strokeWidth="1.4" />
            <path className="k-icon-nudge-up" d="M5.8 17 18.6 6.8" stroke="var(--accent-sage)" strokeWidth="1.9" />
            <circle cx="8" cy="13.8" r="1.5" fill="var(--accent-rose)" />
            <circle cx="11.8" cy="13.2" r="1.5" fill="var(--accent-rose)" />
            <circle cx="14.2" cy="8.5" r="1.5" fill="var(--accent-rose)" />
            <circle cx="17.5" cy="9.2" r="1.5" fill="var(--accent-rose)" />
          </svg>
        </span>
      );

    case 'forecasting':
      // Time-series trajectory with shaded forecast fan
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13.6 11.4 20 6.8v7.6l-6.4-3Z" fill="var(--accent-rose)" fillOpacity="0.22" />
            <path d="M4 16.5 8 12.2l2.8 2.2 2.8-3" stroke="var(--accent-sage)" strokeWidth="1.85" />
            <path className="k-icon-nudge-x" d="M13.6 11.4 19.8 10" stroke="var(--accent-rose)" strokeWidth="1.85" strokeDasharray="2.4 2.2" />
          </svg>
        </span>
      );

    case 'spatial':
      // Geographic contour / coordinate meridian emblem
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="7.8" stroke="var(--accent-sage)" />
            <ellipse cx="12" cy="12" rx="3.4" ry="7.8" stroke="var(--accent-sage)" opacity="0.65" />
            <path d="M4.5 12h15" stroke="var(--accent-sage)" opacity="0.65" />
            <circle className="k-icon-pulse" cx="14.5" cy="9.6" r="2" fill="var(--accent-rose)" />
          </svg>
        </span>
      );

    case 'finance':
    default:
      // Volatility regime shift & equilibrium bars
      return (
        <span className="skill-logo k-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12h16" stroke="var(--border-strong)" strokeDasharray="2.5 2.5" />
            <path
              className="k-icon-nudge-up"
              d="M4.2 12.4c1.3-.9 2.4-.9 3.6 0 1.2.8 2.2.8 3.2-1.8 1-2.8 2-5.4 3.1-3.2 1.1 2.2 1.8 8.4 2.9 6.6 1-.9 1.8-2.4 2.8-2"
              stroke="var(--accent-rose)"
            />
          </svg>
        </span>
      );
  }
};

/**
 * Official-silhouette LinkedIn emblem & editorial institutional crests for Education / Experience.
 */
export const LinkedInLogo: React.FC = () => (
  <span className="k-icon" aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none">
      <rect x="2.2" y="2.2" width="15.6" height="15.6" rx="3.2" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="6.7" cy="6.8" r="1.05" fill="currentColor" />
      <path d="M6.7 9.2v4.6M10.1 13.8V9.2m0 1.5c.45-.9 1.25-1.5 2.2-1.5 1.3 0 2.05.85 2.05 2.35v2.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

export const MonogramBadge: React.FC<{ code: string; tone?: 'sage' | 'rose' | 'stone' }> = ({
  code,
  tone = 'sage',
}) => (
  <span className={`org-monogram org-monogram-${tone}`} aria-hidden="true">
    {code}
  </span>
);
