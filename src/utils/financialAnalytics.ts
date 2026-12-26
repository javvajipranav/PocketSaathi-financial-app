import type { ExpenseItem, Language } from '../types';
import { getLocaleCode } from './expenses';

export type AnalyticsPresetCategoryKey =
  | 'groceries'
  | 'tuition'
  | 'medical'
  | 'rent'
  | 'family_goals'
  | 'custom';

export interface AnalyticsCategoryItem {
  id: string;
  key: AnalyticsPresetCategoryKey;
  /** Used for custom user-entered category names (never auto-translated). */
  customName?: string;
  /** Monthly cost today in INR (or one-time annual event cost if isOneTime). */
  monthlyCost: number;
  /** Expected annual inflation rate in % for this category. */
  inflationRate: number;
  /** Color for charts. */
  color: string;
}

export interface AnalyticsInput {
  currentCost: number;
  inflationRate: number; // annual %
  interestRate: number; // annual %
  years: number; // time horizon
  monthlySavings: number; // monthly contribution in INR
  initialSavings: number; // starting corpus in INR
  targetAmount: number; // goal target in today's or future rupees (explicitly modeled)
  adjustTargetForInflation: boolean;
  compoundsPerYear: 1 | 4 | 12;
}

export interface AnnualProjectionRow {
  year: number;
  label: string;
  calendarYear: number;
  annualCost: number;
  monthlyCost: number;
  purchasingPower: number;
  purchasingPowerPct: number;
  erosionPct: number;
  totalContributed: number;
  nominalSavings: number;
  realSavings: number;
  investmentGains: number;
  effectiveTarget: number;
  savingsGap: number; // positive = shortfall, negative = surplus
  annualSavingsAdded: number;
}

export interface AnalyticsValidationError {
  field: keyof AnalyticsInput;
  code: 'invalid' | 'negative' | 'out_of_range';
}

export interface AnalyticsResult {
  valid: boolean;
  errors: AnalyticsValidationError[];
  futureCost: number;
  costIncrease: number;
  costMultiplier: number;
  purchasingPowerOfTodayCost: number;
  purchasingPowerLost: number;
  erosionPct: number;
  totalContributed: number;
  nominalSavings: number;
  realSavings: number;
  investmentGains: number;
  nominalReturnPct: number;
  realReturnPct: number; // Fisher equation: ((1+r)/(1+i) - 1) * 100
  effectiveTarget: number;
  savingsGap: number; // max(0, effectiveTarget - nominalSavings)
  surplus: number; // max(0, nominalSavings - effectiveTarget)
  goalProgressPct: number;
  goalAchievedYear: number | null;
  extraMonthlyNeeded: number;
  annualRows: AnnualProjectionRow[];
  annualGrowthPct: number;
}

export interface CategoryProjectionRow {
  id: string;
  key: AnalyticsPresetCategoryKey;
  customName?: string;
  color: string;
  currentMonthly: number;
  currentAnnual: number;
  inflationRate: number;
  futureMonthly: number;
  futureAnnual: number;
  increaseAmount: number;
  increasePct: number;
  currentSharePct: number;
  futureSharePct: number;
}

export interface SavedAnalyticsScenario {
  id: string;
  name: string;
  createdAt: string;
  input: AnalyticsInput;
}

export const DEFAULT_ANALYTICS_INPUT: AnalyticsInput = {
  currentCost: 500000,
  inflationRate: 6,
  interestRate: 10,
  years: 10,
  monthlySavings: 10000,
  initialSavings: 50000,
  targetAmount: 2000000,
  adjustTargetForInflation: true,
  compoundsPerYear: 12,
};

export const DEFAULT_ANALYTICS_CATEGORIES: AnalyticsCategoryItem[] = [
  { id: 'cat-groceries', key: 'groceries', monthlyCost: 12000, inflationRate: 6.5, color: '#10b981' },
  { id: 'cat-tuition', key: 'tuition', monthlyCost: 8000, inflationRate: 9.5, color: '#0284c7' },
  { id: 'cat-medical', key: 'medical', monthlyCost: 4000, inflationRate: 10, color: '#ef4444' },
  { id: 'cat-rent', key: 'rent', monthlyCost: 15000, inflationRate: 5.5, color: '#8b5cf6' },
  { id: 'cat-family', key: 'family_goals', monthlyCost: 6000, inflationRate: 7, color: '#f59e0b' },
];

export const CUSTOM_CATEGORY_PALETTE = [
  '#06b6d4',
  '#ec4899',
  '#14b8a6',
  '#f97316',
  '#6366f1',
  '#84cc16',
];

export function validateAnalyticsInput(input: AnalyticsInput): AnalyticsValidationError[] {
  const errors: AnalyticsValidationError[] = [];
  if (!Number.isFinite(input.currentCost)) {
    errors.push({ field: 'currentCost', code: 'invalid' });
  } else if (input.currentCost < 0) {
    errors.push({ field: 'currentCost', code: 'negative' });
  }

  if (!Number.isFinite(input.inflationRate)) {
    errors.push({ field: 'inflationRate', code: 'invalid' });
  } else if (input.inflationRate < 0 || input.inflationRate > 50) {
    errors.push({ field: 'inflationRate', code: 'out_of_range' });
  }

  if (!Number.isFinite(input.interestRate)) {
    errors.push({ field: 'interestRate', code: 'invalid' });
  } else if (input.interestRate < 0 || input.interestRate > 50) {
    errors.push({ field: 'interestRate', code: 'out_of_range' });
  }

  if (!Number.isFinite(input.years)) {
    errors.push({ field: 'years', code: 'invalid' });
  } else if (input.years < 1 || input.years > 50) {
    errors.push({ field: 'years', code: 'out_of_range' });
  }

  if (!Number.isFinite(input.monthlySavings)) {
    errors.push({ field: 'monthlySavings', code: 'invalid' });
  } else if (input.monthlySavings < 0) {
    errors.push({ field: 'monthlySavings', code: 'negative' });
  }

  if (!Number.isFinite(input.initialSavings)) {
    errors.push({ field: 'initialSavings', code: 'invalid' });
  } else if (input.initialSavings < 0) {
    errors.push({ field: 'initialSavings', code: 'negative' });
  }

  if (!Number.isFinite(input.targetAmount)) {
    errors.push({ field: 'targetAmount', code: 'invalid' });
  } else if (input.targetAmount < 0) {
    errors.push({ field: 'targetAmount', code: 'negative' });
  }

  return errors;
}

/**
 * Computes exact effective monthly rate from an annual nominal rate compounded `n` times per year.
 */
function effectiveMonthlyRate(annualRatePct: number, compoundsPerYear: 1 | 4 | 12): number {
  const r = Math.max(0, annualRatePct) / 100;
  if (r === 0) return 0;
  return Math.pow(1 + r / compoundsPerYear, compoundsPerYear / 12) - 1;
}

/**
 * Computes Fisher real annual return rate: ((1 + nominal) / (1 + inflation) - 1) * 100
 */
export function calcRealReturnRate(nominalRatePct: number, inflationRatePct: number): number {
  const nom = nominalRatePct / 100;
  const inf = inflationRatePct / 100;
  if (1 + inf <= 0) return 0;
  return ((1 + nom) / (1 + inf) - 1) * 100;
}

/**
 * Computes required extra monthly saving to close a future target shortfall.
 */
export function calcExtraMonthlyForGap(
  shortfall: number,
  annualRatePct: number,
  years: number,
  compoundsPerYear: 1 | 4 | 12 = 12
): number {
  if (shortfall <= 0 || years <= 0) return 0;
  const months = Math.max(1, Math.round(years * 12));
  const i = effectiveMonthlyRate(annualRatePct, compoundsPerYear);
  if (i === 0) return Math.round(shortfall / months);
  // End-of-month vs beginning-of-month matches monthly loop `(balance + pmt) * (1 + i)`
  const factor = ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
  return Math.round(shortfall / factor);
}

/**
 * Core deterministic projection engine for PocketSaathi 2.0 Advanced Financial Analytics.
 * No random values, no hardcoded chart outputs.
 */
export function calcAdvancedFinancialProjection(
  input: AnalyticsInput,
  baseYear: number = new Date().getFullYear()
): AnalyticsResult {
  const errors = validateAnalyticsInput(input);
  if (errors.length > 0) {
    return {
      valid: false,
      errors,
      futureCost: 0,
      costIncrease: 0,
      costMultiplier: 1,
      purchasingPowerOfTodayCost: 0,
      purchasingPowerLost: 0,
      erosionPct: 0,
      totalContributed: 0,
      nominalSavings: 0,
      realSavings: 0,
      investmentGains: 0,
      nominalReturnPct: 0,
      realReturnPct: 0,
      effectiveTarget: 0,
      savingsGap: 0,
      surplus: 0,
      goalProgressPct: 0,
      goalAchievedYear: null,
      extraMonthlyNeeded: 0,
      annualRows: [],
      annualGrowthPct: 0,
    };
  }

  const years = Math.round(input.years);
  const inf = input.inflationRate / 100;
  const mRate = effectiveMonthlyRate(input.interestRate, input.compoundsPerYear);

  let balance = input.initialSavings;
  let contributed = input.initialSavings;
  let goalAchievedYear: number | null = null;
  const annualRows: AnnualProjectionRow[] = [];

  for (let y = 0; y <= years; y += 1) {
    if (y > 0) {
      for (let m = 0; m < 12; m += 1) {
        balance = (balance + input.monthlySavings) * (1 + mRate);
        contributed += input.monthlySavings;
      }
    }

    const infFactor = Math.pow(1 + inf, y);
    const annualCost = input.currentCost * infFactor;
    const monthlyCost = annualCost / 12;
    const purchasingPower = infFactor > 0 ? input.currentCost / infFactor : input.currentCost;
    const purchasingPowerPct = infFactor > 0 ? (1 / infFactor) * 100 : 100;
    const erosionPct = Math.max(0, 100 - purchasingPowerPct);
    const realSavings = infFactor > 0 ? balance / infFactor : balance;
    const investmentGains = Math.max(0, balance - contributed);
    const effectiveTarget = input.adjustTargetForInflation
      ? input.targetAmount * infFactor
      : input.targetAmount;
    const savingsGap = effectiveTarget - balance;

    if (goalAchievedYear === null && effectiveTarget > 0 && balance >= effectiveTarget) {
      goalAchievedYear = y;
    }

    annualRows.push({
      year: y,
      label: `Y${y}`,
      calendarYear: baseYear + y,
      annualCost: Math.round(annualCost),
      monthlyCost: Math.round(monthlyCost),
      purchasingPower: Math.round(purchasingPower),
      purchasingPowerPct: Math.round(purchasingPowerPct * 10) / 10,
      erosionPct: Math.round(erosionPct * 10) / 10,
      totalContributed: Math.round(contributed),
      nominalSavings: Math.round(balance),
      realSavings: Math.round(realSavings),
      investmentGains: Math.round(investmentGains),
      effectiveTarget: Math.round(effectiveTarget),
      savingsGap: Math.round(savingsGap),
      annualSavingsAdded: y === 0 ? Math.round(input.initialSavings) : Math.round(input.monthlySavings * 12),
    });
  }

  const finalRow = annualRows[annualRows.length - 1];
  const costIncrease = finalRow.annualCost - Math.round(input.currentCost);
  const costMultiplier = input.currentCost > 0 ? finalRow.annualCost / input.currentCost : 1;
  const purchasingPowerLost = Math.max(0, Math.round(input.currentCost) - finalRow.purchasingPower);
  const realReturnPct = Math.round(calcRealReturnRate(input.interestRate, input.inflationRate) * 100) / 100;
  const savingsGap = Math.max(0, finalRow.savingsGap);
  const surplus = Math.max(0, -finalRow.savingsGap);
  const goalProgressPct =
    finalRow.effectiveTarget > 0
      ? Math.min(999, Math.round((finalRow.nominalSavings / finalRow.effectiveTarget) * 100))
      : 100;
  const extraMonthlyNeeded = calcExtraMonthlyForGap(
    savingsGap,
    input.interestRate,
    years,
    input.compoundsPerYear
  );
  const annualGrowthPct =
    input.initialSavings > 0
      ? Math.round((Math.pow(finalRow.nominalSavings / input.initialSavings, 1 / years) - 1) * 1000) / 10
      : input.interestRate;

  return {
    valid: true,
    errors: [],
    futureCost: finalRow.annualCost,
    costIncrease,
    costMultiplier: Math.round(costMultiplier * 100) / 100,
    purchasingPowerOfTodayCost: finalRow.purchasingPower,
    purchasingPowerLost,
    erosionPct: finalRow.erosionPct,
    totalContributed: finalRow.totalContributed,
    nominalSavings: finalRow.nominalSavings,
    realSavings: finalRow.realSavings,
    investmentGains: finalRow.investmentGains,
    nominalReturnPct: input.interestRate,
    realReturnPct,
    effectiveTarget: finalRow.effectiveTarget,
    savingsGap,
    surplus,
    goalProgressPct,
    goalAchievedYear,
    extraMonthlyNeeded,
    annualRows,
    annualGrowthPct,
  };
}

/**
 * Projects each expense category individually over `years` using its own inflation rate.
 */
export function calcCategoryProjections(
  categories: AnalyticsCategoryItem[],
  years: number
): {
  rows: CategoryProjectionRow[];
  totalCurrentMonthly: number;
  totalCurrentAnnual: number;
  totalFutureMonthly: number;
  totalFutureAnnual: number;
  weightedInflationPct: number;
} {
  const safeYears = Math.max(1, Math.min(50, Math.round(years || 1)));
  const cleanCats = categories.filter((c) => Number.isFinite(c.monthlyCost) && c.monthlyCost >= 0);

  const raw = cleanCats.map((c) => {
    const inf = Math.max(0, Math.min(50, Number.isFinite(c.inflationRate) ? c.inflationRate : 0));
    const factor = Math.pow(1 + inf / 100, safeYears);
    const currentAnnual = c.monthlyCost * 12;
    const futureMonthly = c.monthlyCost * factor;
    const futureAnnual = currentAnnual * factor;
    const increaseAmount = futureAnnual - currentAnnual;
    const increasePct = currentAnnual > 0 ? (increaseAmount / currentAnnual) * 100 : 0;
    return {
      ...c,
      inf,
      currentAnnual,
      futureMonthly,
      futureAnnual,
      increaseAmount,
      increasePct,
    };
  });

  const totalCurrentMonthly = raw.reduce((s, r) => s + r.monthlyCost, 0);
  const totalCurrentAnnual = raw.reduce((s, r) => s + r.currentAnnual, 0);
  const totalFutureMonthly = raw.reduce((s, r) => s + r.futureMonthly, 0);
  const totalFutureAnnual = raw.reduce((s, r) => s + r.futureAnnual, 0);

  const weightedInflationPct =
    totalCurrentAnnual > 0
      ? raw.reduce((s, r) => s + r.inf * (r.currentAnnual / totalCurrentAnnual), 0)
      : 0;

  const rows: CategoryProjectionRow[] = raw.map((r) => ({
    id: r.id,
    key: r.key,
    customName: r.customName,
    color: r.color,
    currentMonthly: Math.round(r.monthlyCost),
    currentAnnual: Math.round(r.currentAnnual),
    inflationRate: Math.round(r.inf * 10) / 10,
    futureMonthly: Math.round(r.futureMonthly),
    futureAnnual: Math.round(r.futureAnnual),
    increaseAmount: Math.round(r.increaseAmount),
    increasePct: Math.round(r.increasePct * 10) / 10,
    currentSharePct: totalCurrentAnnual > 0 ? Math.round((r.currentAnnual / totalCurrentAnnual) * 1000) / 10 : 0,
    futureSharePct: totalFutureAnnual > 0 ? Math.round((r.futureAnnual / totalFutureAnnual) * 1000) / 10 : 0,
  }));

  return {
    rows,
    totalCurrentMonthly: Math.round(totalCurrentMonthly),
    totalCurrentAnnual: Math.round(totalCurrentAnnual),
    totalFutureMonthly: Math.round(totalFutureMonthly),
    totalFutureAnnual: Math.round(totalFutureAnnual),
    weightedInflationPct: Math.round(weightedInflationPct * 10) / 10,
  };
}

/**
 * Aggregates real user expenses into last 12 months trend for overlay against hypothetical projections.
 */
export function buildActualMonthlySpendingTrend(
  items: ExpenseItem[],
  lang: Language,
  referenceDate: Date = new Date()
): Array<{ month: string; monthKey: string; actualSpend: number; txCount: number }> {
  const locale = getLocaleCode(lang);
  const buckets = new Map<string, { label: string; total: number; count: number }>();

  for (let i = 11; i >= 0; i -= 1) {
    const dt = new Date(referenceDate.getFullYear(), referenceDate.getMonth() - i, 1);
    const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
    const label = new Intl.DateTimeFormat(locale, { month: 'short', year: '2-digit' }).format(dt);
    buckets.set(key, { label, total: 0, count: 0 });
  }

  for (const tx of items) {
    if (!Number.isFinite(tx.amount) || tx.amount <= 0 || !/^\d{4}-\d{2}/.test(tx.date)) continue;
    const key = tx.date.slice(0, 7);
    const bucket = buckets.get(key);
    if (bucket) {
      bucket.total += tx.amount;
      bucket.count += 1;
    }
  }

  return Array.from(buckets.entries()).map(([monthKey, val]) => ({
    month: val.label,
    monthKey,
    actualSpend: Math.round(val.total * 100) / 100,
    txCount: val.count,
  }));
}

export function getAnalyticsScenariosStorageKey(userId: string | null | undefined): string {
  const scope = userId && userId.trim() ? userId.replace(/[^a-zA-Z0-9_-]/g, '') : 'guest';
  return `pocketsaathi_v2_analytics_scenarios_${scope}`;
}

export function getAnalyticsCategoriesStorageKey(userId: string | null | undefined): string {
  const scope = userId && userId.trim() ? userId.replace(/[^a-zA-Z0-9_-]/g, '') : 'guest';
  return `pocketsaathi_v2_analytics_categories_${scope}`;
}

/**
 * Generates an RFC-4180 CSV string with UTF-8 BOM so Indic scripts open cleanly in Excel.
 */
export function buildAnalyticsCsv(
  headers: string[],
  rows: Array<Array<string | number>>
): string {
  const escapeCell = (value: string | number): string => {
    const str = String(value);
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const lines = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))];
  return `\uFEFF${lines.join('\r\n')}`;
}
