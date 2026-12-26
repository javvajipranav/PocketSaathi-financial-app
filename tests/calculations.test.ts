import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calcCompoundInterest,
  calcCurrency,
  calcEmi,
  calcFd,
  calcIncomeTaxComparison,
  calcInflation,
  calcLoanEligibility,
  calcPpf,
  calcRd,
  calcRetirement,
  calcSalaryEstimate,
  calcSavingsGoal,
  calcSimpleInterest,
  calcSip,
  formatCompactINR,
  formatINR,
} from '../src/utils/calculations.ts';

describe('PocketSaathi financial calculation formulas', () => {
  it('formats INR and compact INR amounts cleanly', () => {
    assert.match(formatINR(125000), /1,25,000/);
    assert.equal(formatCompactINR(25000000), '₹2.50 Cr');
    assert.equal(formatCompactINR(350000), '₹3.50 L');
    assert.equal(formatCompactINR(12000), '₹12.0k');
  });

  it('computes Simple Interest accurately', () => {
    const res = calcSimpleInterest(10000, 10, 2);
    assert.equal(res.interest, 2000);
    assert.equal(res.total, 12000);
    assert.equal(res.timeline.length, 3);
  });

  it('computes Compound Interest accurately', () => {
    const res = calcCompoundInterest(10000, 10, 2, 1);
    assert.equal(Math.round(res.total), 12100);
    assert.equal(Math.round(res.interest), 2100);
    assert.equal(res.timeline[0].total, 10000);
  });

  it('computes SIP growth with and without step-up', () => {
    const flat = calcSip(5000, 12, 10, 0);
    const stepUp = calcSip(5000, 12, 10, 10);
    assert.equal(flat.invested, 600000);
    assert.ok(flat.value > flat.invested);
    assert.equal(flat.value, flat.invested + flat.gains);
    assert.ok(stepUp.invested > flat.invested);
    assert.ok(stepUp.value > flat.value);
    assert.equal(flat.timeline.length, 11);
  });

  it('computes EMI and amortizes balance to zero', () => {
    const res = calcEmi(500000, 10, 5);
    assert.equal(res.emi, 10624);
    assert.equal(res.schedule.length, 5);
    assert.equal(res.schedule[res.schedule.length - 1].balance, 0);

    const zeroRate = calcEmi(120000, 0, 1);
    assert.equal(zeroRate.emi, 10000);
    assert.equal(zeroRate.totalInterest, 0);
  });

  it('computes Savings Goal monthly requirement', () => {
    const cash = calcSavingsGoal(120000, 0, 12, 0);
    assert.equal(cash.monthlyNeeded, 10000);

    const met = calcSavingsGoal(50000, 60000, 12, 6);
    assert.equal(met.monthlyNeeded, 0);
  });

  it('computes Inflation future cost and purchasing power', () => {
    const res = calcInflation(100000, 6, 10);
    assert.equal(res.futureCost, 179085);
    assert.equal(res.purchasingPowerOfTodayAmount, 55839);
  });

  it('converts currency using illustrative rates', () => {
    const res = calcCurrency(8450, 'INR', 'USD');
    assert.equal(Math.round(res.converted), 100);
  });

  it('computes Salary Take-Home estimate and handles zero-tax threshold', () => {
    const res = calcSalaryEstimate(1200000, 21600, 21600, 200);
    assert.equal(res.annualIncomeTax, 0);
    assert.ok(res.monthlyTakeHome > 0);
    assert.ok(res.monthlyTakeHome < res.monthlyGross);
  });

  it('computes Loan Eligibility with FOIR cap', () => {
    const res = calcLoanEligibility(100000, 10000, 9, 20, 45);
    assert.equal(res.maxAllowedEmi, 35000);
    assert.ok(res.maxLoan > 3000000);

    const maxedOut = calcLoanEligibility(50000, 30000, 10, 10, 45);
    assert.equal(maxedOut.maxAllowedEmi, 0);
    assert.equal(maxedOut.maxLoan, 0);
  });

  it('computes FD, RD, and PPF maturities', () => {
    const fd = calcFd(100000, 7, 5, 4);
    assert.equal(fd.invested, 100000);
    assert.ok(fd.maturity > 140000);

    const rd = calcRd(5000, 7, 24);
    assert.equal(rd.invested, 120000);
    assert.ok(rd.maturity > 120000);

    const ppf = calcPpf(150000, 7.1, 15);
    assert.equal(ppf.invested, 2250000);
    assert.ok(ppf.maturity > 4000000);
  });

  it('computes Retirement corpus and required SIP', () => {
    const res = calcRetirement(30, 60, 40000, 6, 25, 11);
    assert.equal(res.yearsToRetire, 30);
    assert.ok(res.futureMonthlyExpense > 200000);
    assert.ok(res.requiredCorpus > 50000000);
    assert.ok(res.requiredMonthlySip > 10000);
  });

  it('compares New vs Old income tax regimes', () => {
    const res = calcIncomeTaxComparison(1800000, 150000, 50000, 200000);
    assert.ok(res.newTotal > 0);
    assert.ok(res.oldTotal > 0);
    assert.ok(res.recommended === 'New Regime' || res.recommended === 'Old Regime');
    assert.equal(res.savings, Math.abs(res.newTotal - res.oldTotal));
  });
});
