import React, { useEffect, useMemo, useRef, useState } from 'react';

export type GardenMotionMode = 'visitor' | 'breathe' | 'gust';

type BloomKind = 'peony' | 'lily' | 'rose';

interface VinePoint {
  x: number;
  y: number;
}

interface LeafSpec {
  t: number; // position along stem (0..1)
  side: -1 | 1;
  size: number;
  angleOffset: number;
}

interface TendrilSpec {
  t: number;
  side: -1 | 1;
  radius: number;
  turns: number;
}

interface VineSpec {
  points: VinePoint[];
  leaves: LeafSpec[];
  tendrils: TendrilSpec[];
  bloom?: {
    kind: BloomKind;
    size: number;
    angle: number;
    perchable?: boolean;
  };
  growDelay: number; // 0..0.45
  swayPhase: number;
  swayAmp: number;
  layer: 'back' | 'front';
}

interface DriftingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  size: number;
  alpha: number;
}

/** Deterministic fast PRNG so every "Regrow" seed crafts a fresh organic botanical garden */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sampleCubic(p0: VinePoint, p1: VinePoint, p2: VinePoint, p3: VinePoint, t: number): VinePoint {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

function sampleCubicTangent(p0: VinePoint, p1: VinePoint, p2: VinePoint, p3: VinePoint, t: number): number {
  const mt = 1 - t;
  const dx =
    3 * mt * mt * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x);
  const dy =
    3 * mt * mt * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y);
  return Math.atan2(dy, dx);
}

/**
 * Generates an organic whimsical arrangement of curling ink vines, spiraling tendrils,
 * pointed leaves, and strictly Peony, Oriental Lily, and Rose blooms sprouting directly
 * around the serif letterforms of "Nur Afifah" (normalized 0..1 box).
 */
function generateWordmarkVines(seed: number): VineSpec[] {
  const rnd = mulberry32(seed);
  const j = (amp: number) => (rnd() - 0.5) * amp;

  return [
    // 1. Left curling tendril sweeping gracefully off the serif of "N"
    {
      points: [
        { x: 0.14, y: 0.64 },
        { x: 0.095 + j(0.015), y: 0.59 + j(0.025) },
        { x: 0.075 + j(0.015), y: 0.66 + j(0.025) },
        { x: 0.058, y: 0.58 + j(0.03) },
      ],
      leaves: [
        { t: 0.42, side: -1, size: 11, angleOffset: -0.55 },
        { t: 0.72, side: 1, size: 9, angleOffset: 0.5 },
      ],
      tendrils: [{ t: 0.96, side: -1, radius: 9.5, turns: 1.35 }],
      growDelay: 0.04,
      swayPhase: 0.4,
      swayAmp: 3.2,
      layer: 'back',
    },
    // 2. Hero Peony sprouting gracefully above "Nu"
    {
      points: [
        { x: 0.2, y: 0.62 },
        { x: 0.16 + j(0.03), y: 0.44 + j(0.04) },
        { x: 0.12 + j(0.03), y: 0.34 + j(0.03) },
        { x: 0.17 + j(0.04), y: 0.24 + j(0.04) },
      ],
      leaves: [
        { t: 0.38, side: -1, size: 14, angleOffset: -0.65 },
        { t: 0.62, side: 1, size: 13, angleOffset: 0.55 },
        { t: 0.8, side: -1, size: 11, angleOffset: -0.45 },
      ],
      tendrils: [{ t: 0.54, side: -1, radius: 9, turns: 1.25 }],
      bloom: { kind: 'peony', size: 22, angle: -0.25 + j(0.2), perchable: true },
      growDelay: 0.0,
      swayPhase: 1.1,
      swayAmp: 4.5,
      layer: 'back',
    },
    // 3. Whimsical coiled Heritage Rose rising between "r" and "A"
    {
      points: [
        { x: 0.35, y: 0.64 },
        { x: 0.32 + j(0.03), y: 0.46 + j(0.04) },
        { x: 0.39 + j(0.03), y: 0.35 + j(0.04) },
        { x: 0.34 + j(0.04), y: 0.25 + j(0.04) },
      ],
      leaves: [
        { t: 0.36, side: 1, size: 13, angleOffset: 0.6 },
        { t: 0.64, side: -1, size: 12, angleOffset: -0.58 },
      ],
      tendrils: [{ t: 0.48, side: 1, radius: 8, turns: 1.15 }],
      bloom: { kind: 'rose', size: 16, angle: 0.15 + j(0.25), perchable: true },
      growDelay: 0.1,
      swayPhase: 2.2,
      swayAmp: 4.0,
      layer: 'front',
    },
    // 4. Tall Oriental Lily arching lightly above "fi" / "fa"
    {
      points: [
        { x: 0.61, y: 0.6 },
        { x: 0.57 + j(0.03), y: 0.4 + j(0.04) },
        { x: 0.66 + j(0.03), y: 0.26 + j(0.04) },
        { x: 0.61 + j(0.04), y: 0.17 + j(0.04) },
      ],
      leaves: [
        { t: 0.34, side: -1, size: 15, angleOffset: -0.52 },
        { t: 0.58, side: 1, size: 14, angleOffset: 0.52 },
        { t: 0.78, side: -1, size: 11, angleOffset: -0.42 },
      ],
      tendrils: [{ t: 0.44, side: 1, radius: 10, turns: 1.3 }],
      bloom: { kind: 'lily', size: 22, angle: -0.1 + j(0.22), perchable: true },
      growDelay: 0.16,
      swayPhase: 3.1,
      swayAmp: 5.0,
      layer: 'back',
    },
    // 5. Companion Rosebud curling lightly off the ascender of "h"
    {
      points: [
        { x: 0.8, y: 0.63 },
        { x: 0.85 + j(0.02), y: 0.46 + j(0.03) },
        { x: 0.81 + j(0.03), y: 0.36 + j(0.03) },
        { x: 0.87 + j(0.03), y: 0.29 + j(0.04) },
      ],
      leaves: [
        { t: 0.4, side: 1, size: 12, angleOffset: 0.58 },
        { t: 0.72, side: -1, size: 10, angleOffset: -0.52 },
      ],
      tendrils: [],
      bloom: { kind: 'rose', size: 14.5, angle: 0.35 + j(0.2) },
      growDelay: 0.24,
      swayPhase: 4.3,
      swayAmp: 3.8,
      layer: 'front',
    },
    // 6. Right sweeping whimsical tendril trailing gracefully past "h"
    {
      points: [
        { x: 0.85, y: 0.65 },
        { x: 0.895 + j(0.015), y: 0.57 + j(0.025) },
        { x: 0.925 + j(0.015), y: 0.62 + j(0.025) },
        { x: 0.942, y: 0.53 + j(0.03) },
      ],
      leaves: [
        { t: 0.45, side: 1, size: 11, angleOffset: 0.52 },
        { t: 0.74, side: -1, size: 9, angleOffset: -0.48 },
      ],
      tendrils: [{ t: 0.96, side: 1, radius: 9.5, turns: 1.35 }],
      growDelay: 0.28,
      swayPhase: 5.0,
      swayAmp: 3.2,
      layer: 'back',
    },
  ];
}

function getEffectiveDarkMode(): boolean {
  if (typeof document === 'undefined') return false;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const content = meta?.getAttribute('content') ?? 'light dark';
  if (content === 'dark') return true;
  if (content === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/** Draws a whimsical hand-inked botanical leaf in editorial sage ink */
function drawInkLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  size: number,
  grow: number,
  vineColor: string,
  paperColor: string
) {
  if (grow <= 0.02) return;
  const s = size * grow;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(s * 0.45, -s * 0.42, s, 0);
  ctx.quadraticCurveTo(s * 0.45, s * 0.42, 0, 0);
  ctx.closePath();
  ctx.fillStyle = vineColor;
  ctx.fill();
  // Crisp delicate midrib vein line
  ctx.beginPath();
  ctx.moveTo(s * 0.14, 0);
  ctx.lineTo(s * 0.82, 0);
  ctx.strokeStyle = paperColor;
  ctx.lineWidth = 0.85;
  ctx.stroke();
  ctx.restore();
}

/** Draws a delicate curling Fibonacci vine tendril */
function drawTendril(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  startAngle: number,
  side: -1 | 1,
  radius: number,
  turns: number,
  grow: number,
  vineColor: string
) {
  if (grow <= 0.04) return;
  const maxTheta = Math.PI * 2 * turns * grow;
  const steps = Math.max(8, Math.round(30 * grow));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(startAngle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  for (let i = 1; i <= steps; i++) {
    const f = i / steps;
    const th = f * maxTheta * side;
    const r = radius * (1 - f * 0.56);
    const px = Math.sin(th) * r + f * radius * 0.55;
    const py = (1 - Math.cos(th)) * r * side;
    ctx.lineTo(px, py);
  }
  ctx.strokeStyle = vineColor;
  ctx.lineWidth = 1.35;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws our 3 signature whimsical editorial blooms — ONLY the flower color pops out
 * in luminous signature rose-crimson / dusty blush with crisp archival cream inner inkwork!
 */
function drawWhimsicalBloom(
  ctx: CanvasRenderingContext2D,
  kind: BloomKind,
  x: number,
  y: number,
  angle: number,
  size: number,
  grow: number,
  darkMode: boolean
) {
  if (grow <= 0.03) return;
  // Elastic ease-out unfurl so flowers bloom with joyful whimsical pop
  const ease = 1 - Math.pow(1 - Math.min(1, grow), 3);
  const s = size * ease;

  const petalMain = darkMode ? '#E37E8E' : '#CA4D60';
  const petalSoft = darkMode ? '#F2AAB5' : '#DF7787';
  const petalDeep = darkMode ? '#B84D5F' : '#A13447';
  const inkLine = darkMode ? '#181C19' : '#FAF8F3';
  const stamenGold = darkMode ? '#F2D086' : '#D5A246';

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  if (kind === 'peony') {
    // Lush ruffled multi-tier Peony with luminous rose pop + crisp fine cream inner arcs
    const outerPetals = 8;
    for (let i = 0; i < outerPetals; i++) {
      const a = (i / outerPetals) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(s * 0.44, 0, s * 0.48, s * 0.34, 0, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? petalSoft : petalMain;
      ctx.fill();
      ctx.strokeStyle = inkLine;
      ctx.lineWidth = 1.05;
      ctx.stroke();
      ctx.restore();
    }
    const innerPetals = 6;
    for (let i = 0; i < innerPetals; i++) {
      const a = (i / innerPetals) * Math.PI * 2 + 0.35;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(s * 0.24, 0, s * 0.32, s * 0.22, 0.2, 0, Math.PI * 2);
      ctx.fillStyle = petalMain;
      ctx.fill();
      ctx.strokeStyle = inkLine;
      ctx.lineWidth = 1.0;
      ctx.stroke();
      ctx.restore();
    }
    // Delicate spiral ruffle heart
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = petalDeep;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.1, 0.3, Math.PI * 1.75);
    ctx.strokeStyle = inkLine;
    ctx.lineWidth = 1.0;
    ctx.stroke();
  } else if (kind === 'lily') {
    // Architectural 6-petal Oriental Lily (warm luminous blush-rose heart + swept star petals)
    const petals = 6;
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * Math.PI * 2 - Math.PI / 2;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(s * 0.34, -s * 0.28, s * 0.78, -s * 0.22, s * 1.04, 0);
      ctx.bezierCurveTo(s * 0.78, s * 0.22, s * 0.34, s * 0.28, 0, 0);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? petalMain : petalSoft;
      ctx.fill();
      ctx.strokeStyle = inkLine;
      ctx.lineWidth = 1.0;
      ctx.stroke();
      // Fine lily petal throat streak
      ctx.beginPath();
      ctx.moveTo(s * 0.12, 0);
      ctx.lineTo(s * 0.66, 0);
      ctx.strokeStyle = inkLine;
      ctx.lineWidth = 0.85;
      ctx.stroke();
      ctx.restore();
    }
    // Graceful lily stamens tipped in warm antique gold
    for (let k = -1; k <= 1; k++) {
      const sa = k * 0.42 - Math.PI / 2;
      const ex = Math.cos(sa) * s * 0.48;
      const ey = Math.sin(sa) * s * 0.48;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(ex * 0.5 + k * 2, ey * 0.5, ex, ey);
      ctx.strokeStyle = inkLine;
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(ex, ey, 2.2, 1.3, sa, 0, Math.PI * 2);
      ctx.fillStyle = stamenGold;
      ctx.fill();
    }
  } else {
    // Type-Garden signature whimsical coiled Heritage Rose
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.78, 0, Math.PI * 2);
    ctx.fillStyle = petalMain;
    ctx.fill();
    // Soft outer scalloped cloud silhouette
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * s * 0.38, Math.sin(a) * s * 0.38, s * 0.44, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? petalMain : petalSoft;
      ctx.fill();
    }
    // Whimsical hand-drawn rose spiral in crisp archival paper ink
    ctx.beginPath();
    for (let k = 0; k <= 44; k++) {
      const f = k / 44;
      const th = f * Math.PI * 4.4;
      const r = f * s * 0.64;
      const px = Math.cos(th) * r;
      const py = Math.sin(th) * r;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = inkLine;
    ctx.lineWidth = 1.25;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  ctx.restore();
}

/** Draws the whimsical Visitor Butterfly that drops by and perches on blooms around Nur Afifah */
function drawVisitorButterfly(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  headingRad: number,
  wingSize: number,
  flapAngle: number,
  darkMode: boolean
) {
  const foldCos = Math.cos(flapAngle);
  const scaleL = 0.22 + 0.78 * foldCos;
  const scaleR = 0.18 + 0.74 * foldCos;
  const inner = darkMode ? '#FAF2EC' : '#FDF8F2';
  const outer = darkMode ? '#EA95A2' : '#CA4D60';
  const body = darkMode ? '#A4C8AE' : '#2D4735';

  const drawWing = (dir: -1 | 1, sx: number) => {
    ctx.save();
    ctx.scale(dir * sx, 1);

    // Hindwing
    ctx.beginPath();
    ctx.moveTo(0, -wingSize * 0.04);
    ctx.bezierCurveTo(wingSize * 0.42, -wingSize * 0.04, wingSize * 0.72, wingSize * 0.16, wingSize * 0.62, wingSize * 0.48);
    ctx.bezierCurveTo(wingSize * 0.52, wingSize * 0.78, wingSize * 0.24, wingSize * 0.86, 0, wingSize * 0.24);
    ctx.closePath();
    const hg = ctx.createLinearGradient(0, 0, wingSize * 0.68, wingSize * 0.78);
    hg.addColorStop(0, inner);
    hg.addColorStop(1, outer);
    ctx.fillStyle = hg;
    ctx.fill();

    // Swept forewing
    ctx.beginPath();
    ctx.moveTo(0, -wingSize * 0.14);
    ctx.bezierCurveTo(wingSize * 0.34, -wingSize * 0.68, wingSize * 0.88, -wingSize * 0.96, wingSize * 1.04, -wingSize * 0.66);
    ctx.bezierCurveTo(wingSize * 1.12, -wingSize * 0.42, wingSize * 0.82, -wingSize * 0.02, 0, wingSize * 0.04);
    ctx.closePath();
    const fg = ctx.createLinearGradient(0, 0, wingSize * 1.0, -wingSize * 0.74);
    fg.addColorStop(0, inner);
    fg.addColorStop(0.45, inner);
    fg.addColorStop(1, outer);
    ctx.fillStyle = fg;
    ctx.fill();
    ctx.strokeStyle = darkMode ? 'rgba(255,255,255,0.2)' : 'rgba(66, 98, 76, 0.28)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.restore();
  };

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(headingRad);
  ctx.shadowColor = darkMode ? 'rgba(0,0,0,0.45)' : 'rgba(34, 42, 36, 0.14)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 6;
  drawWing(-1, scaleL);
  drawWing(1, scaleR);

  // Body & curved antennae
  ctx.shadowColor = 'transparent';
  ctx.beginPath();
  ctx.ellipse(0, wingSize * 0.05, wingSize * 0.07, wingSize * 0.34, 0, 0, Math.PI * 2);
  ctx.fillStyle = body;
  ctx.fill();

  ctx.strokeStyle = body;
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-1, -wingSize * 0.24);
  ctx.quadraticCurveTo(-wingSize * 0.16, -wingSize * 0.56, -wingSize * 0.3, -wingSize * 0.64);
  ctx.moveTo(1, -wingSize * 0.24);
  ctx.quadraticCurveTo(wingSize * 0.16, -wingSize * 0.56, wingSize * 0.3, -wingSize * 0.64);
  ctx.stroke();
  ctx.restore();
}

interface TypeGardenWordmarkProps {
  text: string;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

const MODE_LABELS: { id: GardenMotionMode; label: string }[] = [
  { id: 'visitor', label: 'Visitor' },
  { id: 'breathe', label: 'Breathe' },
  { id: 'gust', label: 'Gust' },
];

export const TypeGardenWordmark: React.FC<TypeGardenWordmarkProps> = ({ text, headingRef }) => {
  const [mode, setMode] = useState<GardenMotionMode>('visitor');
  const [seed, setSeed] = useState<number>(2026);

  const vines = useMemo(() => generateWordmarkVines(seed), [seed]);
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const growStartRef = useRef<number>(performance.now());
  const petalsRef = useRef<DriftingPetal[]>([]);

  const handleRegrow = () => {
    setSeed((s) => s + 17);
    growStartRef.current = performance.now();
    petalsRef.current = [];
  };

  useEffect(() => {
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    const stage = stageRef.current;
    if (!backCanvas || !frontCanvas || !stage) return;

    const backCtx = backCanvas.getContext('2d');
    const frontCtx = frontCanvas.getContext('2d');
    if (!backCtx || !frontCtx) return;

    const prefersReduced = !window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;
    growStartRef.current = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (!prefersReduced) elapsed += dt;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = stage.getBoundingClientRect();
      const cssW = Math.max(260, Math.round(rect.width));
      const cssH = Math.max(150, Math.round(rect.height));

      for (const cv of [backCanvas, frontCanvas]) {
        if (cv.width !== Math.round(cssW * dpr) || cv.height !== Math.round(cssH * dpr)) {
          cv.width = Math.round(cssW * dpr);
          cv.height = Math.round(cssH * dpr);
        }
      }

      backCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      backCtx.clearRect(0, 0, cssW, cssH);
      frontCtx.clearRect(0, 0, cssW, cssH);

      const darkMode = getEffectiveDarkMode();
      const vineColor = darkMode ? '#88B094' : '#3F5F49';
      const paperColor = darkMode ? '#141715' : '#FAF8F3';

      const growElapsed = prefersReduced ? 5 : (now - growStartRef.current) / 1000;
      const scaleFactor = Math.max(0.74, Math.min(1.12, cssW / 520));

      // Gust wave sweeps smoothly left-to-right every 4.2s in Gust mode
      const gustWave =
        mode === 'gust' ? Math.pow(Math.max(0, Math.sin(elapsed * 1.48)), 3) * 16 : 0;

      const perchTargets: { x: number; y: number }[] = [];

      vines.forEach((vine) => {
        const ctx = vine.layer === 'back' ? backCtx : frontCtx;
        const localGrow = Math.min(1, Math.max(0, (growElapsed - vine.growDelay) / 1.35));
        if (localGrow <= 0.01) return;

        // Smooth ease-out stem draw-on
        const stemProgress = 1 - Math.pow(1 - localGrow, 2.4);

        const sway =
          Math.sin(elapsed * 1.35 + vine.swayPhase) * vine.swayAmp +
          gustWave * (0.65 + 0.35 * Math.sin(vine.swayPhase));

        const p0 = { x: vine.points[0].x * cssW, y: vine.points[0].y * cssH };
        const p1 = { x: vine.points[1].x * cssW + sway * 0.35, y: vine.points[1].y * cssH };
        const p2 = { x: vine.points[2].x * cssW + sway * 0.72, y: vine.points[2].y * cssH };
        const p3 = { x: vine.points[3].x * cssW + sway, y: vine.points[3].y * cssH + Math.abs(gustWave) * 0.15 };

        // Draw smooth botanical ink stem progressively
        const steps = 36;
        const maxStep = Math.max(2, Math.round(steps * stemProgress));
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        for (let s = 1; s <= maxStep; s++) {
          const pt = sampleCubic(p0, p1, p2, p3, s / steps);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = vineColor;
        ctx.lineWidth = 1.65 * scaleFactor;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();

        // Draw pointed botanical leaves as stem reaches them
        vine.leaves.forEach((lf) => {
          if (stemProgress < lf.t) return;
          const lfGrow = Math.min(1, (stemProgress - lf.t) / 0.24);
          const pt = sampleCubic(p0, p1, p2, p3, lf.t);
          const tang = sampleCubicTangent(p0, p1, p2, p3, lf.t);
          drawInkLeaf(
            ctx,
            pt.x,
            pt.y,
            tang + lf.angleOffset + Math.sin(elapsed * 1.8 + lf.t * 4) * 0.06,
            lf.size * scaleFactor,
            lfGrow,
            vineColor,
            paperColor
          );
        });

        // Draw whimsical curling tendrils
        vine.tendrils.forEach((td) => {
          if (stemProgress < td.t * 0.9) return;
          const tdGrow = Math.min(1, (stemProgress - td.t * 0.9) / 0.22);
          const pt = sampleCubic(p0, p1, p2, p3, Math.min(1, td.t));
          const tang = sampleCubicTangent(p0, p1, p2, p3, Math.min(1, td.t));
          drawTendril(ctx, pt.x, pt.y, tang, td.side, td.radius * scaleFactor, td.turns, tdGrow, vineColor);
        });

        // Unfurl signature Peony, Oriental Lily, or Rose bloom at stem tip
        if (vine.bloom) {
          const bloomGrow = Math.min(1, Math.max(0, (growElapsed - vine.growDelay - 0.82) / 0.72));
          if (bloomGrow > 0.02) {
            drawWhimsicalBloom(
              ctx,
              vine.bloom.kind,
              p3.x,
              p3.y,
              vine.bloom.angle + sway * 0.015,
              vine.bloom.size * scaleFactor,
              bloomGrow,
              darkMode
            );
            if (vine.bloom.perchable) {
              perchTargets.push({ x: p3.x, y: p3.y });
            }
          }
        }
      });

      // Gust mode: gentle whimsical rose petals drifting across the typography
      if (mode === 'gust' && !prefersReduced) {
        if (gustWave > 6 && petalsRef.current.length < 7 && Math.random() < 0.14 && perchTargets.length > 0) {
          const src = perchTargets[Math.floor(Math.random() * perchTargets.length)];
          petalsRef.current.push({
            x: src.x,
            y: src.y,
            vx: 38 + Math.random() * 34,
            vy: -14 + Math.random() * 24,
            rot: Math.random() * Math.PI * 2,
            vrot: (Math.random() - 0.5) * 3.2,
            size: (4.2 + Math.random() * 2.5) * scaleFactor,
            alpha: 0.9,
          });
        }
        petalsRef.current = petalsRef.current.filter((pt) => {
          pt.x += pt.vx * dt;
          pt.y += (pt.vy + Math.sin(elapsed * 3 + pt.rot) * 14) * dt;
          pt.rot += pt.vrot * dt;
          pt.alpha -= dt * 0.42;
          if (pt.alpha <= 0.02) return false;
          frontCtx.save();
          frontCtx.translate(pt.x, pt.y);
          frontCtx.rotate(pt.rot);
          frontCtx.globalAlpha = pt.alpha;
          frontCtx.beginPath();
          frontCtx.ellipse(0, 0, pt.size, pt.size * 0.58, 0, 0, Math.PI * 2);
          frontCtx.fillStyle = darkMode ? '#EA95A2' : '#D45F71';
          frontCtx.fill();
          frontCtx.restore();
          return true;
        });
      }

      // Visitor mode (Type Garden's beloved 7-second "Visitor: Butterfly drops by" magic!):
      // Butterfly flies gracefully in, slows & perches right onto a Peony/Lily/Rose bloom,
      // gently opens & closes its wings, then flutters off to the next blossom!
      if (mode === 'visitor' && perchTargets.length > 0 && growElapsed > 1.1) {
        const cycle = 7.5;
        const cycleIdx = Math.floor(elapsed / cycle);
        const phaseT = (elapsed % cycle) / cycle; // 0 .. 1
        const target = perchTargets[cycleIdx % perchTargets.length];

        const enterPt = { x: cssW * 0.96, y: cssH * 0.14 };
        const exitPt = { x: cssW * 0.05, y: cssH * 0.12 };
        const perchPt = { x: target.x + 4, y: target.y - 6 };

        let bx = perchPt.x;
        let by = perchPt.y;
        let heading = -0.35;
        let flap = 0.55;

        if (phaseT < 0.32) {
          // Graceful curved descent onto the flower
          const u = phaseT / 0.32;
          const ease = 1 - Math.pow(1 - u, 3);
          const ctrl = { x: (enterPt.x + perchPt.x) * 0.5 + 24, y: Math.min(enterPt.y, perchPt.y) - 36 };
          bx = (1 - ease) * (1 - ease) * enterPt.x + 2 * (1 - ease) * ease * ctrl.x + ease * ease * perchPt.x;
          by = (1 - ease) * (1 - ease) * enterPt.y + 2 * (1 - ease) * ease * ctrl.y + ease * ease * perchPt.y;
          const dx = 2 * (1 - ease) * (ctrl.x - enterPt.x) + 2 * ease * (perchPt.x - ctrl.x);
          const dy = 2 * (1 - ease) * (ctrl.y - enterPt.y) + 2 * ease * (perchPt.y - ctrl.y);
          heading = Math.atan2(dy, dx) + Math.PI * 0.5;
          flap = Math.sin(elapsed * 12) * 1.1;
        } else if (phaseT < 0.68) {
          // Perched serenely on the bloom — slow contemplative wing opening & closing
          bx = perchPt.x;
          by = perchPt.y + Math.sin(elapsed * 1.4) * 1.6;
          heading = -0.32 + Math.sin(elapsed * 0.9) * 0.08;
          flap = 0.35 + Math.sin(elapsed * 2.6) * 0.62;
        } else {
          // Gentle lift-off curving away into open paper space
          const u = (phaseT - 0.68) / 0.32;
          const ease = u * u * (3 - 2 * u);
          const ctrl = { x: (perchPt.x + exitPt.x) * 0.5 - 16, y: Math.min(perchPt.y, exitPt.y) - 34 };
          bx = (1 - ease) * (1 - ease) * perchPt.x + 2 * (1 - ease) * ease * ctrl.x + ease * ease * exitPt.x;
          by = (1 - ease) * (1 - ease) * perchPt.y + 2 * (1 - ease) * ease * ctrl.y + ease * ease * exitPt.y;
          const dx = 2 * (1 - ease) * (ctrl.x - perchPt.x) + 2 * ease * (exitPt.x - ctrl.x);
          const dy = 2 * (1 - ease) * (ctrl.y - perchPt.y) + 2 * ease * (exitPt.y - ctrl.y);
          heading = Math.atan2(dy, dx) + Math.PI * 0.5;
          flap = Math.sin(elapsed * 13) * 1.15;
        }

        const edgeFade = phaseT < 0.06 ? phaseT / 0.06 : phaseT > 0.92 ? (1 - phaseT) / 0.08 : 1;
        frontCtx.save();
        frontCtx.globalAlpha = Math.max(0, Math.min(1, edgeFade));
        drawVisitorButterfly(frontCtx, bx, by, heading, 15.5 * scaleFactor, flap, darkMode);
        frontCtx.restore();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    const observer = new MutationObserver(() => {
      if (prefersReduced) window.requestAnimationFrame(drawFrame);
    });
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) observer.observe(meta, { attributes: true, attributeFilter: ['content'] });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [vines, mode]);

  return (
    <div className="type-garden-block">
      <div
        ref={stageRef}
        className="type-garden-stage"
        onClick={handleRegrow}
        title="Click to regrow the botanical typography garden"
      >
        <canvas ref={backCanvasRef} className="type-garden-canvas type-garden-back" aria-hidden="true" />
        <h1 ref={headingRef} tabIndex={-1} className="welcome-title wordmark-transition type-garden-heading">
          {text}
        </h1>
        <canvas ref={frontCanvasRef} className="type-garden-canvas type-garden-front" aria-hidden="true" />
      </div>

      <div className="type-garden-controls" role="group" aria-label="Living typography garden motion">
        {MODE_LABELS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="whisper-pill"
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
        <button type="button" className="whisper-pill whisper-motion-btn" onClick={handleRegrow}>
          Regrow
        </button>
      </div>
    </div>
  );
};
