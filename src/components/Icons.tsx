import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * 100% original lightweight SVG icons designed on a uniform 20x20 grid with
 * 1.55px rounded strokes and gentle hover micro-motion (inspired by Kubai Icons principles).
 * Zero emojis.
 */

export const ArrowRightIcon: React.FC<IconProps> = ({ className = '' }) => (
  <span className={`k-icon ${className}`} aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path className="k-icon-nudge-x" d="M4.5 10h11M11.5 5.5 16 10l-4.5 4.5" />
    </svg>
  </span>
);

export const DocumentIcon: React.FC<IconProps> = ({ className = '' }) => (
  <span className={`k-icon ${className}`} aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 2.75h6l3.5 3.5v11a1 1 0 0 1-1 1h-8.5a1 1 0 0 1-1-1v-13.5a1 1 0 0 1 1-1Z" />
      <path className="k-icon-nudge-up" d="M11.5 2.75v3.5H15M7.5 10h5M7.5 13h3.5" />
    </svg>
  </span>
);

export const CopyIcon: React.FC<IconProps> = ({ className = '' }) => (
  <span className={`k-icon ${className}`} aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <rect x="7.5" y="7.5" width="9" height="9" rx="2" className="k-icon-nudge-up" />
      <path d="M12.5 7.5V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v6A1.5 1.5 0 0 0 5 12.5h2.5" />
    </svg>
  </span>
);

export const CheckIcon: React.FC<IconProps> = ({ className = '' }) => (
  <span className={`k-icon ${className}`} aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m4.5 10.5 3.6 3.6 7.4-7.8" />
    </svg>
  </span>
);

export const CloseIcon: React.FC<IconProps> = ({ className = '' }) => (
  <span className={`k-icon ${className}`} aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="m5.5 5.5 9 9M14.5 5.5l-9 9" />
    </svg>
  </span>
);

export const SunIcon: React.FC<IconProps> = ({ className = '' }) => (
  <span className={`k-icon ${className}`} aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round">
      <circle cx="10" cy="10" r="3.2" className="k-icon-pulse" />
      <path d="M10 2.5v1.6M10 15.9v1.6M2.5 10h1.6M15.9 10h1.6M4.7 4.7l1.1 1.1M14.2 14.2l1.1 1.1M15.3 4.7l-1.1 1.1M5.8 14.2l-1.1 1.1" />
    </svg>
  </span>
);

export const MoonIcon: React.FC<IconProps> = ({ className = '' }) => (
  <span className={`k-icon ${className}`} aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path className="k-icon-tilt" d="M15.8 11.7A6.2 6.2 0 0 1 8.3 4.2a6.4 6.4 0 1 0 7.5 7.5Z" />
    </svg>
  </span>
);

export const ExternalIcon: React.FC<IconProps> = ({ className = '' }) => (
  <span className={`k-icon ${className}`} aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4.5h4.5V9M15.5 4.5 9.2 10.8" className="k-icon-nudge-up" />
      <path d="M14.5 12v2.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 14.5V7a1.5 1.5 0 0 1 1.5-1.5H8" />
    </svg>
  </span>
);

export const PrintIcon: React.FC<IconProps> = ({ className = '' }) => (
  <span className={`k-icon ${className}`} aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 7V3.75h8V7M6 13.5H4.5A1.5 1.5 0 0 1 3 12V9a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 17 9v3a1.5 1.5 0 0 1-1.5 1.5H14" />
      <rect x="6" y="11.5" width="8" height="5.25" rx="0.8" className="k-icon-nudge-up" />
    </svg>
  </span>
);

export const MenuIcon: React.FC<IconProps> = ({ className = '' }) => (
  <span className={`k-icon ${className}`} aria-hidden="true">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M3.5 6h13M3.5 10h13M3.5 14h9" />
    </svg>
  </span>
);
