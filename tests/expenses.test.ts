import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  computeBudgetStatus,
  computeExpenseSummary,
  filterExpenses,
  findDuplicateExpense,
  formatExpenseCurrency,
  formatExpenseDate,
  getExpenseStorageKeys,
  validateExpenseInput,
} from '../src/utils/expenses.ts';
import type { ExpenseItem } from '../src/types.ts';

function makeExpense(overrides: Partial<ExpenseItem> = {}): ExpenseItem {
  return {
    id: overrides.id ?? 'exp_1',
    name: overrides.name ?? 'Lunch',
    amount: overrides.amount ?? 250,
    date: overrides.date ?? '2026-12-26',
    category: overrides.category ?? 'food',
    paymentMethod: overrides.paymentMethod ?? 'upi',
    notes: overrides.notes,
    createdAt: overrides.createdAt ?? '2026-12-26T10:00:00.000Z',
    updatedAt: overrides.updatedAt ?? '2026-12-26T10:00:00.000Z',
  };
}

describe('Expense Tracker math, validation & isolation', () => {
  it('isolates storage keys per authenticated user vs guest', () => {
    const guest = getExpenseStorageKeys(null);
    const alice = getExpenseStorageKeys('uid_alice');
    const bob = getExpenseStorageKeys('uid_bob');
    assert.notEqual(guest.itemsKey, alice.itemsKey);
    assert.notEqual(alice.itemsKey, bob.itemsKey);
    assert.notEqual(alice.budgetsKey, bob.budgetsKey);
  });

  it('validates empty names, zero/negative amounts, invalid numbers, and invalid dates', () => {
    assert.equal(validateExpenseInput({ name: 'a', amount: '100', date: '2026-12-26' }).name, 'required');
    assert.equal(validateExpenseInput({ name: 'Tea', amount: '', date: '2026-12-26' }).amount, 'invalid');
    assert.equal(validateExpenseInput({ name: 'Tea', amount: '0', date: '2026-12-26' }).amount, 'positive');
    assert.equal(validateExpenseInput({ name: 'Tea', amount: '-50', date: '2026-12-26' }).amount, 'positive');
    assert.equal(validateExpenseInput({ name: 'Tea', amount: '20', date: '2026-02-30' }).date, 'invalid');
    assert.deepEqual(validateExpenseInput({ name: 'Tea', amount: '20', date: '2026-12-26' }), {});
  });

  it('detects duplicate transactions while ignoring the item being edited', () => {
    const existing = [makeExpense({ id: 'exp_1', name: 'Metro Pass', amount: 500, date: '2026-12-26', category: 'transport' })];
    assert.ok(findDuplicateExpense(existing, { name: ' metro pass ', amount: 500, date: '2026-12-26', category: 'transport' }));
    assert.equal(findDuplicateExpense(existing, { name: 'Metro Pass', amount: 500, date: '2026-12-26', category: 'transport' }, 'exp_1'), undefined);
    assert.equal(findDuplicateExpense(existing, { name: 'Metro Pass', amount: 501, date: '2026-12-26', category: 'transport' }), undefined);
  });

  it('computes accurate daily, weekly (Mon–Sun), monthly, yearly, avg daily, and top category', () => {
    // Saturday 2026-12-26 -> week is Mon 2026-12-21 .. Sun 2026-12-27
    const ref = new Date(2026, 11, 26);
    const items: ExpenseItem[] = [
      makeExpense({ id: '1', name: 'Lunch', amount: 260, date: '2026-12-26', category: 'food' }), // today + week + month + year
      makeExpense({ id: '2', name: 'Cab', amount: 400, date: '2026-12-22', category: 'transport' }), // week + month + year
      makeExpense({ id: '3', name: 'Groceries', amount: 2000, date: '2026-12-05', category: 'groceries' }), // month + year
      makeExpense({ id: '4', name: 'Books', amount: 1000, date: '2026-06-15', category: 'education' }), // year only
      makeExpense({ id: '5', name: 'Old Rent', amount: 8000, date: '2025-12-26', category: 'rent' }), // previous year
    ];

    const summary = computeExpenseSummary(items, { weekly: 800, monthly: 2500 }, ref);
    assert.equal(summary.todayTotal, 260);
    assert.equal(summary.weekTotal, 660);
    assert.equal(summary.monthTotal, 2660);
    assert.equal(summary.yearTotal, 3660);
    assert.equal(summary.avgDailyThisMonth, Math.round((2660 / 26) * 100) / 100);
    assert.deepEqual(summary.highestCategory, { category: 'groceries', amount: 2000 });
    assert.equal(summary.weeklyBudget.level, 'warning'); // 660 / 800 = 82.5%
    assert.equal(summary.weeklyBudget.remaining, 140);
    assert.equal(summary.monthlyBudget.level, 'over'); // 2660 > 2500
    assert.equal(summary.monthlyBudget.overspentBy, 160);
  });

  it('computes budget statuses cleanly for none, ok, warning, and over', () => {
    assert.equal(computeBudgetStatus(0, 500).level, 'none');
    assert.equal(computeBudgetStatus(1000, 400).level, 'ok');
    assert.equal(computeBudgetStatus(1000, 800).level, 'warning');
    assert.equal(computeBudgetStatus(1000, 1200).level, 'over');
  });

  it('filters by search, category, payment method, date range, and amount', () => {
    const items = [
      makeExpense({ id: '1', name: 'Coffee', amount: 120, date: '2026-12-20', category: 'food', paymentMethod: 'upi' }),
      makeExpense({ id: '2', name: 'Rice Bag', amount: 1200, date: '2026-12-24', category: 'groceries', paymentMethod: 'card' }),
      makeExpense({ id: '3', name: 'Doctor Visit', amount: 800, date: '2026-12-26', category: 'health', paymentMethod: 'cash', notes: 'clinic' }),
    ];

    const res = filterExpenses(items, {
      search: 'clinic',
      category: 'health',
      paymentMethod: 'cash',
      dateFrom: '2026-12-21',
      dateTo: '2026-12-26',
      minAmount: '500',
      maxAmount: '1000',
    });
    assert.equal(res.length, 1);
    assert.equal(res[0].id, '3');
  });

  it('formats currency and dates across all four supported locales', () => {
    for (const lang of ['en', 'te', 'hi', 'ta'] as const) {
      assert.match(formatExpenseCurrency(1250, lang), /₹/);
      assert.ok(formatExpenseDate('2026-12-26', lang).length >= 6);
    }
  });
});
