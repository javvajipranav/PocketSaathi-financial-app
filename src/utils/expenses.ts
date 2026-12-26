import type {
  ExpenseBudgets,
  ExpenseCategory,
  ExpenseItem,
  Language,
  PaymentMethod,
} from '../types';

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  food: '#10b981',
  groceries: '#0ea5e9',
  transport: '#f59e0b',
  bills: '#8b5cf6',
  rent: '#ec4899',
  shopping: '#f97316',
  health: '#ef4444',
  education: '#14b8a6',
  entertainment: '#6366f1',
  other: '#64748b',
};

export function getExpenseStorageKeys(userId: string | null | undefined) {
  const scope = userId && userId.trim() ? userId.replace(/[^a-zA-Z0-9_-]/g, '') : 'guest';
  return {
    itemsKey: `pocketsaathi_v2_expenses_${scope}`,
    budgetsKey: `pocketsaathi_v2_expense_budgets_${scope}`,
  };
}

export function getLocaleCode(lang: Language): string {
  switch (lang) {
    case 'te':
      return 'te-IN';
    case 'hi':
      return 'hi-IN';
    case 'ta':
      return 'ta-IN';
    default:
      return 'en-IN';
  }
}

export function formatExpenseCurrency(amount: number, lang: Language): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat(getLocaleCode(lang), {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: safe % 1 === 0 ? 0 : 2,
    minimumFractionDigits: safe % 1 === 0 ? 0 : 2,
  }).format(safe);
}

export function formatExpenseDate(dateStr: string, lang: Language): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat(getLocaleCode(lang), {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(dt);
}

export function formatShortMonth(monthIndex: number, year: number, lang: Language): string {
  const dt = new Date(year, monthIndex, 1);
  return new Intl.DateTimeFormat(getLocaleCode(lang), { month: 'short' }).format(dt);
}

export function toLocalDateISO(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export interface ExpenseValidationErrors {
  name?: 'required';
  amount?: 'invalid' | 'positive';
  date?: 'invalid';
}

export function validateExpenseInput(input: {
  name: string;
  amount: string | number;
  date: string;
}): ExpenseValidationErrors {
  const errors: ExpenseValidationErrors = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'required';
  }
  const num = typeof input.amount === 'number' ? input.amount : Number(String(input.amount).trim());
  if (!Number.isFinite(num) || String(input.amount).trim() === '') {
    errors.amount = 'invalid';
  } else if (num <= 0) {
    errors.amount = 'positive';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.date = 'invalid';
  } else {
    const [y, m, d] = input.date.split('-').map(Number);
    const parsed = new Date(y, m - 1, d);
    if (parsed.getFullYear() !== y || parsed.getMonth() !== m - 1 || parsed.getDate() !== d) {
      errors.date = 'invalid';
    }
  }
  return errors;
}

export function findDuplicateExpense(
  existing: ExpenseItem[],
  candidate: {
    name: string;
    amount: number;
    date: string;
    category: ExpenseCategory;
  },
  excludeId?: string
): ExpenseItem | undefined {
  const cleanName = candidate.name.trim().toLowerCase();
  return existing.find(
    (item) =>
      item.id !== excludeId &&
      item.name.trim().toLowerCase() === cleanName &&
      Math.abs(item.amount - candidate.amount) < 0.001 &&
      item.date === candidate.date &&
      item.category === candidate.category
  );
}

export interface ExpenseFilters {
  search: string;
  category: ExpenseCategory | 'all';
  paymentMethod: PaymentMethod | 'all';
  dateFrom: string;
  dateTo: string;
  minAmount: string;
  maxAmount: string;
}

export function filterExpenses(items: ExpenseItem[], filters: ExpenseFilters): ExpenseItem[] {
  const q = filters.search.trim().toLowerCase();
  const min = filters.minAmount.trim() !== '' ? Number(filters.minAmount) : null;
  const max = filters.maxAmount.trim() !== '' ? Number(filters.maxAmount) : null;

  return items
    .filter((item) => {
      if (filters.category !== 'all' && item.category !== filters.category) return false;
      if (filters.paymentMethod !== 'all' && item.paymentMethod !== filters.paymentMethod) return false;
      if (filters.dateFrom && item.date < filters.dateFrom) return false;
      if (filters.dateTo && item.date > filters.dateTo) return false;
      if (min !== null && Number.isFinite(min) && item.amount < min) return false;
      if (max !== null && Number.isFinite(max) && item.amount > max) return false;
      if (q) {
        const hay = `${item.name} ${item.notes ?? ''} ${item.category} ${item.paymentMethod}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => (b.date !== a.date ? b.date.localeCompare(a.date) : b.createdAt.localeCompare(a.createdAt)));
}

export interface BudgetStatus {
  limit: number;
  spent: number;
  remaining: number;
  overspentBy: number;
  pct: number;
  level: 'none' | 'ok' | 'warning' | 'over';
}

export function computeBudgetStatus(limit: number, spent: number): BudgetStatus {
  const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : 0;
  const safeSpent = Number.isFinite(spent) && spent > 0 ? spent : 0;
  if (safeLimit === 0) {
    return { limit: 0, spent: safeSpent, remaining: 0, overspentBy: 0, pct: 0, level: 'none' };
  }
  const diff = safeLimit - safeSpent;
  const pct = Math.round((safeSpent / safeLimit) * 100);
  return {
    limit: safeLimit,
    spent: safeSpent,
    remaining: Math.max(0, diff),
    overspentBy: Math.max(0, -diff),
    pct,
    level: safeSpent > safeLimit ? 'over' : pct >= 80 ? 'warning' : 'ok',
  };
}

export interface ExpenseSummary {
  todayTotal: number;
  weekTotal: number;
  monthTotal: number;
  yearTotal: number;
  avgDailyThisMonth: number;
  highestCategory: { category: ExpenseCategory; amount: number } | null;
  categoryBreakdown: Array<{ category: ExpenseCategory; amount: number; sharePct: number }>;
  monthlyBreakdown: Array<{ monthIndex: number; amount: number }>;
  weeklyBudget: BudgetStatus;
  monthlyBudget: BudgetStatus;
  totalCount: number;
}

/**
 * Computes accurate daily, weekly (Mon–Sun), monthly, and yearly totals relative to `referenceDate`.
 */
export function computeExpenseSummary(
  items: ExpenseItem[],
  budgets: ExpenseBudgets,
  referenceDate: Date = new Date()
): ExpenseSummary {
  const todayISO = toLocalDateISO(referenceDate);
  const year = referenceDate.getFullYear();
  const month = referenceDate.getMonth();
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}-`;
  const yearPrefix = `${year}-`;

  // Monday as start of week (ISO week standard in India/international)
  const dayOfWeek = referenceDate.getDay(); // 0=Sun..6=Sat
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const weekStart = new Date(year, month, referenceDate.getDate() + diffToMonday);
  const weekEnd = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 6);
  const weekStartISO = toLocalDateISO(weekStart);
  const weekEndISO = toLocalDateISO(weekEnd);

  let todayTotal = 0;
  let weekTotal = 0;
  let monthTotal = 0;
  let yearTotal = 0;
  const categoryMap = new Map<ExpenseCategory, number>();
  const monthlyTotals = new Array<number>(12).fill(0);

  for (const item of items) {
    if (!Number.isFinite(item.amount) || item.amount <= 0) continue;
    if (item.date === todayISO) {
      todayTotal += item.amount;
    }
    if (item.date >= weekStartISO && item.date <= weekEndISO) {
      weekTotal += item.amount;
    }
    if (item.date.startsWith(monthPrefix)) {
      monthTotal += item.amount;
      categoryMap.set(item.category, (categoryMap.get(item.category) ?? 0) + item.amount);
    }
    if (item.date.startsWith(yearPrefix)) {
      yearTotal += item.amount;
      const mIdx = Number(item.date.slice(5, 7)) - 1;
      if (mIdx >= 0 && mIdx < 12) {
        monthlyTotals[mIdx] += item.amount;
      }
    }
  }

  const daysElapsedThisMonth = Math.max(1, referenceDate.getDate());
  const avgDailyThisMonth = Math.round((monthTotal / daysElapsedThisMonth) * 100) / 100;

  const categoryBreakdown = Array.from(categoryMap.entries())
    .map(([category, amount]) => ({
      category,
      amount: Math.round(amount * 100) / 100,
      sharePct: monthTotal > 0 ? Math.round((amount / monthTotal) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  const highestCategory =
    categoryBreakdown.length > 0
      ? { category: categoryBreakdown[0].category, amount: categoryBreakdown[0].amount }
      : null;

  const monthlyBreakdown = monthlyTotals.map((amt, monthIndex) => ({
    monthIndex,
    amount: Math.round(amt * 100) / 100,
  }));

  return {
    todayTotal: Math.round(todayTotal * 100) / 100,
    weekTotal: Math.round(weekTotal * 100) / 100,
    monthTotal: Math.round(monthTotal * 100) / 100,
    yearTotal: Math.round(yearTotal * 100) / 100,
    avgDailyThisMonth,
    highestCategory,
    categoryBreakdown,
    monthlyBreakdown,
    weeklyBudget: computeBudgetStatus(budgets.weekly, weekTotal),
    monthlyBudget: computeBudgetStatus(budgets.monthly, monthTotal),
    totalCount: items.length,
  };
}
