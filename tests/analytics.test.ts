import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  DEFAULT_ANALYTICS_CATEGORIES,
  DEFAULT_ANALYTICS_INPUT,
  buildActualMonthlySpendingTrend,
  buildAnalyticsCsv,
  calcAdvancedFinancialProjection,
  calcCategoryProjections,
  calcExtraMonthlyForGap,
  calcRealReturnRate,
  getAnalyticsCategoriesStorageKey,
  getAnalyticsScenariosStorageKey,
  validateAnalyticsInput,
} from '../src/utils/financialAnalytics.ts';
import type { ExpenseItem } from '../src/types.ts';

describe('Advanced Financial Analytics engine', () => {
  it('validates invalid, negative, and out-of-range inputs', () => {
    assert.deepEqual(validateAnalyticsInput(DEFAULT_ANALYTICS_INPUT), []);
    const errs = validateAnalyticsInput({
      ...DEFAULT_ANALYTICS_INPUT,
      currentCost: -10,
      inflationRate: 80,
      interestRate: NaN,
      years: 0,
      monthlySavings: -5,
    });
    assert.ok(errs.some((e) => e.field === 'currentCost' && e.code === 'negative'));
    assert.ok(errs.some((e) => e.field === 'inflationRate' && e.code === 'out_of_range'));
    assert.ok(errs.some((e) => e.field === 'interestRate' && e.code === 'invalid'));
    assert.ok(errs.some((e) => e.field === 'years' && e.code === 'out_of_range'));
    assert.ok(errs.some((e) => e.field === 'monthlySavings' && e.code === 'negative'));
  });

  it('computes Fisher real return accurately', () => {
    const real = calcRealReturnRate(10, 6);
    assert.equal(Math.round(real * 100) / 100, 3.77);
    assert.equal(calcRealReturnRate(6, 6), 0);
    assert.ok(calcRealReturnRate(4, 7) < 0);
  });

  it('computes deterministic future cost, purchasing power decay, and inflation-adjusted savings', () => {
    const res = calcAdvancedFinancialProjection(
      {
        currentCost: 100000,
        inflationRate: 6,
        interestRate: 10,
        years: 10,
        monthlySavings: 5000,
        initialSavings: 50000,
        targetAmount: 1000000,
        adjustTargetForInflation: true,
        compoundsPerYear: 12,
      },
      2026
    );
    assert.equal(res.valid, true);
    assert.equal(res.futureCost, 179085);
    assert.equal(res.purchasingPowerOfTodayCost, 55839);
    assert.equal(res.annualRows.length, 11);
    assert.equal(res.annualRows[0].calendarYear, 2026);
    assert.equal(res.annualRows[10].calendarYear, 2036);
    assert.ok(res.nominalSavings > res.realSavings);
    assert.ok(res.realSavings > 0);
    assert.equal(res.effectiveTarget, 1790848);
    assert.equal(res.savingsGap + res.nominalSavings, res.effectiveTarget + res.surplus);
  });

  it('computes extra monthly saving needed to close a goal gap', () => {
    const zeroRateExtra = calcExtraMonthlyForGap(120000, 0, 10, 12);
    assert.equal(zeroRateExtra, 1000);
    assert.equal(calcExtraMonthlyForGap(0, 10, 10, 12), 0);
    const investedExtra = calcExtraMonthlyForGap(120000, 10, 10, 12);
    assert.ok(investedExtra < zeroRateExtra && investedExtra > 0);
  });

  it('projects preset and custom categories with weighted inflation', () => {
    const proj = calcCategoryProjections(
      [...DEFAULT_ANALYTICS_CATEGORIES, { id: 'c1', key: 'custom', customName: 'Pet Care', monthlyCost: 2000, inflationRate: 8, color: '#000' }],
      10
    );
    assert.equal(proj.rows.length, 6);
    assert.equal(proj.totalCurrentMonthly, 47000);
    assert.ok(proj.totalFutureMonthly > proj.totalCurrentMonthly);
    assert.ok(proj.weightedInflationPct >= 5 && proj.weightedInflationPct <= 11);
  });

  it('aggregates only real expenses into 12-month trend without fake values', () => {
    const ref = new Date(2026, 11, 26);
    const emptyTrend = buildActualMonthlySpendingTrend([], 'en', ref);
    assert.equal(emptyTrend.length, 12);
    assert.ok(emptyTrend.every((m) => m.actualSpend === 0));

    const expenses: ExpenseItem[] = [
      { id: '1', name: 'A', amount: 500, date: '2026-12-10', category: 'food', paymentMethod: 'upi', createdAt: '', updatedAt: '' },
      { id: '2', name: 'B', amount: 300, date: '2026-12-20', category: 'food', paymentMethod: 'cash', createdAt: '', updatedAt: '' },
      { id: '3', name: 'C', amount: 1200, date: '2026-10-05', category: 'bills', paymentMethod: 'card', createdAt: '', updatedAt: '' },
    ];
    const trend = buildActualMonthlySpendingTrend(expenses, 'te', ref);
    assert.equal(trend.find((m) => m.monthKey === '2026-12')?.actualSpend, 800);
    assert.equal(trend.find((m) => m.monthKey === '2026-10')?.actualSpend, 1200);
    assert.equal(trend.find((m) => m.monthKey === '2026-11')?.actualSpend, 0);
  });

  it('isolates storage keys per user and generates UTF-8 BOM CSV', () => {
    assert.notEqual(getAnalyticsScenariosStorageKey('u1'), getAnalyticsScenariosStorageKey('u2'));
    assert.notEqual(getAnalyticsCategoriesStorageKey(null), getAnalyticsCategoriesStorageKey('u1'));
    const csv = buildAnalyticsCsv(['Year', 'Label'], [['2026', 'ఖర్చు, "Test"']]);
    assert.ok(csv.startsWith('\uFEFF'));
    assert.ok(csv.includes('"ఖర్చు, ""Test"""'));
  });
});
