import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILLS,
  type ProjectItem,
} from '../data/portfolioData';
import { ArrowRightIcon, CloseIcon } from './Icons';

interface CommandItem {
  id: string;
  group: 'Quick Actions' | 'Projects' | 'Sections' | 'Skills & Experience';
  title: string;
  subtitle: string;
  keywords: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
  onDownloadResume: () => void;
  onCopyEmail: () => void;
  onReturnWelcome: () => void;
  onJumpSection: (hash: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectProject,
  onOpenResume,
  onDownloadResume,
  onCopyEmail,
  onReturnWelcome,
  onJumpSection,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const allItems = useMemo<CommandItem[]>(() => {
    const items: CommandItem[] = [
      {
        id: 'act-resume',
        group: 'Quick Actions',
        title: 'View & print resume',
        subtitle: 'Open formal CV with PDF print and download options',
        keywords: 'cv resume pdf print download',
        run: onOpenResume,
      },
      {
        id: 'act-download',
        group: 'Quick Actions',
        title: 'Download plain-text resume (.txt)',
        subtitle: 'ATS-friendly plain-text copy of the formal CV',
        keywords: 'download txt file ats resume cv',
        run: onDownloadResume,
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        title: 'Copy email address',
        subtitle: PROFILE.email,
        keywords: 'contact email copy reach out mail',
        run: onCopyEmail,
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        title: 'Open LinkedIn profile',
        subtitle: 'linkedin.com/in/nur-afifah-615436430',
        keywords: 'linkedin social profile network',
        run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-priceshield',
        group: 'Quick Actions',
        title: 'Open PriceShield MY live dashboard',
        subtitle: 'afifahzulkafli.shinyapps.io/priceshield-my (MDIT Datathon 2026)',
        keywords: 'priceshield shiny dashboard live app datathon mdit grocery selangor',
        run: () =>
          window.open('https://afifahzulkafli.shinyapps.io/priceshield-my/', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-welcome',
        group: 'Quick Actions',
        title: 'Return to Welcome page',
        subtitle: 'View the opening botanical cover screen',
        keywords: 'welcome cover intro home flowers butterflies',
        run: onReturnWelcome,
      },
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        group: 'Projects' as const,
        title: project.shortTitle,
        subtitle: `${project.context} · ${project.tools.slice(0, 3).join(', ')}`,
        keywords: `${project.title} ${project.summary} ${project.tools.join(' ')}`,
        run: () => onSelectProject(project),
      })),
      {
        id: 'sec-about',
        group: 'Sections',
        title: 'About & Education',
        subtitle: 'UPM B.Sc. Statistics (CGPA 3.45), ASPer (3.85), SMSTJ',
        keywords: 'about education upm cgpa degree foundation',
        run: () => onJumpSection('#about'),
      },
      {
        id: 'sec-projects',
        group: 'Sections',
        title: 'Selected Projects & Case Studies',
        subtitle: '5 statistical case studies including live PriceShield MY app',
        keywords: 'projects case studies portfolio analyses charts priceshield shiny',
        run: () => onJumpSection('#projects'),
      },
      {
        id: 'sec-live-studio',
        group: 'Sections',
        title: 'Interactive Analytics Studio (Watch Live)',
        subtitle: 'Play with PriceShield MY live R Shiny app + all 5 interactive dashboards',
        keywords: 'live studio watch interactive dashboard shiny simulator basket lab',
        run: () => onJumpSection('#live-studio'),
      },
      {
        id: 'sec-approach',
        group: 'Sections',
        title: 'How I Approach Data',
        subtitle: 'Four-stage workflow from framing to executive communication',
        keywords: 'approach methodology workflow process',
        run: () => onJumpSection('#approach'),
      },
      {
        id: 'sec-skills',
        group: 'Sections',
        title: 'Technical Toolkit & Role-Fit Matcher',
        subtitle: 'Filter 12 skills or check internship role compatibility',
        keywords: 'skills tools matcher role fit filter stack',
        run: () => onJumpSection('#skills'),
      },
      {
        id: 'sec-exp',
        group: 'Sections',
        title: 'Experience, Leadership & Workshops',
        subtitle: 'MDIT Datathon 2026, Skintific Malaysia, Watsons, UKM Data Challenge 5.0, Power BI',
        keywords: 'experience work watsons skintific leadership ukm cognizant mdit datathon priceshield',
        run: () => onJumpSection('#experience'),
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        title: 'Contact & Internship Inquiry',
        subtitle: 'Direct email composer and recruiter contact details',
        keywords: 'contact hire internship message',
        run: () => onJumpSection('#contact'),
      },
      ...SKILLS.map((skill) => ({
        id: `skill-${skill.name}`,
        group: 'Skills & Experience' as const,
        title: skill.name,
        subtitle: `${skill.category} — ${skill.note}`,
        keywords: `${skill.name} ${skill.category} ${skill.note}`,
        run: () => onJumpSection('#skills'),
      })),
      ...EXPERIENCES.map((exp) => ({
        id: `exp-${exp.badgeCode}`,
        group: 'Skills & Experience' as const,
        title: `${exp.role} · ${exp.organization.split(' (')[0]}`,
        subtitle: `${exp.period} — ${exp.summary}`,
        keywords: `${exp.role} ${exp.organization} ${exp.summary}`,
        run: () => onJumpSection('#experience'),
      })),
    ];
    return items;
  }, [
    onCopyEmail,
    onDownloadResume,
    onJumpSection,
    onOpenResume,
    onReturnWelcome,
    onSelectProject,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setQuery('');
      dialog.showModal();
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss when native closedby="any" is missing
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let downOut = false;
    const onDown = (e: PointerEvent) => {
      downOut = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (downOut && outside(e)) dialog.close();
      downOut = false;
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const executeItem = (item: CommandItem) => {
    dialogRef.current?.close();
    onClose();
    window.setTimeout(() => item.run(), 30);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      e.preventDefault();
      executeItem(filtered[activeIdx]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="editorial-dialog cmd-dialog no-print"
      aria-labelledby="cmd-palette-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="cmd-head">
        <h1 id="cmd-palette-title" className="visually-hidden">
          Quick portfolio search
        </h1>
        <label htmlFor="cmd-search-input" className="visually-hidden">
          Search projects, skills, experience, or quick actions
        </label>
        <input
          ref={inputRef}
          id="cmd-search-input"
          type="text"
          className="cmd-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search skills (Python, SQL, Power BI), projects, or actions..."
          autoComplete="off"
        />
        <button
          type="button"
          className="icon-btn"
          aria-label="Close quick search"
          onClick={() => dialogRef.current?.close()}
        >
          <CloseIcon />
        </button>
      </div>

      <div className="cmd-list" role="listbox" aria-label="Search results">
        {filtered.length === 0 ? (
          <p className="cmd-empty">
            No matching items for &ldquo;{query}&rdquo;. Try searching &ldquo;Python&rdquo;, &ldquo;CPI&rdquo;, &ldquo;SAS&rdquo;, or &ldquo;Resume&rdquo;.
          </p>
        ) : (
          filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={idx === activeIdx}
              className={`cmd-item ${idx === activeIdx ? 'cmd-item-active' : ''}`}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => executeItem(item)}
            >
              <span className="cmd-item-text">
                <span className="cmd-item-group">{item.group}</span>
                <span className="cmd-item-title">{item.title}</span>
                <span className="cmd-item-sub">{item.subtitle}</span>
              </span>
              <ArrowRightIcon />
            </button>
          ))
        )}
      </div>

      <div className="cmd-footer">
        <span>Navigate with ↑ ↓ · Enter to open · Esc to close</span>
        <span>Ctrl / Cmd + K</span>
      </div>
    </dialog>
  );
};
