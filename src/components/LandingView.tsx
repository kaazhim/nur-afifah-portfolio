import React, { useRef, useState } from 'react';
import {
  PROFILE,
  type ProjectItem,
} from '../data/portfolioData';
import { useParallaxFallback } from '../hooks/useParallaxFallback';
import { AboutStorySection } from './AboutStorySection';
import { ApproachSection } from './ApproachSection';
import { DataStatsStrip } from './DataStatsStrip';
import { ExperienceSection } from './ExperienceSection';
import { FloatingNavDock } from './FloatingNavDock';
import { HorizontalGallerySection } from './HorizontalGallerySection';
import { LiveProjectStudio } from './LiveProjectStudio';
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  DocumentIcon,
  ExternalIcon,
} from './Icons';
import { MobileDrawer, type DrawerNavItem } from './MobileDrawer';
import { RoleFitMatcher } from './RoleFitMatcher';
import { LinkedInLogo } from './SkillLogos';
import { SkillsSection } from './SkillsSection';
import { ThemeToggle } from './ThemeToggle';

interface LandingViewProps {
  onReturnWelcome: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
  onOpenSearch: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  onAnnounce: (msg: string) => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

const NAV_ITEMS: DrawerNavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Live Studio', href: '#live-studio' },
  { label: 'Approach', href: '#approach' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const LandingView: React.FC<LandingViewProps> = ({
  onReturnWelcome,
  onSelectProject,
  onOpenResume,
  onOpenSearch,
  onCopyEmail,
  emailCopied,
  onAnnounce,
  headingRef,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const openDrawerTriggerRef = useRef<(() => void) | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formStatus, setFormStatus] = useState<string | null>(null);
  const isApplePlatform =
    typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);

  // Progressive fallback for browsers without native CSS scroll-driven animations (macOS Safari / Firefox)
  useParallaxFallback(true);

  const handleComposeEmail = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Internship Opportunity — ${senderOrg.trim() || senderName.trim() || 'Portfolio Inquiry'}`
    );
    const bodyText = [
      `Hi Nur Afifah,`,
      '',
      messageBody.trim(),
      '',
      `Best regards,`,
      senderName.trim(),
      senderOrg.trim() ? senderOrg.trim() : '',
    ]
      .filter((line, idx, arr) => !(line === '' && idx === arr.length - 1))
      .join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
    const msg = 'Opened your email app with a pre-filled draft to Nur Afifah.';
    setFormStatus(msg);
    onAnnounce(msg);
  };

  return (
    <div className="landing-page-root no-print">
      {/* Calm, Static Whimsical Editorial Backdrop — Zero Distracting Animations */}
      <div className="editorial-whimsical-bg" aria-hidden="true">
        <div className="editorial-dot-paper" />
        <img
          src="/flowers/lily-stargazer.png"
          alt=""
          className="editorial-pressed-tr"
          decoding="async"
        />
        <img
          src="/flowers/vine-bougainvillea.png"
          alt=""
          className="editorial-pressed-bl"
          decoding="async"
        />
      </div>

      <a href="#landing-heading" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="site-header-inner">
          <a
            href="#top"
            className="brand-link wordmark-transition"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span>{PROFILE.displayName}</span>
            <span className="brand-leaf" aria-hidden="true" />
          </a>

          <nav aria-label="Primary" className="desktop-nav">
            <ul className="nav-list">
              <li>
                <button type="button" className="nav-link" onClick={onReturnWelcome}>
                  Welcome
                </button>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a className="nav-link" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="search-trigger-btn"
              onClick={onOpenSearch}
              aria-label={`Open quick portfolio search (${isApplePlatform ? 'Command+K' : 'Ctrl+K'})`}
            >
              <span>Search</span>
              <kbd className="kbd-hint">{isApplePlatform ? '⌘ K' : 'Ctrl K'}</kbd>
            </button>
            <ThemeToggle />
            <button
              type="button"
              className="btn btn-secondary k-icon-trigger header-resume-btn"
              onClick={onOpenResume}
            >
              <DocumentIcon />
              <span>Resume</span>
            </button>
            <button
              type="button"
              className="hamburger-btn mobile-menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => openDrawerTriggerRef.current?.()}
            >
              <span className="hamburger-bars" aria-hidden="true">
                <span className="hamburger-bar hamburger-bar-top" />
                <span className="hamburger-bar hamburger-bar-mid" />
                <span className="hamburger-bar hamburger-bar-bot" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 2026 Native Swipeable Top-Layer Mobile Navigation Drawer */}
      <MobileDrawer
        id="mobile-drawer"
        navItems={NAV_ITEMS}
        onOpenChange={setDrawerOpen}
        onReturnWelcome={onReturnWelcome}
        onOpenResume={onOpenResume}
        onCopyEmail={onCopyEmail}
        emailCopied={emailCopied}
        triggerOpenRef={openDrawerTriggerRef}
      />

      <main id="top" className="main-content">
        {/* Landing Hero — Asymmetric Editorial Split with Portrait Photo Front & Center */}
        <section className="section section-first">
          <div className="hero-split-grid">
            <div className="hero-parallax-copy">
              <div className="hero-badge">
                <span className="status-dot" aria-hidden="true" />
                <span>
                  {PROFILE.availability} · {PROFILE.location}
                </span>
              </div>

              <h1 id="landing-heading" ref={headingRef} tabIndex={-1} className="hero-headline">
                {PROFILE.headline}
              </h1>

              <p className="hero-sub">{PROFILE.objective}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary k-icon-trigger">
                  <span>View 5 case studies</span>
                  <ArrowRightIcon />
                </a>

                <button
                  type="button"
                  className="btn btn-secondary k-icon-trigger"
                  onClick={onOpenResume}
                >
                  <DocumentIcon />
                  <span>View resume</span>
                </button>

                <button
                  type="button"
                  className="btn btn-ghost k-icon-trigger"
                  onClick={onCopyEmail}
                >
                  {emailCopied ? <CheckIcon /> : <CopyIcon />}
                  <span>{emailCopied ? 'Email copied' : 'Copy email'}</span>
                </button>
              </div>
            </div>

            <aside
              className="portrait-card hero-portrait-card"
              aria-label="Portrait of Nur Afifah"
            >
              <div className="portrait-media">
                {PROFILE.portraitUrl ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt={`Portrait of ${PROFILE.fullName} holding her Final Year Project presentation at Universiti Putra Malaysia`}
                    className="portrait-img"
                    decoding="async"
                  />
                ) : (
                  <div className="portrait-monogram" aria-hidden="true">
                    NA
                  </div>
                )}
              </div>
              <div className="portrait-footer">
                <span className="portrait-name">{PROFILE.fullName}</span>
                <span className="portrait-loc">
                  B.Sc. Statistics (Hons.) · {PROFILE.location}
                </span>
              </div>
            </aside>
          </div>

          {/* Front-and-Center Quantitative & Statistical Highlights Ledger */}
          <DataStatsStrip onSelectProject={onSelectProject} />
        </section>

        {/* About Me — Oatside-Inspired Narrative Story Cards & Academic Milestones */}
        <AboutStorySection />

        {/* Selected Projects — Signature Full-Bleed Horizontal Scroll Exhibition Gallery */}
        <HorizontalGallerySection onSelectProject={onSelectProject} />

        {/* Interactive Live Analytics Studio — Watch & Play With All 5 Projects Directly Here */}
        <LiveProjectStudio onSelectProject={onSelectProject} />

        {/* Analytical Approach */}
        <div className="parallax-section scroll-reveal-section">
          <span className="parallax-watermark" data-parallax="" data-parallax-speed="42" aria-hidden="true">
            03
          </span>
          <ApproachSection />
        </div>

        {/* Technical Toolkit + Interactive Recruiter Role-Fit Matcher */}
        <div className="parallax-section scroll-reveal-section">
          <span className="parallax-watermark" data-parallax="" data-parallax-speed="42" aria-hidden="true">
            04
          </span>
          <SkillsSection />
          <RoleFitMatcher onAnnounce={onAnnounce} />
        </div>

        {/* Experience & Involvement — Interactive Partitioned Dossier */}
        <ExperienceSection />

        {/* Contact */}
        <section id="contact" className="section parallax-section scroll-reveal-section">
          <span className="parallax-watermark" data-parallax="" data-parallax-speed="42" aria-hidden="true">
            06
          </span>
          <div className="section-header">
            <h2 className="section-title">Get in touch</h2>
            <p className="section-lead">
              Currently open to Data Analyst and Business Analyst internship opportunities in Malaysia.
            </p>
          </div>

          <div className="contact-grid">
            <div>
              <p className="about-prose">
                If your team is looking for a detail-oriented final-year Statistics intern who combines statistical rigour with clear, dependable reporting, I would love to hear from you.
              </p>

              <ul className="contact-list" role="list">
                <li className="contact-row">
                  <span className="contact-label">Email</span>
                  <a className="contact-value" href={`mailto:${PROFILE.email}`}>
                    {PROFILE.email}
                  </a>
                </li>
                <li className="contact-row">
                  <span className="contact-label">LinkedIn</span>
                  <a
                    className="contact-value contact-linkedin-link"
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <LinkedInLogo />
                    <span>linkedin.com/in/nur-afifah-615436430</span>
                  </a>
                </li>
                <li className="contact-row">
                  <span className="contact-label">Location</span>
                  <span className="contact-value">{PROFILE.location}</span>
                </li>
                <li className="contact-row">
                  <span className="contact-label">References</span>
                  <span className="contact-value">Available upon request</span>
                </li>
              </ul>

              <div className="hero-actions" style={{ marginTop: '1.5rem', marginBottom: 0 }}>
                <button
                  type="button"
                  className="btn btn-primary k-icon-trigger"
                  onClick={onCopyEmail}
                >
                  {emailCopied ? <CheckIcon /> : <CopyIcon />}
                  <span>{emailCopied ? 'Copied email' : 'Copy email address'}</span>
                </button>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary k-icon-trigger"
                >
                  <LinkedInLogo />
                  <span>Visit LinkedIn</span>
                  <ExternalIcon />
                </a>
              </div>

              <p className="privacy-note">
                Direct contact numbers and referee details are available upon request during interviews.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleComposeEmail}>
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  autoComplete="name"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Aina Rahman"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-org" className="form-label">
                  Company or team
                </label>
                <input
                  id="contact-org"
                  type="text"
                  className="form-input"
                  autoComplete="organization"
                  value={senderOrg}
                  onChange={(e) => setSenderOrg(e.target.value)}
                  placeholder="e.g. Analytics Team, Kuala Lumpur"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <span id="contact-message-hint" className="form-hint">
                  Opens a pre-filled draft in your email app addressed directly to Nur Afifah.
                </span>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  aria-describedby="contact-message-hint"
                  required
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  placeholder="Share internship dates, role scope, or questions about my projects."
                />
              </div>

              <button type="submit" className="btn btn-primary k-icon-trigger">
                <span>Draft internship inquiry</span>
                <ArrowRightIcon />
              </button>

              {formStatus && (
                <p className="form-hint" role="status">
                  {formStatus}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <FloatingNavDock onOpenSearch={onOpenSearch} />

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onReturnWelcome}
            style={{ minBlockSize: '32px', padding: '0.25rem 0.65rem', fontSize: 'var(--text-xs)' }}
          >
            Back to welcome
          </button>
          <a href="#top" className="nav-link" style={{ fontSize: 'var(--text-xs)' }}>
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
};
