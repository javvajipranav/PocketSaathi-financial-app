export function formatINR(amount: number, showDecimals = false): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: showDecimals ? 2 : 0,
    minimumFractionDigits: showDecimals ? 2 : 0,
  }).format(safe);
}

export function formatCompactINR(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_00_00_000) return `${sign}₹${(abs / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `${sign}₹${(abs / 1_00_000).toFixed(2)} L`;
  if (abs >= 1_000) return `${sign}₹${(abs / 1_000).toFixed(1)}k`;
  return `${sign}₹${Math.round(abs)}`;
}

export function calcSimpleInterest(principal: number, annualRate: number, years: number) {
  const interest = (principal * annualRate * years) / 100;
  const total = principal + interest;
  const timeline = Array.from({ length: Math.max(1, Math.round(years)) + 1 }, (_, y) => ({
    year: `Y${y}`,
    principal: Math.round(principal),
    interest: Math.round((principal * annualRate * y) / 100),
    total: Math.round(principal + (principal * annualRate * y) / 100),
  }));
  return { interest, total, timeline };
}

export function calcCompoundInterest(
  principal: number,
  annualRate: number,
  years: number,
  compoundsPerYear: number
) {
  const r = annualRate / 100;
  const n = Math.max(1, compoundsPerYear);
  const total = principal * Math.pow(1 + r / n, n * years);
  const interest = total - principal;
  const timeline = Array.from({ length: Math.max(1, Math.round(years)) + 1 }, (_, y) => {
    const val = principal * Math.pow(1 + r / n, n * y);
    return {
      year: `Y${y}`,
      principal: Math.round(principal),
      interest: Math.round(val - principal),
      total: Math.round(val),
    };
  });
  return { total, interest, timeline };
}

export function calcSip(
  monthlyAmount: number,
  annualReturn: number,
  years: number,
  annualStepUpPct = 0
) {
  const months = Math.max(1, Math.round(years * 12));
  const monthlyRate = annualReturn / 12 / 100;
  let balance = 0;
  let invested = 0;
  let currentMonthly = monthlyAmount;
  const timeline: { year: string; invested: number; returns: number; value: number }[] = [
    { year: 'Y0', invested: 0, returns: 0, value: 0 },
  ];

  for (let m = 1; m <= months; m += 1) {
    if (m > 1 && (m - 1) % 12 === 0 && annualStepUpPct > 0) {
      currentMonthly *= 1 + annualStepUpPct / 100;
    }
    invested += currentMonthly;
    balance = (balance + currentMonthly) * (1 + monthlyRate);
    if (m % 12 === 0) {
      timeline.push({
        year: `Y${m / 12}`,
        invested: Math.round(invested),
        returns: Math.round(Math.max(0, balance - invested)),
        value: Math.round(balance),
      });
    }
  }

  return {
    invested: Math.round(invested),
    value: Math.round(balance),
    gains: Math.round(Math.max(0, balance - invested)),
    timeline,
  };
}

export function calcEmi(principal: number, annualRate: number, years: number) {
  const n = Math.max(1, Math.round(years * 12));
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? principal / n
      : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  const totalInterest = Math.max(0, totalPayment - principal);

  // Yearly amortization snapshot
  let remaining = principal;
  const schedule: { year: string; principalPaid: number; interestPaid: number; balance: number }[] = [];
  let yrPrincipal = 0;
  let yrInterest = 0;

  for (let m = 1; m <= n; m += 1) {
    const intPart = remaining * r;
    const prinPart = Math.min(remaining, emi - intPart);
    remaining = Math.max(0, remaining - prinPart);
    yrPrincipal += prinPart;
    yrInterest += intPart;
    if (m % 12 === 0 || m === n) {
      schedule.push({
        year: `Y${Math.ceil(m / 12)}`,
        principalPaid: Math.round(yrPrincipal),
        interestPaid: Math.round(yrInterest),
        balance: Math.round(remaining),
      });
      yrPrincipal = 0;
      yrInterest = 0;
    }
  }

  return {
    emi: Math.round(emi),
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalInterest),
    schedule,
  };
}

export function calcSavingsGoal(
  targetAmount: number,
  currentSaved: number,
  months: number,
  annualReturn: number
) {
  const n = Math.max(1, Math.round(months));
  const r = annualReturn / 12 / 100;
  const futureCurrent = currentSaved * Math.pow(1 + r, n);
  const gap = Math.max(0, targetAmount - futureCurrent);
  const monthlyNeeded =
    gap === 0
      ? 0
      : r === 0
        ? gap / n
        : (gap * r) / (Math.pow(1 + r, n) - 1);

  return {
    monthlyNeeded: Math.round(monthlyNeeded),
    futureCurrent: Math.round(futureCurrent),
    totalContribution: Math.round(currentSaved + monthlyNeeded * n),
    estimatedGains: Math.round(Math.max(0, targetAmount - (currentSaved + monthlyNeeded * n))),
  };
}

export function calcInflation(presentCost: number, inflationRate: number, years: number) {
  const futureCost = presentCost * Math.pow(1 + inflationRate / 100, years);
  const purchasingPowerOfTodayAmount = presentCost / Math.pow(1 + inflationRate / 100, years);
  const timeline = Array.from({ length: Math.max(1, Math.round(years)) + 1 }, (_, y) => ({
    year: `Y${y}`,
    cost: Math.round(presentCost * Math.pow(1 + inflationRate / 100, y)),
    power: Math.round(presentCost / Math.pow(1 + inflationRate / 100, y)),
  }));
  return {
    futureCost: Math.round(futureCost),
    purchasingPowerOfTodayAmount: Math.round(purchasingPowerOfTodayAmount),
    timeline,
  };
}

export const ILLUSTRATIVE_RATES_TO_INR: Record<string, { name: string; symbol: string; inrValue: number }> = {
  INR: { name: 'Indian Rupee', symbol: '₹', inrValue: 1 },
  USD: { name: 'US Dollar', symbol: '$', inrValue: 84.5 },
  EUR: { name: 'Euro', symbol: '€', inrValue: 91.2 },
  GBP: { name: 'British Pound', symbol: '£', inrValue: 107.8 },
  AED: { name: 'UAE Dirham', symbol: 'AED ', inrValue: 23.0 },
  SGD: { name: 'Singapore Dollar', symbol: 'S$', inrValue: 63.4 },
  JPY: { name: 'Japanese Yen', symbol: '¥', inrValue: 0.56 },
};

export function calcCurrency(amount: number, fromCode: string, toCode: string) {
  const from = ILLUSTRATIVE_RATES_TO_INR[fromCode] ?? ILLUSTRATIVE_RATES_TO_INR.INR;
  const to = ILLUSTRATIVE_RATES_TO_INR[toCode] ?? ILLUSTRATIVE_RATES_TO_INR.USD;
  const inr = amount * from.inrValue;
  const converted = inr / to.inrValue;
  const unitRate = from.inrValue / to.inrValue;
  return { converted, unitRate, symbol: to.symbol };
}

/**
 * Illustrative Indian New-Regime-style take-home pay estimate for budgeting education.
 * Always note users should verify exact current Budget slabs on incometax.gov.in.
 */
export function calcSalaryEstimate(
  annualCtc: number,
  employerPfAnnual: number,
  employeePfAnnual: number,
  monthlyProfTax: number
) {
  const grossAnnual = Math.max(0, annualCtc - employerPfAnnual);
  const standardDeduction = 75000;
  const taxable = Math.max(0, grossAnnual - standardDeduction);

  // Illustrative slab calculation (New Regime reference structure)
  let tax = 0;
  if (taxable > 1200000) {
    const brackets: [number, number, number][] = [
      [400000, 800000, 0.05],
      [800000, 1200000, 0.1],
      [1200000, 1600000, 0.15],
      [1600000, 2000000, 0.2],
      [2000000, 2400000, 0.25],
      [2400000, Infinity, 0.3],
    ];
    for (const [low, high, rate] of brackets) {
      if (taxable > low) {
        tax += (Math.min(taxable, high) - low) * rate;
      }
    }
  }
  const cess = tax * 0.04;
  const annualIncomeTax = Math.round(tax + cess);
  const annualProfTax = monthlyProfTax * 12;
  const annualNet = Math.max(0, grossAnnual - employeePfAnnual - annualIncomeTax - annualProfTax);

  return {
    monthlyGross: Math.round(grossAnnual / 12),
    monthlyEmployeePf: Math.round(employeePfAnnual / 12),
    monthlyIncomeTax: Math.round(annualIncomeTax / 12),
    monthlyProfTax: Math.round(monthlyProfTax),
    monthlyTakeHome: Math.round(annualNet / 12),
    annualIncomeTax,
    annualNet: Math.round(annualNet),
  };
}

/**
 * Maximum home/personal loan eligibility from monthly income, existing EMIs, rate & tenure.
 * Uses conservative FOIR (Fixed Obligation to Income Ratio, typically 40–50% in India).
 */
export function calcLoanEligibility(
  monthlyIncome: number,
  existingEmi: number,
  annualRate: number,
  tenureYears: number,
  foirPct = 45
) {
  const safeIncome = Math.max(0, monthlyIncome);
  const safeExisting = Math.max(0, existingEmi);
  const maxAllowedEmi = Math.max(0, (safeIncome * foirPct) / 100 - safeExisting);
  const n = Math.max(1, Math.round(tenureYears * 12));
  const r = Math.max(0, annualRate) / 12 / 100;
  const maxLoan =
    r === 0
      ? maxAllowedEmi * n
      : maxAllowedEmi * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n)));
  const totalPayable = maxAllowedEmi * n;
  const totalInterest = Math.max(0, totalPayable - maxLoan);
  return {
    maxAllowedEmi: Math.round(maxAllowedEmi),
    maxLoan: Math.round(maxLoan),
    totalPayable: Math.round(totalPayable),
    totalInterest: Math.round(totalInterest),
  };
}

/** Fixed Deposit maturity with quarterly compounding (standard Indian bank FD convention). */
export function calcFd(principal: number, annualRate: number, years: number, compoundsPerYear = 4) {
  const res = calcCompoundInterest(Math.max(0, principal), Math.max(0, annualRate), Math.max(0.25, years), compoundsPerYear);
  return {
    invested: Math.round(Math.max(0, principal)),
    interest: Math.round(res.interest),
    maturity: Math.round(res.total),
    timeline: res.timeline,
  };
}

/** Recurring Deposit maturity (quarterly compounding approximation used by Indian banks/Post Office). */
export function calcRd(monthlyDeposit: number, annualRate: number, months: number) {
  const safeMonthly = Math.max(0, monthlyDeposit);
  const n = Math.max(1, Math.round(months));
  const r = Math.max(0, annualRate) / 100;
  let total = 0;
  for (let m = 1; m <= n; m += 1) {
    const remainingYears = (n - m + 1) / 12;
    total += safeMonthly * Math.pow(1 + r / 4, 4 * remainingYears);
  }
  const invested = safeMonthly * n;
  const timeline = [];
  const totalYears = Math.max(1, Math.ceil(n / 12));
  for (let y = 1; y <= totalYears; y += 1) {
    const subMonths = Math.min(n, y * 12);
    let subTotal = 0;
    for (let m = 1; m <= subMonths; m += 1) {
      subTotal += safeMonthly * Math.pow(1 + r / 4, 4 * ((subMonths - m + 1) / 12));
    }
    timeline.push({
      year: `Y${y}`,
      invested: Math.round(safeMonthly * subMonths),
      interest: Math.round(Math.max(0, subTotal - safeMonthly * subMonths)),
      total: Math.round(subTotal),
    });
  }
  return {
    invested: Math.round(invested),
    interest: Math.round(Math.max(0, total - invested)),
    maturity: Math.round(total),
    timeline,
  };
}

/** Public Provident Fund (annual deposit, compounded annually; 15+ year tax-exempt reference model). */
export function calcPpf(yearlyDeposit: number, annualRate: number, years: number) {
  const safeYearly = Math.max(0, Math.min(150000, yearlyDeposit));
  const r = Math.max(0, annualRate) / 100;
  const t = Math.max(15, Math.round(years));
  let balance = 0;
  let invested = 0;
  const timeline = [{ year: 'Y0', invested: 0, interest: 0, total: 0 }];
  for (let y = 1; y <= t; y += 1) {
    invested += safeYearly;
    balance = (balance + safeYearly) * (1 + r);
    timeline.push({
      year: `Y${y}`,
      invested: Math.round(invested),
      interest: Math.round(Math.max(0, balance - invested)),
      total: Math.round(balance),
    });
  }
  return {
    invested: Math.round(invested),
    interest: Math.round(Math.max(0, balance - invested)),
    maturity: Math.round(balance),
    timeline,
  };
}

/** Retirement Corpus Estimator with inflation-adjusted monthly expense & required monthly SIP. */
export function calcRetirement(
  currentAge: number,
  retireAge: number,
  currentMonthlyExpense: number,
  inflationRate: number,
  postRetireYears: number,
  expectedReturn: number
) {
  const yearsToRetire = Math.max(1, Math.round(retireAge - currentAge));
  const futureMonthlyExpense = currentMonthlyExpense * Math.pow(1 + inflationRate / 100, yearsToRetire);
  const annualExpenseAtRetire = futureMonthlyExpense * 12;
  // Conservative real return during retirement (approx. 1.5% post-tax above inflation)
  const realReturn = 0.015;
  const requiredCorpus =
    annualExpenseAtRetire * ((1 - Math.pow(1 + realReturn, -Math.max(5, postRetireYears))) / realReturn);

  const n = yearsToRetire * 12;
  const r = Math.max(0, expectedReturn) / 12 / 100;
  const requiredMonthlySip =
    r === 0
      ? requiredCorpus / n
      : (requiredCorpus * r) / (Math.pow(1 + r, n) - 1);

  const timeline = [];
  let running = 0;
  for (let y = 1; y <= yearsToRetire; y += 1) {
    for (let m = 0; m < 12; m += 1) {
      running = (running + requiredMonthlySip) * (1 + r);
    }
    timeline.push({
      year: `Age ${currentAge + y}`,
      corpus: Math.round(running),
      invested: Math.round(requiredMonthlySip * y * 12),
    });
  }

  return {
    yearsToRetire,
    futureMonthlyExpense: Math.round(futureMonthlyExpense),
    requiredCorpus: Math.round(requiredCorpus),
    requiredMonthlySip: Math.round(requiredMonthlySip),
    timeline,
  };
}

/**
 * Educational New vs Old Tax Regime comparison (illustrative slab structure).
 * Always remind users to verify current Union Budget slabs at incometax.gov.in.
 */
export function calcIncomeTaxComparison(
  annualIncome: number,
  deductions80C: number,
  deductions80D: number,
  hraOrHomeLoan: number
) {
  const safeIncome = Math.max(0, annualIncome);

  // New Regime illustrative model
  const newTaxable = Math.max(0, safeIncome - 75000);
  let newTax = 0;
  if (newTaxable > 1200000) {
    const brackets: [number, number, number][] = [
      [400000, 800000, 0.05],
      [800000, 1200000, 0.1],
      [1200000, 1600000, 0.15],
      [1600000, 2000000, 0.2],
      [2000000, 2400000, 0.25],
      [2400000, Infinity, 0.3],
    ];
    for (const [low, high, rate] of brackets) {
      if (newTaxable > low) newTax += (Math.min(newTaxable, high) - low) * rate;
    }
  }
  const newTotal = Math.round(newTax * 1.04);

  // Old Regime illustrative model
  const oldDeductions = 50000 + Math.min(150000, Math.max(0, deductions80C)) + Math.min(100000, Math.max(0, deductions80D)) + Math.max(0, hraOrHomeLoan);
  const oldTaxable = Math.max(0, safeIncome - oldDeductions);
  let oldTax = 0;
  if (oldTaxable > 500000) {
    const brackets: [number, number, number][] = [
      [250000, 500000, 0.05],
      [500000, 1000000, 0.2],
      [1000000, Infinity, 0.3],
    ];
    for (const [low, high, rate] of brackets) {
      if (oldTaxable > low) oldTax += (Math.min(oldTaxable, high) - low) * rate;
    }
  }
  const oldTotal = Math.round(oldTax * 1.04);

  return {
    newTaxable: Math.round(newTaxable),
    newTotal,
    oldTaxable: Math.round(oldTaxable),
    oldTotal,
    recommended: newTotal <= oldTotal ? 'New Regime' : 'Old Regime',
    savings: Math.abs(newTotal - oldTotal),
  };
}

