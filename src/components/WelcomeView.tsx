import React from 'react';
import { PROFILE } from '../data/portfolioData';
import { AsciiBouquet } from './AsciiBouquet';
import { CornerParallaxFlowers } from './CornerParallaxFlowers';
import { GardenVideoWordmark } from './GardenVideoWordmark';
import { ArrowRightIcon, DocumentIcon } from './Icons';
import { ThemeToggle } from './ThemeToggle';

interface WelcomeViewProps {
  onEnterPortfolio: (sectionHash?: string) => void;
  onOpenResume: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({
  onEnterPortfolio,
  onOpenResume,
  headingRef,
}) => {
  return (
    <div className="welcome-page-root no-print">
      {/* Quiet static archival dot-paper backdrop + whimsical Welcome corner blooms & sunlit meadow */}
      <div className="editorial-whimsical-bg" aria-hidden="true">
        <div className="editorial-dot-paper" />
      </div>
      <CornerParallaxFlowers variant="welcome" />

      <div className="welcome-shell">
        <header className="welcome-topbar">
          <span className="welcome-meta">
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </span>
          <ThemeToggle />
        </header>

        <main className="welcome-stage">
          <div className="welcome-copy">
            <div className="welcome-identity-row">
              {(PROFILE.headshotUrl || PROFILE.portraitUrl) && (
                <button
                  type="button"
                  className="welcome-avatar-frame"
                  onClick={() => onEnterPortfolio('#about')}
                  aria-label={`About ${PROFILE.fullName}`}
                  title="Meet Nur Afifah"
                >
                  <img
                    src={PROFILE.headshotUrl || PROFILE.portraitUrl || ''}
                    alt={`Portrait of ${PROFILE.fullName}`}
                    className="welcome-avatar"
                  />
                </button>
              )}
              <div className="welcome-identity-copy">
                <span className="welcome-eyebrow-meta">B.Sc. Statistics (Hons.) · UPM</span>
                <p className="welcome-kicker">
                  <span>{PROFILE.welcomeGreeting}</span>
                  <span className="welcome-kicker-rule" aria-hidden="true" />
                </p>
              </div>
            </div>

            {/* Box-free, transparent, WebGL-sharpened animated botanical "Nur Afifah" name (no buttons) */}
            <GardenVideoWordmark text={PROFILE.displayName} headingRef={headingRef} />

            <p className="welcome-subtitle">{PROFILE.welcomeIntro}</p>

            <div className="welcome-actions">
              <button
                type="button"
                className="btn btn-primary k-icon-trigger"
                onClick={() => onEnterPortfolio()}
              >
                <span>Enter portfolio</span>
                <ArrowRightIcon />
              </button>

              <button
                type="button"
                className="btn btn-secondary k-icon-trigger"
                onClick={() => onEnterPortfolio('#live-studio')}
              >
                <span>Try 5 live dashboards</span>
              </button>

              <button
                type="button"
                className="btn btn-ghost k-icon-trigger"
                onClick={onOpenResume}
              >
                <DocumentIcon />
                <span>View resume</span>
              </button>
            </div>
          </div>

          {/* Open, box-free whimsical botanical flower bouquet on the right */}
          <AsciiBouquet variant="welcome" />
        </main>

        <footer className="welcome-footer-row">
          <span>{PROFILE.tagline}</span>
          <span>{PROFILE.location}</span>
        </footer>
      </div>
    </div>
  );
};
