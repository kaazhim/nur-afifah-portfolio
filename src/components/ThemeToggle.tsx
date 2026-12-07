import React, { useEffect } from 'react';
import { MoonIcon, SunIcon } from './Icons';

type Scheme = 'light' | 'dark';

function getSystemScheme(): Scheme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme(): Scheme | null {
  try {
    const val = localStorage.getItem('color-scheme');
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function applySchemeToMeta(scheme: Scheme | null): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', scheme ?? 'light dark');
  }
}

/**
 * Two-state theme toggle following Google Chrome modern-web-guidance (dark-mode-toggle):
 * - Computes target as the opposite of the currently rendered scheme.
 * - Removes localStorage override when returning to system preference instead of pinning it.
 * - Syncs across tabs via window storage events.
 * - Keeps both action icons & visually hidden labels in DOM so CSS stays in sync with OS changes.
 */
export const ThemeToggle: React.FC = () => {
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'color-scheme') {
        const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
        applySchemeToMeta(next);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleToggle = () => {
    const systemScheme = getSystemScheme();
    const currentRendered: Scheme = getStoredScheme() ?? systemScheme;
    const target: Scheme = currentRendered === 'dark' ? 'light' : 'dark';

    if (target === systemScheme) {
      try {
        localStorage.removeItem('color-scheme');
      } catch {
        // Ignore blocked storage; still update document color-scheme
      }
      applySchemeToMeta(null);
    } else {
      try {
        localStorage.setItem('color-scheme', target);
      } catch {
        // Ignore blocked storage; still apply visually
      }
      applySchemeToMeta(target);
    }
  };

  return (
    <button type="button" className="icon-btn k-icon-trigger" onClick={handleToggle}>
      <span className="theme-action-to-dark">
        <MoonIcon />
        <span className="visually-hidden">Switch to dark theme</span>
      </span>
      <span className="theme-action-to-light">
        <SunIcon />
        <span className="visually-hidden">Switch to light theme</span>
      </span>
    </button>
  );
};
