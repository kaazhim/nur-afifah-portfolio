import React, { useEffect, useRef, useState } from 'react';

export type FlowerSpecimen = 'garden' | 'stargazer' | 'wine' | 'poppies';

interface SpeciesMeta {
  id: 'stargazer' | 'pastel' | 'wine' | 'poppies' | 'star';
  src: string;
}

type ButterflySpeciesId =
  | 'rajah-brooke'
  | 'blue-morpho'
  | 'monarch'
  | 'ruby-swallowtail'
  | 'tiger-swallowtail';

interface ButterflyAssetMeta {
  id: ButterflySpeciesId;
  name: string;
  src: string;
  /** Fraction of sprite width occupied by thorax/abdomen on each side of centerline */
  bodyHalfFrac: number;
}

interface BotanicalSlot {
  species: SpeciesMeta['id'];
  nx: number;
  ny: number;
  size: number;
  baseRot: number;
  depth: number;
  phase: number;
  alpha: number;
  mirror?: boolean;
}

interface RealisticButterflyFlight {
  species: ButterflySpeciesId;
  centerX: number;
  centerY: number;
  ampX: number;
  ampY: number;
  freqX: number;
  freqY: number;
  harmonicX: number;
  harmonicY: number;
  phase: number;
  wingspanPx: number;
  flapSpeed: number;
  glideRate: number;
  altitude: number;
}

const SPECIES_ASSETS: SpeciesMeta[] = [
  { id: 'stargazer', src: '/flowers/lily-stargazer.png' },
  { id: 'pastel', src: '/flowers/lily-pastel-trio.png' },
  { id: 'wine', src: '/flowers/lily-velvet-wine.png' },
  { id: 'poppies', src: '/flowers/poppies-dancing.png' },
  { id: 'star', src: '/flowers/lily-blush-star.png' },
];

const BUTTERFLY_SPECIES_ASSETS: ButterflyAssetMeta[] = [
  {
    id: 'blue-morpho',
    name: 'Blue Morpho',
    src: '/butterflies/blue-morpho.png',
    bodyHalfFrac: 0.048,
  },
  {
    id: 'monarch',
    name: 'Monarch',
    src: '/butterflies/monarch.png',
    bodyHalfFrac: 0.052,
  },
  {
    id: 'rajah-brooke',
    name: "Malaysian Rajah Brooke's Birdwing",
    src: '/butterflies/rajah-brooke.png',
    bodyHalfFrac: 0.05,
  },
  {
    id: 'ruby-swallowtail',
    name: 'Ruby-Blush Swallowtail',
    src: '/butterflies/ruby-swallowtail.png',
    bodyHalfFrac: 0.052,
  },
  {
    id: 'tiger-swallowtail',
    name: 'Eastern Tiger Swallowtail',
    src: '/butterflies/tiger-swallowtail.png',
    bodyHalfFrac: 0.05,
  },
];

const SPECIMEN_OPTIONS: { id: FlowerSpecimen; label: string }[] = [
  { id: 'garden', label: 'Garden' },
  { id: 'stargazer', label: 'Stargazer' },
  { id: 'wine', label: 'Velvet Lily' },
  { id: 'poppies', label: 'Poppies' },
];

const WELCOME_GARDEN_SLOTS: BotanicalSlot[] = [
  { species: 'poppies', nx: 0.72, ny: 0.44, size: 0.66, baseRot: 8, depth: 0.62, phase: 0.4, alpha: 0.94 },
  { species: 'pastel', nx: 0.28, ny: 0.36, size: 0.5, baseRot: -12, depth: 0.7, phase: 1.8, alpha: 0.95 },
  { species: 'wine', nx: 0.33, ny: 0.68, size: 0.48, baseRot: -8, depth: 0.84, phase: 3.1, alpha: 0.97 },
  { species: 'stargazer', nx: 0.54, ny: 0.52, size: 0.6, baseRot: -5, depth: 1.0, phase: 0.0, alpha: 0.99 },
];

const AMBIENT_GARDEN_SLOTS: BotanicalSlot[] = [
  { species: 'pastel', nx: 0.2, ny: 0.52, size: 0.72, baseRot: -10, depth: 0.72, phase: 0.6, alpha: 0.96 },
  { species: 'wine', nx: 0.39, ny: 0.54, size: 0.68, baseRot: 8, depth: 0.86, phase: 1.9, alpha: 0.97 },
  { species: 'stargazer', nx: 0.58, ny: 0.5, size: 0.8, baseRot: -5, depth: 1.0, phase: 0.0, alpha: 0.99 },
  { species: 'poppies', nx: 0.8, ny: 0.5, size: 0.82, baseRot: 7, depth: 0.78, phase: 3.2, alpha: 0.95 },
];

/**
 * Four distinct real photographic butterfly species fluttering naturally around the Welcome blooms
 * (a 5th real species — Eastern Tiger Swallowtail — glides in the bottom-left corner parallax layer).
 */
const WELCOME_BUTTERFLIES: RealisticButterflyFlight[] = [
  {
    species: 'blue-morpho',
    centerX: 0.33,
    centerY: 0.22,
    ampX: 0.14,
    ampY: 0.08,
    freqX: 0.34,
    freqY: 0.56,
    harmonicX: 0.14,
    harmonicY: 0.19,
    phase: 0.5,
    wingspanPx: 74,
    flapSpeed: 6.4,
    glideRate: 0.55,
    altitude: 1.15,
  },
  {
    species: 'rajah-brooke',
    centerX: 0.73,
    centerY: 0.23,
    ampX: 0.13,
    ampY: 0.085,
    freqX: 0.26,
    freqY: 0.42,
    harmonicX: 0.11,
    harmonicY: 0.16,
    phase: 2.4,
    wingspanPx: 82,
    flapSpeed: 5.1,
    glideRate: 0.48,
    altitude: 1.3,
  },
  {
    species: 'monarch',
    centerX: 0.71,
    centerY: 0.74,
    ampX: 0.13,
    ampY: 0.085,
    freqX: 0.31,
    freqY: 0.49,
    harmonicX: 0.15,
    harmonicY: 0.13,
    phase: 4.1,
    wingspanPx: 68,
    flapSpeed: 5.8,
    glideRate: 0.62,
    altitude: 0.95,
  },
  {
    species: 'ruby-swallowtail',
    centerX: 0.26,
    centerY: 0.72,
    ampX: 0.11,
    ampY: 0.09,
    freqX: 0.29,
    freqY: 0.46,
    harmonicX: 0.12,
    harmonicY: 0.18,
    phase: 5.6,
    wingspanPx: 72,
    flapSpeed: 5.4,
    glideRate: 0.52,
    altitude: 0.85,
  },
];

const AMBIENT_BUTTERFLIES: RealisticButterflyFlight[] = [
  {
    species: 'blue-morpho',
    centerX: 0.34,
    centerY: 0.26,
    ampX: 0.11,
    ampY: 0.12,
    freqX: 0.34,
    freqY: 0.56,
    harmonicX: 0.14,
    harmonicY: 0.18,
    phase: 0.6,
    wingspanPx: 72,
    flapSpeed: 6.2,
    glideRate: 0.55,
    altitude: 1.1,
  },
  {
    species: 'monarch',
    centerX: 0.66,
    centerY: 0.3,
    ampX: 0.12,
    ampY: 0.13,
    freqX: 0.3,
    freqY: 0.48,
    harmonicX: 0.12,
    harmonicY: 0.14,
    phase: 2.7,
    wingspanPx: 66,
    flapSpeed: 5.7,
    glideRate: 0.6,
    altitude: 1.0,
  },
  {
    species: 'rajah-brooke',
    centerX: 0.18,
    centerY: 0.64,
    ampX: 0.09,
    ampY: 0.1,
    freqX: 0.26,
    freqY: 0.42,
    harmonicX: 0.11,
    harmonicY: 0.15,
    phase: 4.5,
    wingspanPx: 78,
    flapSpeed: 5.0,
    glideRate: 0.48,
    altitude: 1.2,
  },
];

function getEffectiveDarkMode(): boolean {
  if (typeof document === 'undefined') return false;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const content = meta?.getAttribute('content') ?? 'light dark';
  if (content === 'dark') return true;
  if (content === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Pre-bakes a lightweight darkened alpha silhouette once per loaded butterfly PNG so
 * cast shadows render at silky 60 FPS without expensive per-frame canvas filters on Safari.
 */
function createShadowSprite(img: HTMLImageElement): HTMLCanvasElement {
  const maxDim = 128;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const sw = Math.max(24, Math.round(img.naturalWidth * scale));
  const sh = Math.max(24, Math.round(img.naturalHeight * scale));
  const cv = document.createElement('canvas');
  cv.width = sw;
  cv.height = sh;
  const sctx = cv.getContext('2d');
  if (sctx) {
    sctx.drawImage(img, 0, 0, sw, sh);
    sctx.globalCompositeOperation = 'source-in';
    sctx.fillStyle = '#181E1A';
    sctx.fillRect(0, 0, sw, sh);
  }
  return cv;
}

/**
 * Renders a real photographic butterfly sprite with anatomical 3-part 3D wing flapping:
 * - Left wing & right wing hinge independently off the thorax edge with foreshortening + perspective tilt
 * - Center head, thorax, and abdomen stay un-squashed and solid
 * - Soft altitude-responsive cast shadow grounds the butterfly naturally above the blooms
 */
function drawRealisticSpeciesButterfly(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  shadowImg: HTMLCanvasElement | undefined,
  bodyHalfFrac: number,
  x: number,
  y: number,
  headingRad: number,
  wingspan: number,
  leftFlapAngle: number,
  rightFlapAngle: number,
  altitude: number,
  darkMode: boolean
) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return;

  const drawW = wingspan;
  const drawH = (wingspan * ih) / iw;
  const bodyDrawHalf = drawW * bodyHalfFrac;
  const wingDrawW = drawW * 0.5 - bodyDrawHalf;
  const overlapSrc = 2;
  const overlapDraw = (overlapSrc / iw) * drawW;

  // Natural cosine foreshortening (0.16 fully raised upstroke .. 1.0 flat open wings)
  const leftCos = Math.max(0.16, Math.cos(leftFlapAngle));
  const rightCos = Math.max(0.16, Math.cos(rightFlapAngle));
  // Subtle forward/backward 3D perspective wing-sweep as wings lift upward
  const leftSkew = Math.sin(leftFlapAngle) * 0.16;
  const rightSkew = Math.sin(rightFlapAngle) * 0.16;

  // Lift bounce: subtle altitude rise on each downstroke
  const avgLift = (1 - (leftCos + rightCos) * 0.5) * 4.5;
  const shadowOffsetX = (7 + avgLift * 0.7) * altitude;
  const shadowOffsetY = (11 + avgLift * 1.1) * altitude;

  const renderHingedSprite = (
    source: CanvasImageSource,
    srcWTotal: number,
    srcHTotal: number,
    alpha: number
  ) => {
    const sHalf = srcWTotal * 0.5;
    const sBodyHalf = srcWTotal * bodyHalfFrac;
    const sWingW = sHalf - sBodyHalf;
    const sOverlap = Math.max(1, (overlapSrc / iw) * srcWTotal);

    ctx.globalAlpha = alpha;

    // 1. Left photographic wing hinged smoothly along -bodyDrawHalf
    ctx.save();
    ctx.translate(-bodyDrawHalf, 0);
    ctx.transform(leftCos, -leftSkew, 0, 1, 0, 0);
    ctx.drawImage(
      source,
      0,
      0,
      sWingW + sOverlap,
      srcHTotal,
      -wingDrawW,
      -drawH * 0.5,
      wingDrawW + overlapDraw,
      drawH
    );
    ctx.restore();

    // 2. Right photographic wing hinged smoothly along +bodyDrawHalf
    ctx.save();
    ctx.translate(bodyDrawHalf, 0);
    ctx.transform(rightCos, rightSkew, 0, 1, 0, 0);
    ctx.drawImage(
      source,
      sHalf + sBodyHalf - sOverlap,
      0,
      sWingW + sOverlap,
      srcHTotal,
      -overlapDraw,
      -drawH * 0.5,
      wingDrawW + overlapDraw,
      drawH
    );
    ctx.restore();

    // 3. Center thorax + head + abdomen strip (never squashed during wingbeats)
    ctx.drawImage(
      source,
      sHalf - sBodyHalf,
      0,
      sBodyHalf * 2,
      srcHTotal,
      -bodyDrawHalf,
      -drawH * 0.5,
      bodyDrawHalf * 2,
      drawH
    );
  };

  // Soft depth shadow beneath the butterfly
  if (shadowImg) {
    ctx.save();
    ctx.translate(x + shadowOffsetX, y + shadowOffsetY);
    ctx.rotate(headingRad);
    ctx.scale(0.96, 0.96);
    renderHingedSprite(
      shadowImg,
      shadowImg.width,
      shadowImg.height,
      darkMode ? 0.34 : 0.14
    );
    ctx.restore();
  }

  // Real photorealistic butterfly body + 3D flapping wings
  ctx.save();
  ctx.translate(x, y - avgLift * 0.45);
  ctx.rotate(headingRad);
  // Subtle natural scale shimmer as wings beat down into the sunlight
  const wingDepthScale = 0.96 + ((leftCos + rightCos) * 0.5) * 0.05;
  ctx.scale(wingDepthScale, wingDepthScale);
  renderHingedSprite(img, iw, ih, darkMode ? 0.96 : 0.99);
  ctx.restore();
}

interface AsciiBouquetProps {
  variant?: 'welcome' | 'ambient';
}

/**
 * Dreamy Whimsical Botanical Garden Stage featuring the curated fine-art Stargazer Lily,
 * Pastel Lily Cluster, Velvet Wine Lily, Dancing Iceland Poppies, sweeping ink vines,
 * and live realistic multi-species 3D wing-flapping butterflies (Blue Morpho, Monarch,
 * Malaysian Rajah Brooke's Birdwing, and Ruby-Blush Swallowtail).
 */
export const AsciiBouquet: React.FC<AsciiBouquetProps> = ({ variant = 'welcome' }) => {
  const isAmbient = variant === 'ambient';
  const [specimen, setSpecimen] = useState<FlowerSpecimen>('garden');
  const [assetsReady, setAssetsReady] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imagesRef = useRef<Partial<Record<SpeciesMeta['id'], HTMLImageElement>>>({});
  const butterflyImgsRef = useRef<Partial<Record<ButterflySpeciesId, HTMLImageElement>>>({});
  const butterflyShadowsRef = useRef<Partial<Record<ButterflySpeciesId, HTMLCanvasElement>>>({});
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const visitSpotRef = useRef<{ x: number; y: number; until: number; targetIdx: number } | null>(null);
  const scrollShiftRef = useRef(0);
  const timeRef = useRef(0);

  useEffect(() => {
    let cancelled = false;

    SPECIES_ASSETS.forEach((meta) => {
      if (imagesRef.current[meta.id]) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = meta.src;
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[meta.id] = img;
        setAssetsReady((n) => n + 1);
      };
    });

    BUTTERFLY_SPECIES_ASSETS.forEach((meta) => {
      if (butterflyImgsRef.current[meta.id]) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = meta.src;
      img.onload = () => {
        if (cancelled) return;
        butterflyImgsRef.current[meta.id] = img;
        butterflyShadowsRef.current[meta.id] = createShadowSprite(img);
        setAssetsReady((n) => n + 1);
      };
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);
      pointerRef.current.tx = (e.clientX / vw - 0.5) * 2;
      pointerRef.current.ty = (e.clientY / vh - 0.5) * 2;
    };

    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      scrollShiftRef.current = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const speciesMetaById = new Map(BUTTERFLY_SPECIES_ASSETS.map((m) => [m.id, m]));
    let rafId = 0;
    let lastTs = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      timeRef.current += dt;

      const ptr = pointerRef.current;
      ptr.x += (ptr.tx - ptr.x) * 0.06;
      ptr.y += (ptr.ty - ptr.y) * 0.06;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const cssW = Math.max(260, Math.round(rect.width));
      const cssH = Math.max(240, Math.round(rect.height));

      if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
        canvas.width = Math.round(cssW * dpr);
        canvas.height = Math.round(cssH * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      const darkMode = getEffectiveDarkMode();
      const t = timeRef.current;
      const baseUnit = Math.min(cssW, cssH);
      const scrollNorm = scrollShiftRef.current;

      // Soft radial dreamy paper aura
      const haloGrad = ctx.createRadialGradient(
        cssW * 0.5,
        cssH * 0.5,
        baseUnit * 0.04,
        cssW * 0.5,
        cssH * 0.5,
        baseUnit * 0.6
      );
      if (!darkMode) {
        haloGrad.addColorStop(0, 'rgba(202, 77, 96, 0.06)');
        haloGrad.addColorStop(0.55, 'rgba(248, 198, 206, 0.08)');
        haloGrad.addColorStop(1, 'rgba(251, 232, 234, 0)');
      } else {
        haloGrad.addColorStop(0, 'rgba(227, 126, 142, 0.085)');
        haloGrad.addColorStop(0.55, 'rgba(142, 181, 154, 0.04)');
        haloGrad.addColorStop(1, 'rgba(20, 23, 21, 0)');
      }
      ctx.fillStyle = haloGrad;
      ctx.fillRect(0, 0, cssW, cssH);

      // Whimsical hand-inked botanical vine curls threading softly behind the blooms
      ctx.save();
      ctx.strokeStyle = darkMode ? 'rgba(138, 178, 148, 0.34)' : 'rgba(66, 98, 76, 0.28)';
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      const vSway = Math.sin(t * 0.85) * 6;
      if (isAmbient) {
        ctx.beginPath();
        ctx.moveTo(cssW * 0.07, cssH * 0.56 + vSway * 0.4);
        ctx.bezierCurveTo(
          cssW * 0.26,
          cssH * 0.26 - vSway,
          cssW * 0.48,
          cssH * 0.78 + vSway,
          cssW * 0.68,
          cssH * 0.34 - vSway * 0.6
        );
        ctx.bezierCurveTo(
          cssW * 0.78,
          cssH * 0.2 + vSway * 0.5,
          cssW * 0.86,
          cssH * 0.64 - vSway * 0.5,
          cssW * 0.93,
          cssH * 0.48 + vSway * 0.3
        );
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(cssW * 0.14, cssH * 0.68 + vSway * 0.4);
        ctx.bezierCurveTo(
          cssW * 0.24,
          cssH * 0.24 - vSway * 0.7,
          cssW * 0.76,
          cssH * 0.2 + vSway * 0.7,
          cssW * 0.86,
          cssH * 0.58 - vSway * 0.4
        );
        ctx.stroke();
      }
      ctx.restore();

      const slots: BotanicalSlot[] =
        specimen === 'garden'
          ? isAmbient
            ? AMBIENT_GARDEN_SLOTS
            : WELCOME_GARDEN_SLOTS
          : [
              {
                species: specimen,
                nx: 0.5,
                ny: 0.5,
                size: isAmbient ? 0.88 : 0.78,
                baseRot: -4,
                depth: 1.0,
                phase: 0,
                alpha: 0.99,
              },
            ];

      // Draw each curated botanical artwork preserving true natural aspect ratio
      slots.forEach((slot) => {
        const img = imagesRef.current[slot.species];
        if (!img || !img.naturalWidth || !img.naturalHeight) return;

        const floatY = Math.sin(t * 0.92 + slot.phase) * (6.5 * slot.depth);
        const floatX = Math.cos(t * 0.7 + slot.phase * 1.1) * (4.5 * slot.depth);
        const swayDeg = Math.sin(t * 0.75 + slot.phase) * 3.2 + ptr.x * (5 * slot.depth);
        const breatheScale = 1 + Math.sin(t * 0.82 + slot.phase * 0.7) * 0.02;

        const scrollOffsetY = isAmbient ? scrollNorm * -64 * (slot.depth - 0.35) : 0;
        const cx = slot.nx * cssW + floatX + ptr.x * (16 * slot.depth);
        const cy = slot.ny * cssH + floatY + ptr.y * (12 * slot.depth) + scrollOffsetY;

        const maxBox = slot.size * baseUnit * breatheScale;
        const ar = img.naturalWidth / img.naturalHeight;
        const drawW = ar >= 1 ? maxBox : maxBox * ar;
        const drawH = ar >= 1 ? maxBox / ar : maxBox;
        const rad = ((slot.baseRot + swayDeg) * Math.PI) / 180;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rad);
        if (slot.mirror) ctx.scale(-1, 1);

        ctx.globalAlpha = darkMode ? slot.alpha * 0.94 : slot.alpha;
        ctx.shadowColor = darkMode ? 'rgba(0, 0, 0, 0.48)' : 'rgba(34, 42, 36, 0.14)';
        ctx.shadowBlur = 24 * slot.depth;
        ctx.shadowOffsetY = 12 * slot.depth;
        ctx.drawImage(img, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
        ctx.restore();
      });

      // Live realistic multi-species butterflies with natural flap-glide rhythms & 3D wingbeats
      const butterflies = isAmbient ? AMBIENT_BUTTERFLIES : WELCOME_BUTTERFLIES;
      const responsiveScale = Math.max(0.64, Math.min(1.06, baseUnit / 430));

      butterflies.forEach((bf, bfIdx) => {
        const sprite = butterflyImgsRef.current[bf.species];
        const meta = speciesMetaById.get(bf.species);
        if (!sprite || !meta) return;

        // Multi-harmonic organic flight path (avoids robotic figure-8 loops)
        const thX = t * bf.freqX + bf.phase;
        const thY = t * bf.freqY + bf.phase * 1.28;
        const hX = t * (bf.freqX * 2.17) + bf.phase * 0.7;
        const hY = t * (bf.freqY * 1.83) + bf.phase * 1.6;

        let bx =
          (bf.centerX + Math.sin(thX) * bf.ampX + Math.cos(hX) * bf.ampX * bf.harmonicX) * cssW +
          ptr.x * 20 * bf.altitude;
        let by =
          (bf.centerY + Math.cos(thY) * bf.ampY + Math.sin(hY) * bf.ampY * bf.harmonicY) * cssH +
          ptr.y * 14 * bf.altitude +
          (isAmbient ? scrollNorm * -42 * bf.altitude : 0);

        // Analytic tangent velocity for crisp realistic heading into turns
        let vx =
          (Math.cos(thX) * bf.freqX * bf.ampX - Math.sin(hX) * (bf.freqX * 2.17) * bf.ampX * bf.harmonicX) *
          cssW;
        let vy =
          (-Math.sin(thY) * bf.freqY * bf.ampY + Math.cos(hY) * (bf.freqY * 1.83) * bf.ampY * bf.harmonicY) *
          cssH;

        let isBasking = false;
        const visit = visitSpotRef.current;
        if (visit && bfIdx === visit.targetIdx && now < visit.until) {
          const remain = (visit.until - now) / 4200;
          const pull = Math.sin(Math.min(1, remain) * Math.PI);
          const targetX = visit.x * cssW + Math.cos(t * 1.8) * 9;
          const targetY = visit.y * cssH + Math.sin(t * 1.8) * 7;
          vx = (targetX - bx) * 2.1 + vx * (1 - pull);
          vy = (targetY - by) * 2.1 + vy * (1 - pull);
          bx = bx * (1 - pull * 0.88) + targetX * (pull * 0.88);
          by = by * (1 - pull * 0.88) + targetY * (pull * 0.88);
          if (pull > 0.72) isBasking = true;
        }

        const heading = Math.atan2(vy, vx) + Math.PI * 0.5;

        // Realistic species wingbeat: alternates fluttering bursts with smooth open-wing glides
        const glideEnv = Math.sin(t * bf.glideRate + bf.phase * 1.4);
        const glideFactor = glideEnv > 0.55 ? 0.24 : 1.0;
        const speedBoost = isBasking ? 0.36 : 1.0;
        const rawBeat = Math.sin(t * bf.flapSpeed * speedBoost + bf.phase * 2.1);
        // Biased slightly toward open dorsal display so patterns & iridescence shine clearly
        const baseFlap = isBasking
          ? 0.32 + Math.abs(rawBeat) * 0.62
          : (0.14 + (0.5 + 0.5 * rawBeat) * 1.12) * glideFactor + 0.16 * (1 - glideFactor);

        // Subtle aerodynamic banking asymmetry between left and right wings in turns
        const bankBias = Math.max(-0.18, Math.min(0.18, (vx / Math.max(cssW, 1)) * 0.45));
        const leftFlap = Math.max(0.06, Math.min(1.36, baseFlap + bankBias));
        const rightFlap = Math.max(0.06, Math.min(1.36, baseFlap - bankBias));

        drawRealisticSpeciesButterfly(
          ctx,
          sprite,
          butterflyShadowsRef.current[bf.species],
          meta.bodyHalfFrac,
          bx,
          by,
          heading,
          bf.wingspanPx * responsiveScale,
          leftFlap,
          rightFlap,
          bf.altitude,
          darkMode
        );
      });

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [specimen, isAmbient, assetsReady]);

  return (
    <div
      ref={containerRef}
      className={`botanical-bg-art ${isAmbient ? 'botanical-bg-ambient' : 'botanical-bg-welcome'}`}
      aria-label="Whimsical curated botanical composition featuring Stargazer Lilies, Velvet Wine Lilies, Pastel Lilies, Dancing Iceland Poppies, and animated real butterfly species including Blue Morpho, Monarch, Malaysian Rajah Brooke's Birdwing, and Ruby-Blush Swallowtail"
    >
      <div
        className="botanical-bg-stage"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickX = (e.clientX - rect.left) / Math.max(rect.width, 1);
          const clickY = (e.clientY - rect.top) / Math.max(rect.height, 1);
          const list = isAmbient ? AMBIENT_BUTTERFLIES : WELCOME_BUTTERFLIES;
          // Invite whichever butterfly species' home territory is closest to the click
          let bestIdx = 0;
          let bestDist = Infinity;
          list.forEach((b, idx) => {
            const d = Math.hypot(b.centerX - clickX, b.centerY - clickY);
            if (d < bestDist) {
              bestDist = d;
              bestIdx = idx;
            }
          });
          visitSpotRef.current = {
            x: clickX,
            y: clickY,
            until: performance.now() + 4200,
            targetIdx: bestIdx,
          };
        }}
        title="Click anywhere to invite a butterfly closer"
      >
        <canvas ref={canvasRef} className="botanical-bg-canvas" aria-hidden="true" />
      </div>

      <div className="botanical-whisper-bar" role="group" aria-label="Botanical garden controls">
        <div className="botanical-species-pills">
          {SPECIMEN_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className="whisper-pill"
              aria-pressed={specimen === opt.id}
              onClick={() => setSpecimen(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
