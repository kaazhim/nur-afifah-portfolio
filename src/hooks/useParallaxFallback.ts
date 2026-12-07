import { useEffect } from 'react';

/**
 * Progressive-enhancement parallax fallback for browsers lacking native CSS Scroll-Driven Animations
 * (notably macOS Safari & Firefox).
 * - Only activates when `(animation-timeline: view())` and `(animation-range: entry)` are unsupported.
 * - Honors `prefers-reduced-motion: no-preference`.
 * - Animates exclusively GPU-composited `transform: translate3d(...)` with gentle frame smoothing.
 */
export function useParallaxFallback(enabled: boolean): void {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    if (!prefersMotion) return;

    const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
    if (supportsViewTimeline) return;

    const tracked = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
    if (tracked.length === 0) return;

    const currentOffsets = new WeakMap<HTMLElement, number>();
    const activeSet = new Set<HTMLElement>();
    let rafId = 0;

    const tick = () => {
      const vh = window.innerHeight || 1;
      let needsAnotherFrame = false;

      for (const el of activeSet) {
        const rect = el.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
        const centered = progress - 0.5;
        const speed = Number(el.dataset.parallaxSpeed ?? '24');
        const scale = el.dataset.parallaxScale ?? '1';
        const targetOffset = centered * speed * 2;
        const prev = currentOffsets.get(el) ?? targetOffset;
        const next = prev + (targetOffset - prev) * 0.16;
        currentOffsets.set(el, next);

        if (Math.abs(targetOffset - next) > 0.15) {
          needsAnotherFrame = true;
        }

        el.style.transform =
          scale !== '1'
            ? `translate3d(0, ${next.toFixed(2)}px, 0) scale(${scale})`
            : `translate3d(0, ${next.toFixed(2)}px, 0)`;
      }

      if (needsAnotherFrame) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleUpdate = () => {
      if (!rafId && activeSet.size > 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            activeSet.add(target);
          } else {
            activeSet.delete(target);
          }
        }
        scheduleUpdate();
      },
      { threshold: 0 }
    );

    tracked.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);
}
