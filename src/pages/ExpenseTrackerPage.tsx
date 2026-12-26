import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  BarChart3,
  Calendar,
  CheckCircle2,
  Download,
  Edit3,
  Filter,
  PieChart as PieChartIcon,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import {
  EXPENSE_CATEGORIES,
  EXPENSE_I18N,
  PAYMENT_METHODS,
} from '../data/expenseI18n';
import {
  CATEGORY_COLORS,
  computeExpenseSummary,
  filterExpenses,
  findDuplicateExpense,
  formatExpenseCurrency,
  formatExpenseDate,
  formatShortMonth,
  getExpenseStorageKeys,
  toLocalDateISO,
  validateExpenseInput,
  type ExpenseFilters,
} from '../utils/expenses';
import { playSound } from '../utils/sound';
import type {
  ExpenseBudgets,
  ExpenseCategory,
  ExpenseItem,
  PaymentMethod,
} from '../types';

const INITIAL_FILTERS: ExpenseFilters = {
  search: '',
  category: 'all',
  paymentMethod: 'all',
  dateFrom: '',
  dateTo: '',
  minAmount: '',
  maxAmount: '',
};

function loadScopedExpenses(key: string): ExpenseItem[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ExpenseItem =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.amount === 'number' &&
        Number.isFinite(item.amount) &&
        item.amount > 0 &&
        typeof item.date === 'string'
    );
  } catch {
    return [];
  }
}

function loadScopedBudgets(key: string): ExpenseBudgets {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { weekly: 0, monthly: 0 };
    const parsed = JSON.parse(raw) as Partial<ExpenseBudgets>;
    return {
      weekly: typeof parsed.weekly === 'number' && Number.isFinite(parsed.weekly) && parsed.weekly > 0 ? parsed.weekly : 0,
      monthly: typeof parsed.monthly === 'number' && Number.isFinite(parsed.monthly) && parsed.monthly > 0 ? parsed.monthly : 0,
    };
  } catch {
    return { weekly: 0, monthly: 0 };
  }
}

export function ExpenseTrackerPage() {
  const { state, user } = useApp();
  const lang = state.language;
  const tx = EXPENSE_I18N[lang] ?? EXPENSE_I18N.en;

  const storageKeys = useMemo(() => getExpenseStorageKeys(user?.uid), [user?.uid]);

  const [items, setItems] = useState<ExpenseItem[]>(() => loadScopedExpenses(storageKeys.itemsKey));
  const [budgets, setBudgets] = useState<ExpenseBudgets>(() => loadScopedBudgets(storageKeys.budgetsKey));

  // Re-isolate data whenever the authenticated user changes
  useEffect(() => {
    setItems(loadScopedExpenses(storageKeys.itemsKey));
    setBudgets(loadScopedBudgets(storageKeys.budgetsKey));
  }, [storageKeys.itemsKey, storageKeys.budgetsKey]);

  // Persist expenses automatically
  useEffect(() => {
    try {
      localStorage.setItem(storageKeys.itemsKey, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items, storageKeys.itemsKey]);

  // Persist budgets automatically
  useEffect(() => {
    try {
      localStorage.setItem(storageKeys.budgetsKey, JSON.stringify(budgets));
    } catch {
      // Ignore storage quota issues
    }
  }, [budgets, storageKeys.budgetsKey]);

  // Form state
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(() => toLocalDateISO());
  const [category, setCategory] = useState<ExpenseCategory>('food');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [notes, setNotes] = useState('');
  const [formErrors, setFormErrors] = useState<{ name?: string; amount?: string; date?: string }>({});
  const [pendingDuplicate, setPendingDuplicate] = useState<ExpenseItem | null>(null);

  // Budget modal state
  const [budgetModalOpen, setBudgetModalOpen] = useState(false);
  const [weeklyDraft, setWeeklyDraft] = useState('');
  const [monthlyDraft, setMonthlyDraft] = useState('');
  const [budgetError, setBudgetError] = useState<string | null>(null);

  // Delete confirmation modal
  const [deleteTarget, setDeleteTarget] = useState<ExpenseItem | null>(null);

  // Filter state
  const [filters, setFilters] = useState<ExpenseFilters>(INITIAL_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

  // Toast feedback
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const summary = useMemo(() => computeExpenseSummary(items, budgets), [items, budgets]);
  const filteredItems = useMemo(() => filterExpenses(items, filters), [items, filters]);
  const recentItems = useMemo(
    () =>
      [...items]
        .sort((a, b) => (b.date !== a.date ? b.date.localeCompare(a.date) : b.createdAt.localeCompare(a.createdAt)))
        .slice(0, 5),
    [items]
  );

  const currentYear = new Date().getFullYear();

  const categoryChartData = useMemo(
    () =>
      summary.categoryBreakdown.map((entry) => ({
        name: tx.categories[entry.category],
        category: entry.category,
        value: entry.amount,
        sharePct: entry.sharePct,
        color: CATEGORY_COLORS[entry.category],
      })),
    [summary.categoryBreakdown, tx.categories]
  );

  const monthlyChartData = useMemo(
    () =>
      summary.monthlyBreakdown.map((m) => ({
        month: formatShortMonth(m.monthIndex, currentYear, lang),
        amount: m.amount,
      })),
    [summary.monthlyBreakdown, currentYear, lang]
  );

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setAmount('');
    setDate(toLocalDateISO());
    setCategory('food');
    setPaymentMethod('upi');
    setNotes('');
    setFormErrors({});
    setPendingDuplicate(null);
  };

  const openAddForm = () => {
    resetForm();
    setFormOpen(true);
    playSound('click');
  };

  const openEditForm = (item: ExpenseItem) => {
    setEditingId(item.id);
    setName(item.name);
    setAmount(String(item.amount));
    setDate(item.date);
    setCategory(item.category);
    setPaymentMethod(item.paymentMethod);
    setNotes(item.notes ?? '');
    setFormErrors({});
    setPendingDuplicate(null);
    setFormOpen(true);
    playSound('click');
  };

  const commitExpense = (candidate: ExpenseItem) => {
    if (editingId) {
      setItems((prev) => prev.map((it) => (it.id === editingId ? candidate : it)));
      showToast(tx.toastUpdated);
    } else {
      setItems((prev) => [candidate, ...prev]);
      showToast(tx.toastAdded);
    }
    playSound('success');
    resetForm();
    setFormOpen(false);
  };

  const handleSubmitExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateExpenseInput({ name, amount, date });
    const nextErrors: { name?: string; amount?: string; date?: string } = {};
    if (errs.name === 'required') nextErrors.name = tx.errNameRequired;
    if (errs.amount === 'invalid') nextErrors.amount = tx.errAmountInvalid;
    if (errs.amount === 'positive') nextErrors.amount = tx.errAmountPositive;
    if (errs.date === 'invalid') nextErrors.date = tx.errDateInvalid;

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      playSound('error');
      return;
    }

    const numericAmount = Math.round(Number(amount.trim()) * 100) / 100;
    const nowIso = new Date().toISOString();
    const existingItem = editingId ? items.find((i) => i.id === editingId) : undefined;
    const candidate: ExpenseItem = {
      id: editingId ?? `exp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim(),
      amount: numericAmount,
      date,
      category,
      paymentMethod,
      notes: notes.trim() || undefined,
      createdAt: existingItem?.createdAt ?? nowIso,
      updatedAt: nowIso,
    };

    const dup = findDuplicateExpense(items, candidate, editingId ?? undefined);
    if (dup) {
      setPendingDuplicate(candidate);
      playSound('notify');
      return;
    }

    commitExpense(candidate);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setItems((prev) => prev.filter((it) => it.id !== deleteTarget.id));
    setDeleteTarget(null);
    playSound('click');
    showToast(tx.toastDeleted);
  };

  const openBudgetModal = () => {
    setWeeklyDraft(budgets.weekly > 0 ? String(budgets.weekly) : '');
    setMonthlyDraft(budgets.monthly > 0 ? String(budgets.monthly) : '');
    setBudgetError(null);
    setBudgetModalOpen(true);
    playSound('click');
  };

  const handleSaveBudgets = (e: React.FormEvent) => {
    e.preventDefault();
    const w = weeklyDraft.trim() === '' ? 0 : Number(weeklyDraft.trim());
    const m = monthlyDraft.trim() === '' ? 0 : Number(monthlyDraft.trim());
    if (!Number.isFinite(w) || !Number.isFinite(m) || w < 0 || m < 0) {
      setBudgetError(tx.budgetValidationError);
      playSound('error');
      return;
    }
    setBudgets({
      weekly: Math.round(w * 100) / 100,
      monthly: Math.round(m * 100) / 100,
    });
    setBudgetModalOpen(false);
    playSound('success');
    showToast(tx.budgetSavedToast);
  };

  const handleExportCsv = () => {
    const header = [tx.colDate, tx.colName, tx.colCategory, tx.colPayment, tx.colAmount, tx.labelNotes];
    const rows = filteredItems.map((it) => [
      it.date,
      `"${it.name.replace(/"/g, '""')}"`,
      `"${tx.categories[it.category]}"`,
      `"${tx.paymentMethods[it.paymentMethod]}"`,
      String(it.amount),
      `"${(it.notes ?? '').replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pocketsaathi-expenses-${toLocalDateISO()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(tx.toastExported);
    playSound('coin');
  };

  const hasActiveFilters = Boolean(
    filters.search ||
      filters.category !== 'all' ||
      filters.paymentMethod !== 'all' ||
      filters.dateFrom ||
      filters.dateTo ||
      filters.minAmount ||
      filters.maxAmount
  );

  const renderBudgetCard = (
    title: string,
    status: typeof summary.weeklyBudget
  ) => {
    const barWidth = Math.min(100, Math.max(0, status.pct));
    const barColor =
      status.level === 'over'
        ? 'bg-rose-500'
        : status.level === 'warning'
          ? 'bg-amber-500'
          : 'bg-emerald-500';
    return (
      <div className="bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3 ps-4d-card">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {title}
          </h3>
          {status.level !== 'none' && (
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 tabular-nums">
              {status.pct}%
            </span>
          )}
        </div>

        {status.level === 'none' ? (
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {tx.budgetNotSet}
          </p>
        ) : (
          <>
            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                style={{ width: `${barWidth}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <p className="text-slate-500 dark:text-slate-400">{tx.budgetSetLabel}</p>
                <p className="font-mono font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {formatExpenseCurrency(status.limit, lang)}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">{tx.budgetSpentLabel}</p>
                <p className="font-mono font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                  {formatExpenseCurrency(status.spent, lang)}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">
                  {status.level === 'over' ? tx.budgetOverspentLabel : tx.budgetRemainingLabel}
                </p>
                <p
                  className={`font-mono font-bold tabular-nums ${
                    status.level === 'over'
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {formatExpenseCurrency(
                    status.level === 'over' ? status.overspentBy : status.remaining,
                    lang
                  )}
                </p>
              </div>
            </div>

            <div
              className={`flex items-center gap-2 text-xs font-medium rounded-xl px-3 py-2 ${
                status.level === 'over'
                  ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60'
                  : status.level === 'warning'
                    ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800/60'
                    : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60'
              }`}
              role={status.level === 'over' ? 'alert' : 'status'}
            >
              {status.level === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0" />
              )}
              <span>
                {status.level === 'over'
                  ? tx.budgetAlertOver
                  : status.level === 'warning'
                    ? tx.budgetAlertWarning
                    : tx.budgetOnTrack}
              </span>
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="ps-no-translate max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8" data-no-translate="true">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold shadow-xl ps-animate-in"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Hero Header */}
      <header className="ps-hero-mesh rounded-3xl text-white p-6 sm:p-8 shadow-xl space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-xs font-semibold text-emerald-200">
              <Wallet className="w-3.5 h-3.5" />
              <span>{tx.pageEyebrow}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {user ? tx.isolatedAccountBadge : tx.isolatedGuestBadge}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              {tx.pageTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
              {tx.pageSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-slate-950 font-bold text-sm shadow-lg transition-all cursor-pointer ps-btn-press"
            >
              <Plus className="w-4 h-4" />
              <span>{tx.addExpenseBtn}</span>
            </button>
            <button
              type="button"
              onClick={openBudgetModal}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              <TrendingUp className="w-4 h-4" />
              <span>{tx.setBudgetsBtn}</span>
            </button>
            {items.length > 0 && (
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{tx.exportCsvBtn}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 6 KPI Summary Cards */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {[
          { label: tx.totalToday, val: formatExpenseCurrency(summary.todayTotal, lang), accent: 'text-emerald-700 dark:text-emerald-400' },
          { label: tx.totalThisWeek, val: formatExpenseCurrency(summary.weekTotal, lang), accent: 'text-sky-700 dark:text-sky-400' },
          { label: tx.totalThisMonth, val: formatExpenseCurrency(summary.monthTotal, lang), accent: 'text-indigo-700 dark:text-indigo-400' },
          { label: tx.totalThisYear, val: formatExpenseCurrency(summary.yearTotal, lang), accent: 'text-purple-700 dark:text-purple-400' },
          { label: tx.avgDailySpending, val: formatExpenseCurrency(summary.avgDailyThisMonth, lang), accent: 'text-amber-700 dark:text-amber-400' },
          {
            label: tx.highestCategory,
            val: summary.highestCategory
              ? tx.categories[summary.highestCategory.category]
              : tx.noCategoryYet,
            sub: summary.highestCategory
              ? formatExpenseCurrency(summary.highestCategory.amount, lang)
              : undefined,
            accent: 'text-rose-700 dark:text-rose-400',
          },
        ].map((card) => (
          <div
            key={card.label}
            className="bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1 ps-4d-card"
          >
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
              {card.label}
            </p>
            <p className={`font-mono text-base sm:text-lg font-extrabold tabular-nums truncate ${card.accent}`}>
              {card.val}
            </p>
            {card.sub && (
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {card.sub}
              </p>
            )}
          </div>
        ))}
      </section>

      {/* Budget vs Actual Spending */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            {tx.budgetSectionTitle}
          </h2>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            {summary.totalCount} {tx.transactionsCount}
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {renderBudgetCard(tx.weeklyBudgetTitle, summary.weeklyBudget)}
          {renderBudgetCard(tx.monthlyBudgetTitle, summary.monthlyBudget)}
        </div>
      </section>

      {/* Interactive Charts */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-2.5">
            <PieChartIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {tx.categoryChartTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tx.categoryChartSubtitle}
              </p>
            </div>
          </div>

          {categoryChartData.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <PieChartIcon className="w-8 h-8 text-slate-300 dark:text-slate-600 mb-2" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {tx.chartEmptyTitle}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
                {tx.chartEmptyDesc}
              </p>
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="48%"
                    innerRadius={52}
                    outerRadius={84}
                    paddingAngle={2}
                  >
                    {categoryChartData.map((entry) => (
                      <Cell key={entry.category} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: unknown) => [
                      formatExpenseCurrency(Number(val), lang),
                      tx.chartAmountLabel,
                    ]}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-start gap-2.5">
            <BarChart3 className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                {tx.monthlyChartTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {tx.monthlyChartSubtitle} ({currentYear})
              </p>
            </div>
          </div>

          {summary.yearTotal === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <BarChart3 className="w-8 h-8 text-slate-300 dark:text-slate-600 mb-2" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {tx.chartEmptyTitle}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
                {tx.chartEmptyDesc}
              </p>
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.22} />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis
                    tickFormatter={(v) => `₹${Math.round(Number(v))}`}
                    tick={{ fontSize: 11 }}
                  />
                  <Tooltip
                    formatter={(val: unknown) => [
                      formatExpenseCurrency(Number(val), lang),
                      tx.chartAmountLabel,
                    ]}
                  />
                  <Bar
                    dataKey="amount"
                    name={tx.chartAmountLabel}
                    fill="#10b981"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </section>

      {/* Recent Transactions (only when user has data) */}
      {recentItems.length > 0 && (
        <section className="bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {tx.recentTitle}
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentItems.map((it) => (
              <div key={it.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: CATEGORY_COLORS[it.category] }}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {it.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {formatExpenseDate(it.date, lang)} · {tx.categories[it.category]} · {tx.paymentMethods[it.paymentMethod]}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
                  {formatExpenseCurrency(it.amount, lang)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search & Filters + Full Transaction History */}
      <section className="bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {tx.historyTitle}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {tx.filterShowingCount}: {filteredItems.length} / {items.length} {tx.transactionsCount}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                placeholder={tx.searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:border-emerald-600"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                showFilters || hasActiveFilters
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>{tx.filtersTitle}</span>
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => setFilters(INITIAL_FILTERS)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
              >
                {tx.filterClearBtn}
              </button>
            )}
          </div>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80">
            <select
              value={filters.category}
              onChange={(e) =>
                setFilters((f) => ({ ...f, category: e.target.value as ExpenseCategory | 'all' }))
              }
              aria-label={tx.labelCategory}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
            >
              <option value="all">{tx.filterAllCategories}</option>
              {EXPENSE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {tx.categories[c]}
                </option>
              ))}
            </select>
            <select
              value={filters.paymentMethod}
              onChange={(e) =>
                setFilters((f) => ({ ...f, paymentMethod: e.target.value as PaymentMethod | 'all' }))
              }
              aria-label={tx.labelPaymentMethod}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
            >
              <option value="all">{tx.filterAllPayments}</option>
              {PAYMENT_METHODS.map((pm) => (
                <option key={pm} value={pm}>
                  {tx.paymentMethods[pm]}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => setFilters((f) => ({ ...f, dateFrom: e.target.value }))}
              aria-label={tx.filterDateFrom}
              title={tx.filterDateFrom}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
            />
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => setFilters((f) => ({ ...f, dateTo: e.target.value }))}
              aria-label={tx.filterDateTo}
              title={tx.filterDateTo}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
            />
            <input
              type="number"
              min="0"
              value={filters.minAmount}
              onChange={(e) => setFilters((f) => ({ ...f, minAmount: e.target.value }))}
              placeholder={tx.filterMinAmount}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
            />
            <input
              type="number"
              min="0"
              value={filters.maxAmount}
              onChange={(e) => setFilters((f) => ({ ...f, maxAmount: e.target.value }))}
              placeholder={tx.filterMaxAmount}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm"
            />
          </div>
        )}

        {items.length === 0 ? (
          <div className="py-12 text-center space-y-3 rounded-xl bg-slate-50 dark:bg-slate-800/40">
            <Wallet className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
            <h3 className="font-display text-base font-bold text-slate-800 dark:text-slate-200">
              {tx.emptyTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto px-4">
              {tx.emptyDesc}
            </p>
            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{tx.addExpenseBtn}</span>
            </button>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-10 text-center space-y-2 rounded-xl bg-slate-50 dark:bg-slate-800/40">
            <Calendar className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
            <h3 className="font-display text-sm font-bold text-slate-800 dark:text-slate-200">
              {tx.emptyFilteredTitle}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {tx.emptyFilteredDesc}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-2 font-semibold whitespace-nowrap">{tx.colDate}</th>
                  <th className="py-3 px-2 font-semibold">{tx.colName}</th>
                  <th className="py-3 px-2 font-semibold">{tx.colCategory}</th>
                  <th className="py-3 px-2 font-semibold">{tx.colPayment}</th>
                  <th className="py-3 px-2 font-semibold text-right whitespace-nowrap">{tx.colAmount}</th>
                  <th className="py-3 px-2 font-semibold text-right whitespace-nowrap">{tx.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredItems.map((it) => (
                  <tr key={it.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-2 font-mono text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      {formatExpenseDate(it.date, lang)}
                    </td>
                    <td className="py-3 px-2">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">{it.name}</p>
                      {it.notes && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                          {it.notes}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: CATEGORY_COLORS[it.category] }}
                        />
                        {tx.categories[it.category]}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {tx.paymentMethods[it.paymentMethod]}
                    </td>
                    <td className="py-3 px-2 text-right font-mono font-bold text-slate-900 dark:text-slate-100 tabular-nums whitespace-nowrap">
                      {formatExpenseCurrency(it.amount, lang)}
                    </td>
                    <td className="py-3 px-2 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditForm(it)}
                          aria-label={tx.actionEdit}
                          title={tx.actionEdit}
                          className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(it)}
                          aria-label={tx.actionDelete}
                          title={tx.actionDelete}
                          className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Add / Edit Expense Modal (portaled to body so always centered in viewport) */}
      {formOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 ps-no-translate"
          data-no-translate="true"
          role="dialog"
          aria-modal="true"
          onClick={() => {
            setFormOpen(false);
            resetForm();
          }}
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden ps-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {editingId ? tx.formEditTitle : tx.formAddTitle}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setFormOpen(false);
                  resetForm();
                }}
                aria-label={tx.btnCancel}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitExpense} className="p-6 space-y-4">
              {pendingDuplicate && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 space-y-2.5">
                  <div className="flex items-start gap-2 text-amber-900 dark:text-amber-200">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <p className="font-bold">{tx.duplicateWarningTitle}</p>
                      <p className="mt-0.5">{tx.duplicateWarningDesc}</p>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setPendingDuplicate(null)}
                      className="px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 text-xs font-semibold cursor-pointer"
                    >
                      {tx.btnCancel}
                    </button>
                    <button
                      type="button"
                      onClick={() => commitExpense(pendingDuplicate)}
                      className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
                    >
                      {tx.duplicateConfirmBtn}
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label htmlFor="exp-name" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {tx.labelName}
                </label>
                <input
                  id="exp-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setFormErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder={tx.placeholderName}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-600"
                />
                {formErrors.name && (
                  <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                    {formErrors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label htmlFor="exp-amount" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {tx.labelAmount}
                  </label>
                  <input
                    id="exp-amount"
                    type="number"
                    step="0.01"
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                      setFormErrors((prev) => ({ ...prev, amount: undefined }));
                    }}
                    placeholder={tx.placeholderAmount}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono focus:outline-none focus:border-emerald-600"
                  />
                  {formErrors.amount && (
                    <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                      {formErrors.amount}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor="exp-date" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {tx.labelDate}
                  </label>
                  <input
                    id="exp-date"
                    type="date"
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setFormErrors((prev) => ({ ...prev, date: undefined }));
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-600"
                  />
                  {formErrors.date && (
                    <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                      {formErrors.date}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label htmlFor="exp-cat" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {tx.labelCategory}
                  </label>
                  <select
                    id="exp-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-600"
                  >
                    {EXPENSE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {tx.categories[c]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="exp-pm" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {tx.labelPaymentMethod}
                  </label>
                  <select
                    id="exp-pm"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-600"
                  >
                    {PAYMENT_METHODS.map((pm) => (
                      <option key={pm} value={pm}>
                        {tx.paymentMethods[pm]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="exp-notes" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {tx.labelNotes}
                </label>
                <textarea
                  id="exp-notes"
                  rows={2}
                  maxLength={300}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={tx.placeholderNotes}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setFormOpen(false);
                    resetForm();
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold cursor-pointer"
                >
                  {tx.btnCancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-600 hover:from-emerald-800 hover:to-teal-700 text-white text-sm font-bold shadow-sm cursor-pointer"
                >
                  {editingId ? tx.btnUpdateExpense : tx.btnSaveExpense}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Set Budgets Modal (portaled to body so always centered in viewport) */}
      {budgetModalOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 ps-no-translate"
          data-no-translate="true"
          role="dialog"
          aria-modal="true"
          onClick={() => setBudgetModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden ps-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {tx.budgetModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setBudgetModalOpen(false)}
                aria-label={tx.btnCancel}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveBudgets} className="p-6 space-y-4">
              {budgetError && (
                <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                  {budgetError}
                </p>
              )}
              <div className="space-y-1">
                <label htmlFor="budget-weekly" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {tx.budgetWeeklyInput}
                </label>
                <input
                  id="budget-weekly"
                  type="number"
                  min="0"
                  step="1"
                  value={weeklyDraft}
                  onChange={(e) => setWeeklyDraft(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="budget-monthly" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {tx.budgetMonthlyInput}
                </label>
                <input
                  id="budget-monthly"
                  type="number"
                  min="0"
                  step="1"
                  value={monthlyDraft}
                  onChange={(e) => setMonthlyDraft(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono focus:outline-none focus:border-emerald-600"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setBudgetModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold cursor-pointer"
                >
                  {tx.btnCancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold cursor-pointer"
                >
                  {tx.budgetSaveBtn}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Delete Confirmation Modal (portaled to body so always centered in viewport) */}
      {deleteTarget && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 ps-no-translate"
          data-no-translate="true"
          role="dialog"
          aria-modal="true"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 space-y-4 ps-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {tx.deleteConfirmTitle}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {tx.deleteConfirmDesc}
                </p>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-2">
                  {deleteTarget.name} · {formatExpenseCurrency(deleteTarget.amount, lang)}
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                {tx.btnCancel}
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
              >
                {tx.deleteConfirmBtn}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
