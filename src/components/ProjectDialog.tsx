import React, { useEffect, useRef, useState } from 'react';
import { PROFILE, type ProjectItem } from '../data/portfolioData';
import { CloseIcon, ExternalIcon } from './Icons';
import { LiveProjectWorkbench } from './LiveProjectWorkbench';

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDialog: React.FC<ProjectDialogProps> = ({ project, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [activeTab, setActiveTab] = useState<'live' | 'overview'>('live');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      setActiveTab('live');
      dialog.showModal();
      dialog.scrollTop = 0;
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  // Mandatory pointer-bounds fallback when native <dialog closedby="any"> is absent
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="editorial-dialog project-modal-dialog"
      aria-labelledby="project-dialog-title"
      onClose={handleClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <>
          <div className="dialog-header">
            <div>
              <p className="dialog-context">{project.context}</p>
              <h1 id="project-dialog-title" className="dialog-title">
                {project.title}
              </h1>
            </div>
            <button
              type="button"
              className="icon-btn"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project dialog"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="project-dialog-tabs" role="tablist" aria-label="Project dialog view">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'live'}
              className="project-dialog-tab"
              onClick={() => setActiveTab('live')}
            >
              <span className="wb-live-dot" aria-hidden="true" />
              <span>Interactive live dashboard</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              className="project-dialog-tab"
              onClick={() => setActiveTab('overview')}
            >
              <span>Case study &amp; methodology</span>
            </button>
          </div>

          <div className="dialog-body">
            {activeTab === 'live' ? (
              <LiveProjectWorkbench project={project} compact />
            ) : (
              <>
                <section aria-label="Case study overview">
                  <h2 className="dialog-section-label">Case Study Overview</h2>
                  <div className="star-grid star-grid-dialog">
                    <div className="star-card">
                      <span className="star-badge">S · Situation</span>
                      <p className="star-text">{project.star.situation}</p>
                    </div>
                    <div className="star-card">
                      <span className="star-badge">T · Task</span>
                      <p className="star-text">{project.star.task}</p>
                    </div>
                    <div className="star-card">
                      <span className="star-badge">A · Action</span>
                      <p className="star-text">{project.star.action}</p>
                    </div>
                    <div className="star-card star-card-result">
                      <span className="star-badge star-badge-result">R · Result</span>
                      <p className="star-text">{project.star.result}</p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="dialog-section-label">Detailed analytical method</h2>
                  <ul className="dialog-list">
                    {project.methodology.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h2 className="dialog-section-label">Tools &amp; methods applied</h2>
                  <div className="project-tools">
                    {project.tools.map((tool) => (
                      <span key={tool} className="tool-chip">
                        {tool}
                      </span>
                    ))}
                  </div>
                </section>
              </>
            )}

            <div className="approach-deliverable">
              <span>
                {project.liveRepoOrReportUrl
                  ? 'Live deployed dashboard & empirical evidence'
                  : 'Code, notebooks & full empirical outputs'}
              </span>
              {project.liveRepoOrReportUrl ? (
                <a
                  href={project.liveRepoOrReportUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary k-icon-trigger"
                >
                  <span>Open live R Shiny dashboard</span>
                  <ExternalIcon />
                </a>
              ) : (
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Project Walkthrough Request — ${project.shortTitle}`)}`}
                  className="btn btn-secondary k-icon-trigger"
                >
                  <span>Request walkthrough</span>
                  <ExternalIcon />
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
};
