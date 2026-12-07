import React, { useEffect, useRef } from 'react';

type DepthTier = 'far' | 'mid' | 'near';

interface ScatteredFlowerSpec {
  id: string;
  src: string;
  slotClass: string;
  depth: DepthTier;
  speedY: number;
  speedX: number;
  baseRot: number;
  rotSweep: number;
  scaleBase: number;
  mirror?: boolean;
  isButterfly?: boolean;
  phase: number;
}

/**
 * Dreamy Whimsical Oatside-Style 3-Plane Scattered Scroll Parallax featuring the user's
 * curated botanical collection: Cascading Bougainvillea Vine, Painted Stargazer Lily,
 * Pastel Lily Cluster, Deep Velvet Wine Lily, Blush Star Lily, Dancing Iceland Poppies,
 * Blush Calla Lily Spire, Pastel Garden Bouquet, and 3D Paper Butterflies.
 */
const LANDING_SCATTERED_BLOOMS: ScatteredFlowerSpec[] = [
  {
    id: 'scatter-1-vine',
    src: '/flowers/vine-bougainvillea.png',
    slotClass: 'scatter-bloom-1 scatter-tall-vine',
    depth: 'near',
    speedY: -0.46,
    speedX: -0.05,
    baseRot: 3,
    rotSweep: 10,
    scaleBase: 1.0,
    phase: 0.2,
  },
  {
    id: 'scatter-2-pastel-lily',
    src: '/flowers/lily-pastel-trio.png',
    slotClass: 'scatter-bloom-2',
    depth: 'far',
    speedY: 0.22,
    speedX: 0.04,
    baseRot: -14,
    rotSweep: -12,
    scaleBase: 0.96,
    phase: 1.1,
  },
  {
    id: 'scatter-3-butterfly',
    src: '/flowers/paper-butterfly.png',
    slotClass: 'scatter-bloom-3',
    depth: 'mid',
    speedY: -0.44,
    speedX: 0.08,
    baseRot: 12,
    rotSweep: -20,
    scaleBase: 0.88,
    isButterfly: true,
    phase: 2.0,
  },
  {
    id: 'scatter-4-stargazer',
    src: '/flowers/lily-stargazer.png',
    slotClass: 'scatter-bloom-4',
    depth: 'near',
    speedY: 0.54,
    speedX: -0.07,
    baseRot: 14,
    rotSweep: -22,
    scaleBase: 1.0,
    phase: 2.8,
  },
  {
    id: 'scatter-5-blush-star',
    src: '/flowers/lily-blush-star.png',
    slotClass: 'scatter-bloom-5',
    depth: 'far',
    speedY: -0.22,
    speedX: -0.05,
    baseRot: -8,
    rotSweep: 14,
    scaleBase: 0.94,
    mirror: true,
    phase: 3.6,
  },
  {
    id: 'scatter-6-calla',
    src: '/flowers/calla-spire.png',
    slotClass: 'scatter-bloom-6 scatter-tall-spire',
    depth: 'near',
    speedY: -0.58,
    speedX: 0.07,
    baseRot: -8,
    rotSweep: 14,
    scaleBase: 1.02,
    phase: 4.3,
  },
  {
    id: 'scatter-7-wine-lily',
    src: '/flowers/lily-velvet-wine.png',
    slotClass: 'scatter-bloom-7',
    depth: 'mid',
    speedY: 0.44,
    speedX: -0.06,
    baseRot: 12,
    rotSweep: -18,
    scaleBase: 0.98,
    phase: 5.1,
  },
  {
    id: 'scatter-8-butterfly',
    src: '/flowers/paper-butterfly.png',
    slotClass: 'scatter-bloom-8',
    depth: 'mid',
    speedY: 0.34,
    speedX: 0.07,
    baseRot: -14,
    rotSweep: 18,
    scaleBase: 0.82,
    mirror: true,
    isButterfly: true,
    phase: 0.7,
  },
  {
    id: 'scatter-9-poppies',
    src: '/flowers/poppies-dancing.png',
    slotClass: 'scatter-bloom-9 scatter-tall-spire',
    depth: 'near',
    speedY: -0.58,
    speedX: -0.07,
    baseRot: -8,
    rotSweep: 16,
    scaleBase: 1.0,
    phase: 1.8,
  },
  {
    id: 'scatter-10-stargazer-mid',
    src: '/flowers/lily-stargazer.png',
    slotClass: 'scatter-bloom-10',
    depth: 'mid',
    speedY: 0.42,
    speedX: 0.06,
    baseRot: -10,
    rotSweep: 18,
    scaleBase: 0.98,
    mirror: true,
    phase: 2.9,
  },
  {
    id: 'scatter-11-bouquet-far',
    src: '/flowers/bouquet-whimsical.png',
    slotClass: 'scatter-bloom-11',
    depth: 'far',
    speedY: 0.2,
    speedX: 0.04,
    baseRot: -8,
    rotSweep: 12,
    scaleBase: 0.95,
    phase: 4.0,
  },
  {
    id: 'scatter-12-star-mid',
    src: '/flowers/lily-blush-star.png',
    slotClass: 'scatter-bloom-12',
    depth: 'mid',
    speedY: -0.44,
    speedX: -0.07,
    baseRot: 12,
    rotSweep: -18,
    scaleBase: 1.0,
    mirror: true,
    phase: 5.4,
  },
];

interface MoverState {
  y: number;
  x: number;
  rot: number;
  initialized: boolean;
}

export const CornerParallaxFlowers: React.FC<{ variant?: 'landing' | 'welcome' }> = ({
  variant = 'landing',
}) => {
  const anchorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const moverRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

    if (variant === 'welcome') {
      let tx = 0;
      let ty = 0;
      let cx = 0;
      let cy = 0;
      let rafId = 0;

      const onMove = (e: PointerEvent) => {
        tx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
        ty = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      };

      const welcomeSpecs = [
        { mx: -20, my: -14, baseRot: -12, phase: 0.3, mirror: false, flutter: false },
        { mx: -14, my: 12, baseRot: 2, phase: 3.1, mirror: false, flutter: false },
      ];

      const tick = (now: number) => {
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;
        const t = now * 0.0008;

        welcomeSpecs.forEach((s, idx) => {
          const el = moverRefs.current[idx];
          if (!el) return;
          const dx = Math.cos(t * 0.8 + s.phase) * (s.flutter ? 10 : 6) + cx * s.mx;
          const dy = Math.sin(t + s.phase) * (s.flutter ? 12 : 8) + cy * s.my;
          const rot = s.baseRot + Math.sin(t * (s.flutter ? 1.8 : 0.85) + s.phase) * (s.flutter ? 7 : 3.5) + cx * 5;
          const flipX = s.mirror ? -1 : 1;
          el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scaleX(${flipX})`;
        });

        rafId = window.requestAnimationFrame(tick);
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      rafId = window.requestAnimationFrame(tick);
      return () => {
        window.removeEventListener('pointermove', onMove);
        window.cancelAnimationFrame(rafId);
      };
    }

    const states: MoverState[] = LANDING_SCATTERED_BLOOMS.map(() => ({
      y: 0,
      x: 0,
      rot: 0,
      initialized: false,
    }));

    let prevScrollY = window.scrollY;
    let smoothedVel = 0;
    let ptrTx = 0;
    let ptrTy = 0;
    let ptrX = 0;
    let ptrY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      ptrTx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      ptrTy = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const tick = (now: number) => {
      const vh = window.innerHeight || 850;
      const vw = window.innerWidth || 1280;
      const isCompact = vw <= 900;
      const travelScale = isCompact ? 0.55 : 1;

      const currentScrollY = window.scrollY;
      const instantVel = Math.max(-50, Math.min(50, currentScrollY - prevScrollY));
      prevScrollY = currentScrollY;
      smoothedVel += (instantVel - smoothedVel) * 0.14;

      ptrX += (ptrTx - ptrX) * 0.06;
      ptrY += (ptrTy - ptrY) * 0.06;
      const t = now * 0.00085;

      for (let idx = 0; idx < LANDING_SCATTERED_BLOOMS.length; idx++) {
        const spec = LANDING_SCATTERED_BLOOMS[idx];
        const anchor = anchorRefs.current[idx];
        const mover = moverRefs.current[idx];
        if (!anchor || !mover) continue;

        const st = states[idx];
        const rect = anchor.getBoundingClientRect();
        if (st.initialized && (rect.bottom < -vh * 1.25 || rect.top > vh * 2.25)) continue;

        const distFromCenter = rect.top + rect.height * 0.5 - vh * 0.5;
        const clampedDist = Math.max(-vh * 1.15, Math.min(vh * 1.15, distFromCenter));
        const normPos = clampedDist / vh;

        const depthFactor = spec.depth === 'near' ? 1 : spec.depth === 'mid' ? 0.62 : 0.32;
        const flutterBoost = spec.isButterfly ? 1.8 : 1;
        const breatheY = Math.sin(t * flutterBoost + spec.phase) * (6.5 * depthFactor);
        const breatheX = Math.cos(t * 0.82 * flutterBoost + spec.phase) * (5 * depthFactor);
        const breatheRot = Math.sin(t * 0.78 * flutterBoost + spec.phase) * (spec.isButterfly ? 6.5 : 2.8 * depthFactor);

        const pointerAmp = isCompact ? 0 : spec.depth === 'near' ? 22 : spec.depth === 'mid' ? 14 : 7;
        const velLean = smoothedVel * (spec.depth === 'near' ? 0.2 : spec.depth === 'mid' ? 0.12 : 0.05);

        const targetY = clampedDist * spec.speedY * travelScale + breatheY + ptrY * pointerAmp;
        const targetX = clampedDist * spec.speedX * travelScale + breatheX + ptrX * pointerAmp;
        const targetRot =
          spec.baseRot + normPos * spec.rotSweep * travelScale + breatheRot + velLean;

        if (!st.initialized) {
          st.y = targetY;
          st.x = targetX;
          st.rot = targetRot;
          st.initialized = true;
        } else {
          st.y += (targetY - st.y) * 0.14;
          st.x += (targetX - st.x) * 0.14;
          st.rot += (targetRot - st.rot) * 0.12;
        }

        const centerProximity = Math.max(0, 1 - Math.abs(normPos));
        const scale = spec.scaleBase * (0.94 + centerProximity * 0.1);
        const flipX = spec.mirror ? -1 : 1;
        const wingScale = spec.isButterfly ? 0.88 + 0.12 * Math.sin(t * 5.2 + spec.phase) : 1;

        mover.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0) rotate(${st.rot.toFixed(2)}deg) scale(${(scale * flipX * wingScale).toFixed(3)}, ${scale.toFixed(3)})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [variant]);

  if (variant === 'welcome') {
    return (
      <div className="scatter-flowers-layer scatter-flowers-welcome no-print" aria-hidden="true">
        <div className="scatter-anchor scatter-welcome-tl">
          <div ref={(el) => { moverRefs.current[0] = el; }} className="scatter-mover scatter-depth-far">
            <img src="/flowers/lily-pastel-trio.png" alt="" className="scatter-flower-img" decoding="async" />
          </div>
        </div>
        <div className="scatter-anchor scatter-welcome-vine-tr">
          <div ref={(el) => { moverRefs.current[1] = el; }} className="scatter-mover scatter-depth-mid">
            <img src="/flowers/vine-bougainvillea.png" alt="" className="scatter-flower-img" decoding="async" />
          </div>
        </div>
        {/* Whisper-soft backlit sunlit meadow rising subtly along the Welcome bottom horizon */}
        <div className="welcome-meadow-horizon">
          <img src="/flowers/meadow-border.png" alt="" className="welcome-meadow-img" decoding="async" />
        </div>
      </div>
    );
  }

  return (
    <div className="scatter-flowers-layer no-print" aria-hidden="true">
      {LANDING_SCATTERED_BLOOMS.map((spec, idx) => (
        <div
          key={spec.id}
          ref={(el) => {
            anchorRefs.current[idx] = el;
          }}
          className={`scatter-anchor ${spec.slotClass} scatter-tier-${spec.depth}`}
          data-parallax-depth={spec.depth}
        >
          <div
            ref={(el) => {
              moverRefs.current[idx] = el;
            }}
            className={`scatter-mover scatter-depth-${spec.depth}`}
          >
            <img
              src={spec.src}
              alt=""
              className="scatter-flower-img"
              loading={idx < 3 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </div>
        </div>
      ))}
    </div>
  );
};
