import React, { useEffect, useState } from 'react';

interface FloatingNavDockProps {
  onOpenSearch: () => void;
}

const SECTION_META = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'live-studio', label: 'Live Studio' },
  { id: 'approach', label: 'Approach' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const FloatingNavDock: React.FC<FloatingNavDockProps> = ({ onOpenSearch }) => {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
    );

    SECTION_META.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const currentLabel = SECTION_META.find((s) => s.id === activeId)?.label ?? 'Overview';

  return (
    <aside
      className="floating-dock no-print"
      data-visible={visible ? 'true' : 'false'}
      aria-label="Quick section jump dock"
    >
      <span className="dock-active-label">{currentLabel}</span>

      <div className="dock-dots" role="group" aria-label="Jump to section">
        {SECTION_META.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className={`dock-dot ${activeId === sec.id ? 'dock-dot-active' : ''}`}
            aria-label={`Jump to ${sec.label}`}
            aria-current={activeId === sec.id ? 'location' : undefined}
          />
        ))}
      </div>

      <button type="button" className="dock-action" onClick={onOpenSearch}>
        Search
      </button>

      <button
        type="button"
        className="dock-action"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Top
      </button>
    </aside>
  );
};
