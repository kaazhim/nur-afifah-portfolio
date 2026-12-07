import React from 'react';

interface WhimsicalFlourishProps {
  variant?: 'vine-bud' | 'section-divider';
  className?: string;
}

/**
 * Lightweight zero-dependency botanical SVG ink flourish inspired by Type Garden &
 * svg-animation-engineer skill rules (compositor-safe, explicit fill-box origins).
 * Uses editorial sage ink for stems/leaves with a single luminous rose-bud pop.
 */
export const WhimsicalFlourish: React.FC<WhimsicalFlourishProps> = ({
  variant = 'vine-bud',
  className = '',
}) => {
  if (variant === 'section-divider') {
    return (
      <div className={`whimsical-divider ${className}`} aria-hidden="true">
        <svg viewBox="0 0 220 34" fill="none" className="whimsical-divider-svg">
          <path
            d="M12 19 C48 19, 68 8, 96 17 C118 24, 134 11, 168 18 C186 22, 198 15, 208 17"
            stroke="var(--accent-sage)"
            strokeWidth="1.25"
            strokeLinecap="round"
            opacity="0.58"
          />
          <path
            d="M72 14 C68 6, 78 4, 82 11 C79 14, 75 15, 72 14 Z"
            fill="var(--accent-sage)"
            opacity="0.62"
          />
          <path
            d="M148 16 C152 8, 162 8, 159 16 C155 18, 151 18, 148 16 Z"
            fill="var(--accent-sage)"
            opacity="0.62"
          />
          {/* Small whimsical coiled rosebud pop right at the center */}
          <circle cx="110" cy="17" r="5.5" fill="var(--accent-rose-pop)" />
          <path
            d="M110 17 m -2.4 0 a 2.4 2.4 0 1 1 4.8 0 a 1.4 1.4 0 1 1 -2.8 0"
            stroke="var(--bg-paper)"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 64 26"
      fill="none"
      className={`whimsical-inline-vine ${className}`}
      aria-hidden="true"
    >
      <path
        d="M3 18 C16 18, 22 9, 36 13 C44 15, 50 11, 56 8"
        stroke="var(--accent-sage)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M21 13 C19 6, 28 5, 30 11 C27 13, 23 14, 21 13 Z"
        fill="var(--accent-sage)"
        opacity="0.72"
      />
      <path
        d="M39 13 C42 20, 50 19, 48 13 C45 12, 42 12, 39 13 Z"
        fill="var(--accent-sage)"
        opacity="0.68"
      />
      {/* Curling tendril */}
      <path
        d="M3 18 C 0 14, 4 10, 7 13"
        stroke="var(--accent-sage)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Luminous rosebud pop */}
      <circle cx="57.5" cy="7.5" r="4.6" fill="var(--accent-rose-pop)" />
      <path
        d="M57.5 7.5 m -2 0 a 2 2 0 1 1 4 0 a 1.1 1.1 0 1 1 -2.2 0"
        stroke="var(--bg-paper)"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
    </svg>
  );
};
