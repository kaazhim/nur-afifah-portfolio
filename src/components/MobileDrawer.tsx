import React, { useCallback, useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolioData';
import { ArrowRightIcon, CheckIcon, CloseIcon, CopyIcon, DocumentIcon } from './Icons';
import { LinkedInLogo } from './SkillLogos';
import { ThemeToggle } from './ThemeToggle';

export interface DrawerNavItem {
  label: string;
  href: string;
}

interface MobileDrawerProps {
  id: string;
  navItems: DrawerNavItem[];
  onOpenChange: (open: boolean) => void;
  onReturnWelcome: () => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  triggerOpenRef: React.MutableRefObject<(() => void) | null>;
}

/**
 * 2026 Native Mobile Navigation Drawer following Google Chrome modern-web-guidance (navigation-drawer):
 * - Top-layer modal <dialog> with horizontal CSS Scroll Snap for native finger-swipe dismissal.
 * - Scroll-driven backdrop opacity via scroll-timeline + @property (with JS fallback).
 * - scroll-initial-target: nearest (with two-rAF jump-scroll fallback for Safari/Firefox).
 * - IntersectionObserver on the sheet as the single source of truth for open/closed state.
 */
export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  id,
  navItems,
  onOpenChange,
  onReturnWelcome,
  onOpenResume,
  onCopyEmail,
  emailCopied,
  triggerOpenRef,
}) => {
  const drawerRef = useRef<HTMLDialogElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLElement | null>(null);
  const pendingActionRef = useRef<(() => void) | null>(null);

  const openDrawer = useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller || drawer.open) return;

    drawer.showModal();

    // Fallback when `scroll-initial-target: nearest` is not natively supported (Safari/Firefox)
    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      // Two animation frames required so the jump-scroll commits before smooth scrolling in
      await new Promise<void>((resolve) => {
        window.requestAnimationFrame(() => window.requestAnimationFrame(() => resolve()));
      });
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }, []);

  const closeDrawer = useCallback((afterClose?: () => void) => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller || !drawer.open) {
      afterClose?.();
      return;
    }

    if (afterClose) {
      pendingActionRef.current = afterClose;
    }

    // Slide back to the off-screen snap stop; IntersectionObserver closes the dialog once gone
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }, []);

  // Expose open trigger cleanly to parent hamburger button
  useEffect(() => {
    triggerOpenRef.current = () => {
      void openDrawer();
    };
    return () => {
      triggerOpenRef.current = null;
    };
  }, [openDrawer, triggerOpenRef]);

  // IntersectionObserver + fallback backdrop opacity sync + Escape & backdrop click handlers
  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;

        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          onOpenChange(false);
          const pending = pendingActionRef.current;
          pendingActionRef.current = null;
          if (pending) pending();
        } else if (entry.intersectionRatio >= 0.99 && drawer.open) {
          onOpenChange(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );

    observer.observe(sheet);

    // Fallback backdrop opacity when CSS scroll-driven animations are unsupported
    const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');
    const onFallbackScroll = () => {
      const sheetW = sheet.offsetWidth || 1;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheetW));
      drawer.style.setProperty('--drawer-backdrop', String(ratio));
    };
    if (!supportsScrollTimeline) {
      scroller.addEventListener('scroll', onFallbackScroll, { passive: true });
    }

    // Tap on dimmed area outside the sheet slides drawer shut smoothly
    const onDrawerClick = (event: MouseEvent) => {
      if (!sheet.contains(event.target as Node)) {
        closeDrawer();
      }
    };

    // Intercept Escape to play smooth slide-out instead of abrupt instant close
    const onDrawerCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    };

    const onNativeClose = () => {
      onOpenChange(false);
    };

    drawer.addEventListener('click', onDrawerClick);
    drawer.addEventListener('cancel', onDrawerCancel);
    drawer.addEventListener('close', onNativeClose);

    return () => {
      observer.disconnect();
      if (!supportsScrollTimeline) {
        scroller.removeEventListener('scroll', onFallbackScroll);
      }
      drawer.removeEventListener('click', onDrawerClick);
      drawer.removeEventListener('cancel', onDrawerCancel);
      drawer.removeEventListener('close', onNativeClose);
    };
  }, [closeDrawer, onOpenChange]);

  const handleNavigateSection = (href: string) => {
    closeDrawer(() => {
      const target = document.querySelector<HTMLElement>(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  };

  return (
    <dialog ref={drawerRef} className="Drawer no-print" id={id} aria-label="Navigation drawer">
      <div ref={scrollerRef} className="Drawer-scroller">
        <nav ref={sheetRef} className="Drawer-sheet" aria-label="Mobile navigation">
          <div className="Drawer-head">
            <div className="Drawer-brand">
              <span className="Drawer-brand-name">{PROFILE.displayName}</span>
              <span className="brand-leaf" aria-hidden="true" />
            </div>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close navigation menu"
              autoFocus
              onClick={() => closeDrawer()}
            >
              <CloseIcon />
            </button>
          </div>

          <div className="Drawer-body">
            <p className="Drawer-availability">
              <span className="status-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </p>

            <ul className="Drawer-list" role="list">
              <li>
                <button
                  type="button"
                  className="Drawer-link k-icon-trigger"
                  onClick={() => closeDrawer(onReturnWelcome)}
                >
                  <span>Welcome</span>
                  <ArrowRightIcon />
                </button>
              </li>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="Drawer-link k-icon-trigger"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigateSection(item.href);
                    }}
                  >
                    <span>{item.label}</span>
                    <ArrowRightIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="Drawer-footer">
            <div className="Drawer-footer-actions">
              <button
                type="button"
                className="btn btn-primary k-icon-trigger"
                style={{ width: '100%' }}
                onClick={() => closeDrawer(onOpenResume)}
              >
                <DocumentIcon />
                <span>View resume</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary k-icon-trigger"
                style={{ width: '100%' }}
                onClick={onCopyEmail}
              >
                {emailCopied ? <CheckIcon /> : <CopyIcon />}
                <span>{emailCopied ? 'Email copied' : 'Copy email'}</span>
              </button>
            </div>

            <div className="Drawer-footer-meta">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="Drawer-linkedin"
              >
                <LinkedInLogo />
                <span>LinkedIn</span>
              </a>
              <ThemeToggle />
            </div>

            <p className="Drawer-swipe-hint">Swipe left or tap outside to close</p>
          </div>
        </nav>
      </div>
    </dialog>
  );
};
