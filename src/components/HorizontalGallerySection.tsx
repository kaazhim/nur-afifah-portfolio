import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ArrowRightIcon, ExternalIcon } from './Icons';
import { ProjectProofPreview } from './ProjectProofPreview';

interface HorizontalGallerySectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const TOTAL_SLIDES = PROJECTS.length + 1; // Overview plate + 4 STAR case study plates

/**
 * Pure, button-free Horizontal Scroll Exhibition Gallery for Nur Afifah's 4 STAR Case Studies:
 * - Desktop (>= 960px): Sticky vertical-to-horizontal smooth scroll glide driven purely by scrolling.
 * - Mobile / Tablet (<= 959px): Pure native touch horizontal scroll-snap swipe.
 */
export const HorizontalGallerySection: React.FC<HorizontalGallerySectionProps> = ({
  onSelectProject,
}) => {
  const runwayRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = !window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    let currentX = 0;
    let targetX = 0;
    let rafId = 0;

    const tick = () => {
      const isDesktop = window.innerWidth >= 960;
      const runway = runwayRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;

      if (!isDesktop || !runway || !viewport || !track) {
        if (track) track.style.transform = '';
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const rect = runway.getBoundingClientRect();
      const stickyH = viewport.clientHeight || window.innerHeight;
      const scrollableDistance = Math.max(1, rect.height - stickyH);
      const rawProgress = Math.min(1, Math.max(0, -rect.top / scrollableDistance));

      const maxTranslate = Math.max(0, track.scrollWidth - viewport.clientWidth + 64);
      targetX = rawProgress * maxTranslate;

      if (prefersReduced) {
        currentX = targetX;
      } else {
        currentX += (targetX - currentX) * 0.14;
      }

      track.style.transform = `translate3d(${(-currentX).toFixed(1)}px, 0, 0)`;

      const nextSlide = Math.min(
        TOTAL_SLIDES - 1,
        Math.max(0, Math.round(rawProgress * (TOTAL_SLIDES - 1)))
      );
      setActiveSlide((prev) => (prev === nextSlide ? prev : nextSlide));

      const nextPct = Math.round(rawProgress * 100);
      setProgressPct((prev) => (Math.abs(prev - nextPct) >= 1 ? nextPct : prev));

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleMobileTrackScroll = () => {
    if (window.innerWidth >= 960) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    const p = Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll));
    setProgressPct(Math.round(p * 100));
    setActiveSlide(Math.min(TOTAL_SLIDES - 1, Math.round(p * (TOTAL_SLIDES - 1))));
  };

  return (
    <section
      id="projects"
      ref={runwayRef}
      className="hscroll-runway"
      aria-label="Selected analytical works horizontal exhibition gallery"
    >
      <div className="hscroll-sticky-stage">
        {/* Whisper-quiet static backlit meadow horizon */}
        <div className="hscroll-meadow-layer hscroll-meadow-static" aria-hidden="true">
          <img
            src="/flowers/meadow-border.png"
            alt=""
            className="hscroll-meadow-img-static"
            decoding="async"
          />
        </div>

        {/* Minimalist Read-Only Header (Zero Horizontal Scroll Buttons) */}
        <div className="hscroll-topbar">
          <span className="hscroll-eyebrow">02 · Selected Statistical Studies</span>
          <span className="hscroll-counter" aria-live="polite">
            {activeSlide === 0 ? 'Scroll to explore →' : `0${activeSlide} / 0${PROJECTS.length}`}
          </span>
        </div>

        {/* Pure Horizontal Scroll Rail */}
        <div
          ref={viewportRef}
          className="hscroll-viewport"
          onScroll={handleMobileTrackScroll}
        >
          <div ref={trackRef} className="hscroll-track">
            {/* Overview Plate — Clean Editorial Statement, Zero Scroll Buttons */}
            <article className="hplate hplate-intro hplate-intro-clean">
              <div className="hplate-intro-copy">
                <span className="hplate-badge">Selected Works · {PROJECTS.length} Case Studies</span>
                <h2 className="hplate-intro-title">
                  Five quantitative studies from data to decision.
                </h2>
                <p className="hplate-intro-desc">
                  Each study pairs statistical modelling in Python, R, R Shiny, and SAS with verified visual outputs and concise context, method, and outcome takeaways.
                </p>

                <dl className="hplate-summary-stats">
                  <div>
                    <dt>PriceShield MY</dt>
                    <dd>172,214 rows · Live App</dd>
                  </div>
                  <div>
                    <dt>Methods</dt>
                    <dd>SARIMA · XGBoost · MS-AR · Logit</dd>
                  </div>
                </dl>

                <span className="hplate-scroll-hint">Keep scrolling to glide sideways →</span>
              </div>
            </article>

            {/* Plates 01–04 — Clean Flat-Editorial STAR Exhibition Plates */}
            {PROJECTS.map((project, idx) => (
              <article key={project.id} className="hplate hplate-project">
                <div className="hplate-card-grid">
                  <div className="hplate-proof-col">
                    <button
                      type="button"
                      className="hplate-proof-btn"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Open full STAR case study and interactive chart for ${project.shortTitle}`}
                    >
                      <ProjectProofPreview kind={project.chartType} size="thumb" />
                    </button>

                    <div className="hplate-tools-row">
                      {project.tools.slice(0, 4).map((tool) => (
                        <span key={tool} className="tool-chip">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hplate-content-col">
                    <div className="hplate-meta-row">
                      <span className="hplate-num">Study 0{idx + 1}</span>
                      <span className="hplate-tag">{project.yearTag}</span>
                    </div>

                    <h3 className="hplate-title">{project.shortTitle}</h3>

                    <div className="hplate-star-stack">
                      <div className="hplate-star-row">
                        <span className="star-mini-code">S</span>
                        <p>{project.star.situation}</p>
                      </div>
                      <div className="hplate-star-row">
                        <span className="star-mini-code">A</span>
                        <p>{project.star.action}</p>
                      </div>
                      <div className="hplate-star-row hplate-star-row-result">
                        <span className="star-mini-code star-mini-code-result">R</span>
                        <p>{project.star.result}</p>
                      </div>
                    </div>

                    <div className="hplate-actions hplate-actions-clean">
                      <button
                        type="button"
                        className="btn btn-secondary k-icon-trigger"
                        onClick={() => onSelectProject(project)}
                      >
                        <span>Watch live &amp; inspect</span>
                        <ArrowRightIcon />
                      </button>
                      {project.liveRepoOrReportUrl && (
                        <a
                          href={project.liveRepoOrReportUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-primary k-icon-trigger"
                        >
                          <span>Open live dashboard</span>
                          <ExternalIcon />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Minimalist gallery progress hairline */}
        <div className="hscroll-rail-footer" aria-hidden="true">
          <div className="hscroll-rail-track">
            <div className="hscroll-rail-fill" style={{ width: `${Math.max(8, progressPct)}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
};
