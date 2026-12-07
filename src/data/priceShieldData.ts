/**
 * 100% verified empirical datasets extracted directly from Byte Me Analytics'
 * MDIT Datathon 2026 submission (KPDN PriceCatcher via OpenDOSM, 1 Jan 2025 – 31 Oct 2026).
 */

export type StapleKey = 'chicken' | 'onion' | 'eggs' | 'sawi';

export interface StapleMeta {
  key: StapleKey;
  itemCode: number;
  label: string;
  shortLabel: string;
  unit: string;
  records: number;
  premises: number;
  medianPrice: number;
  cvPct: number;
  nov5Forecast: number;
  nov5Model: string;
  nov5Range: string;
}

export const STAPLE_ITEMS: StapleMeta[] = [
  {
    key: 'chicken',
    itemCode: 1,
    label: 'Standard Chicken',
    shortLabel: 'Chicken',
    unit: '1 kg',
    records: 47697,
    premises: 113,
    medianPrice: 8.69,
    cvPct: 6.89,
    nov5Forecast: 7.59,
    nov5Model: 'Naive',
    nov5Range: 'RM 7.59 – 7.64',
  },
  {
    key: 'onion',
    itemCode: 129,
    label: 'Yellow Onion',
    shortLabel: 'Yellow Onion',
    unit: '1 kg',
    records: 47670,
    premises: 137,
    medianPrice: 3.5,
    cvPct: 8.53,
    nov5Forecast: 3.99,
    nov5Model: 'SARIMA',
    nov5Range: 'RM 3.85 – 4.23',
  },
  {
    key: 'eggs',
    itemCode: 1111,
    label: 'Grade C Eggs',
    shortLabel: 'Grade C Eggs',
    unit: 'tray of 30',
    records: 33209,
    premises: 133,
    medianPrice: 11.4,
    cvPct: 17.59,
    nov5Forecast: 13.67,
    nov5Model: 'XGBoost',
    nov5Range: 'RM 13.34 – 15.69',
  },
  {
    key: 'sawi',
    itemCode: 1558,
    label: 'Sawi Hijau',
    shortLabel: 'Sawi Hijau',
    unit: '1 kg',
    records: 43638,
    premises: 123,
    medianPrice: 5.44,
    cvPct: 19.69,
    nov5Forecast: 7.99,
    nov5Model: 'Naive',
    nov5Range: 'RM 7.98 – 8.00',
  },
];

export interface MonthlyMedianRow {
  month: string;
  label: string;
  chicken: number;
  onion: number;
  eggs: number;
  sawi: number;
}

/** Real monthly medians computed from Data/observed_daily_medians.csv (Jan 2025 – Oct 2026) */
export const MONTHLY_MEDIANS: MonthlyMedianRow[] = [
  { month: '2025-01', label: 'Jan 25', chicken: 8.59, onion: 3.5, eggs: 11.4, sawi: 5.9 },
  { month: '2025-02', label: 'Feb 25', chicken: 8.94, onion: 3.69, eggs: 11.4, sawi: 5.5 },
  { month: '2025-03', label: 'Mar 25', chicken: 8.78, onion: 3.5, eggs: 11.4, sawi: 4.98 },
  { month: '2025-04', label: 'Apr 25', chicken: 8.49, onion: 3.99, eggs: 6.99, sawi: 5.64 },
  { month: '2025-05', label: 'May 25', chicken: 9.0, onion: 3.5, eggs: 9.0, sawi: 5.9 },
  { month: '2025-06', label: 'Jun 25', chicken: 8.99, onion: 3.99, eggs: 10.8, sawi: 5.5 },
  { month: '2025-07', label: 'Jul 25', chicken: 7.79, onion: 3.85, eggs: 10.65, sawi: 4.99 },
  { month: '2025-08', label: 'Aug 25', chicken: 7.59, onion: 3.5, eggs: 10.97, sawi: 4.99 },
  { month: '2025-09', label: 'Sep 25', chicken: 7.99, onion: 2.99, eggs: 12.9, sawi: 4.5 },
  { month: '2025-10', label: 'Oct 25', chicken: 8.29, onion: 2.99, eggs: 13.2, sawi: 4.9 },
  { month: '2025-11', label: 'Nov 25', chicken: 8.79, onion: 3.45, eggs: 10.2, sawi: 5.0 },
  { month: '2025-12', label: 'Dec 25', chicken: 8.59, onion: 3.5, eggs: 12.55, sawi: 7.5 },
  { month: '2026-01', label: 'Jan 26', chicken: 8.69, onion: 3.5, eggs: 12.6, sawi: 5.18 },
  { month: '2026-02', label: 'Feb 26', chicken: 9.3, onion: 3.5, eggs: 11.79, sawi: 4.99 },
  { month: '2026-03', label: 'Mar 26', chicken: 8.04, onion: 3.5, eggs: 9.99, sawi: 5.0 },
  { month: '2026-04', label: 'Apr 26', chicken: 8.0, onion: 3.5, eggs: 7.94, sawi: 6.0 },
  { month: '2026-05', label: 'May 26', chicken: 8.2, onion: 3.5, eggs: 9.0, sawi: 6.99 },
  { month: '2026-06', label: 'Jun 26', chicken: 9.1, onion: 3.5, eggs: 10.9, sawi: 5.89 },
  { month: '2026-07', label: 'Jul 26', chicken: 9.24, onion: 3.5, eggs: 10.9, sawi: 5.99 },
  { month: '2026-08', label: 'Aug 26', chicken: 9.29, onion: 3.99, eggs: 13.0, sawi: 6.0 },
  { month: '2026-09', label: 'Sep 26', chicken: 9.29, onion: 3.99, eggs: 14.4, sawi: 5.2 },
  { month: '2026-10', label: 'Oct 26', chicken: 8.99, onion: 3.99, eggs: 14.2, sawi: 7.99 },
];

export interface DistrictProfile {
  district: string;
  records: number;
  premises: number;
  diff: Record<StapleKey, number>;
}

/** Real matched-date median differences vs Selangor statewide median (Data/district_paired_day_comparison.csv) */
export const SELANGOR_DISTRICTS: DistrictProfile[] = [
  { district: 'Petaling', records: 44799, premises: 44, diff: { chicken: -0.1, onion: 0.0, eggs: 0.0, sawi: 0.0 } },
  { district: 'Petaling Jaya', records: 29052, premises: 21, diff: { chicken: -0.1, onion: 0.0, eggs: 0.0, sawi: -0.35 } },
  { district: 'Klang', records: 18159, premises: 10, diff: { chicken: -0.15, onion: 0.15, eggs: -0.2, sawi: -0.79 } },
  { district: 'Hulu Langat', records: 18156, premises: 16, diff: { chicken: 0.0, onion: 0.01, eggs: -0.15, sawi: 0.49 } },
  { district: 'Kuala Selangor', records: 14700, premises: 15, diff: { chicken: -0.1, onion: 0.0, eggs: -0.06, sawi: 0.0 } },
  { district: 'Sepang', records: 12730, premises: 12, diff: { chicken: 0.41, onion: 0.2, eggs: -0.01, sawi: 0.01 } },
  { district: 'Gombak', records: 12183, premises: 9, diff: { chicken: 0.31, onion: 0.0, eggs: 0.3, sawi: 0.0 } },
  { district: 'Hulu Selangor', records: 11449, premises: 9, diff: { chicken: 0.91, onion: 0.25, eggs: 0.27, sawi: 0.51 } },
  { district: 'Sabak Bernam', records: 6173, premises: 6, diff: { chicken: 0.1, onion: 0.0, eggs: 0.21, sawi: 0.99 } },
  { district: 'Kuala Langat', records: 4813, premises: 3, diff: { chicken: 0.31, onion: -0.4, eggs: 0.6, sawi: -0.26 } },
];

export const TRAVEL_CURVE_POINTS = [
  { cost: 0, allPct: 99.92, cleanPct: 99.92, medianNet: 2.91 },
  { cost: 1, allPct: 88.16, cleanPct: 88.15, medianNet: 1.91 },
  { cost: 2, allPct: 69.93, cleanPct: 69.87, medianNet: 0.91 },
  { cost: 3, allPct: 47.92, cleanPct: 47.63, medianNet: -0.09 },
  { cost: 5, allPct: 12.26, cleanPct: 12.09, medianNet: -2.09 },
  { cost: 8, allPct: 0.86, cleanPct: 0.82, medianNet: -5.09 },
];

/** Linear interpolation of verified historical positive net-advantage share for any travel cost RM 0..8 */
export function interpolateNetAdvantagePct(travelCostRm: number): number {
  const c = Math.max(0, Math.min(8, travelCostRm));
  for (let i = 0; i < TRAVEL_CURVE_POINTS.length - 1; i++) {
    const a = TRAVEL_CURVE_POINTS[i];
    const b = TRAVEL_CURVE_POINTS[i + 1];
    if (c >= a.cost && c <= b.cost) {
      const t = (c - a.cost) / (b.cost - a.cost);
      return a.allPct + t * (b.allPct - a.allPct);
    }
  }
  return TRAVEL_CURVE_POINTS[TRAVEL_CURVE_POINTS.length - 1].allPct;
}
