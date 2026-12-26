import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  BarChart3,
  BookmarkPlus,
  CheckCircle2,
  Download,
  Layers,
  LineChart as LineChartIcon,
  PieChart as PieChartIcon,
  Plus,
  Printer,
  RotateCcw,
  ShieldCheck,
  Target,
  Trash2,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ANALYTICS_I18N } from '../data/analyticsI18n';
import {
  CUSTOM_CATEGORY_PALETTE,
  DEFAULT_ANALYTICS_CATEGORIES,
  DEFAULT_ANALYTICS_INPUT,
  buildActualMonthlySpendingTrend,
  buildAnalyticsCsv,
  calcAdvancedFinancialProjection,
  calcCategoryProjections,
  getAnalyticsCategoriesStorageKey,
  getAnalyticsScenariosStorageKey,
  type AnalyticsCategoryItem,
  type AnalyticsInput,
  type SavedAnalyticsScenario,
} from '../utils/financialAnalytics';
import {
  formatExpenseCurrency,
  getExpenseStorageKeys,
} from '../utils/expenses';
import { playSound } from '../utils/sound';
import type { ExpenseItem } from '../types';

function loadJsonArray<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

function loadUserExpenses(uid: string | undefined): ExpenseItem[] {
  const { itemsKey } = getExpenseStorageKeys(uid);
  return loadJsonArray<ExpenseItem>(itemsKey, []).filter(
    (item) =>
      item &&
      typeof item.id === 'string' &&
      typeof item.amount === 'number' &&
      Number.isFinite(item.amount) &&
      item.amount > 0 &&
      typeof item.date === 'string'
  );
}

type AnalyticsTab = 'overview' | 'categories' | 'scenarios' | 'table';

export function FinancialAnalyticsPage() {
  const { state, user } = useApp();
  const lang = state.language;
  const tx = ANALYTICS_I18N[lang] ?? ANALYTICS_I18N.en;

  const scenariosKey = useMemo(() => getAnalyticsScenariosStorageKey(user?.uid), [user?.uid]);
  const categoriesKey = useMemo(() => getAnalyticsCategoriesStorageKey(user?.uid), [user?.uid]);

  const [input, setInput] = useState<AnalyticsInput>(DEFAULT_ANALYTICS_INPUT);
  const [activeTab, setActiveTab] = useState<AnalyticsTab>('overview');
  const [categories, setCategories] = useState<AnalyticsCategoryItem[]>(() =>
    loadJsonArray(categoriesKey, DEFAULT_ANALYTICS_CATEGORIES)
  );
  const [scenarios, setScenarios] = useState<SavedAnalyticsScenario[]>(() =>
    loadJsonArray(scenariosKey, [])
  );
  const [selectedScenarioIds, setSelectedScenarioIds] = useState<string[]>([]);
  const [scenarioName, setScenarioName] = useState('');
  const [catViewMode, setCatViewMode] = useState<'today' | 'future'>('today');

  // Custom category form state
  const [newCatName, setNewCatName] = useState('');
  const [newCatCost, setNewCatCost] = useState('');
  const [newCatInflation, setNewCatInflation] = useState('6.5');
  const [newCatError, setNewCatError] = useState<string | null>(null);

  // Confirm delete modals
  const [deleteScenarioTarget, setDeleteScenarioTarget] = useState<SavedAnalyticsScenario | null>(null);
  const [deleteCatTarget, setDeleteCatTarget] = useState<AnalyticsCategoryItem | null>(null);

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((p) => (p === msg ? null : p)), 2800);
  };

  // Re-scope saved data when auth user changes
  useEffect(() => {
    const nextCats = loadJsonArray(categoriesKey, DEFAULT_ANALYTICS_CATEGORIES);
    const nextScenarios = loadJsonArray<SavedAnalyticsScenario>(scenariosKey, []);
    setCategories(nextCats);
    setScenarios(nextScenarios);
    setSelectedScenarioIds(nextScenarios.slice(0, 3).map((s) => s.id));
  }, [categoriesKey, scenariosKey]);

  useEffect(() => {
    try {
      localStorage.setItem(categoriesKey, JSON.stringify(categories));
    } catch {
      // Ignore storage quota errors
    }
  }, [categories, categoriesKey]);

  useEffect(() => {
    try {
      localStorage.setItem(scenariosKey, JSON.stringify(scenarios));
    } catch {
      // Ignore storage quota errors
    }
  }, [scenarios, scenariosKey]);

  // Real user expenses from Expense Tracker (isolated per UID; never fake data)
  const actualExpenses = useMemo(() => loadUserExpenses(user?.uid), [user?.uid]);
  const monthlyTrend = useMemo(
    () => buildActualMonthlySpendingTrend(actualExpenses, lang),
    [actualExpenses, lang]
  );
  const hasActualTrendData = useMemo(
    () => monthlyTrend.some((m) => m.actualSpend > 0),
    [monthlyTrend]
  );

  // Deterministic core calculations
  const projection = useMemo(() => calcAdvancedFinancialProjection(input), [input]);
  const categoryProj = useMemo(
    () => calcCategoryProjections(categories, projection.valid ? input.years : 10),
    [categories, input.years, projection.valid]
  );

  const errorForField = (field: keyof AnalyticsInput): string | null => {
    const err = projection.errors.find((e) => e.field === field);
    if (!err) return null;
    if (err.code === 'invalid') return tx.errInvalid;
    if (err.code === 'negative') return tx.errNegative;
    if (field === 'years') return tx.errRangeYears;
    return tx.errRangeRate;
  };

  const formatAmt = (val: number) => formatExpenseCurrency(val, lang);
  const compactAmt = (val: number) => {
    const abs = Math.abs(val);
    const sign = val < 0 ? '-' : '';
    if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(1)}Cr`;
    if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(1)}L`;
    if (abs >= 1000) return `${sign}₹${(abs / 1000).toFixed(0)}k`;
    return `${sign}₹${Math.round(abs)}`;
  };

  const updateField = <K extends keyof AnalyticsInput>(key: K, raw: string) => {
    const num = Number(raw);
    setInput((prev) => ({ ...prev, [key]: Number.isFinite(num) ? num : NaN }));
  };

  const handleSaveScenario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projection.valid) return;
    const cleanName =
      scenarioName.trim() ||
      `${input.inflationRate}% / ${input.interestRate}% (${input.years}${tx.yearsUnit})`;
    const next: SavedAnalyticsScenario = {
      id: `scn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName.slice(0, 60),
      createdAt: new Date().toISOString(),
      input: { ...input },
    };
    setScenarios((prev) => [next, ...prev]);
    setSelectedScenarioIds((prev) => (prev.length < 3 ? [...prev, next.id] : prev));
    setScenarioName('');
    playSound('success');
  };

  const toggleScenarioCompare = (id: string) => {
    setSelectedScenarioIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
    playSound('click');
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newCatName.trim();
    const costNum = Number(newCatCost.trim());
    const infNum = Number(newCatInflation.trim());
    if (cleanName.length < 2) {
      setNewCatError(tx.catErrName);
      playSound('error');
      return;
    }
    if (!Number.isFinite(costNum) || costNum <= 0) {
      setNewCatError(tx.catErrCost);
      playSound('error');
      return;
    }
    if (!Number.isFinite(infNum) || infNum < 0 || infNum > 50) {
      setNewCatError(tx.errRangeRate);
      playSound('error');
      return;
    }
    const color = CUSTOM_CATEGORY_PALETTE[categories.length % CUSTOM_CATEGORY_PALETTE.length];
    const item: AnalyticsCategoryItem = {
      id: `cat_custom_${Date.now()}`,
      key: 'custom',
      customName: cleanName.slice(0, 40),
      monthlyCost: Math.round(costNum),
      inflationRate: Math.round(infNum * 10) / 10,
      color,
    };
    setCategories((prev) => [...prev, item]);
    setNewCatName('');
    setNewCatCost('');
    setNewCatInflation('6.5');
    setNewCatError(null);
    playSound('success');
  };

  const handleExportCsv = () => {
    if (!projection.valid) return;
    const headers = [
      tx.tableYear,
      tx.tableAnnualCost,
      tx.tableMonthlyCost,
      tx.tablePurchasingPower,
      tx.tableContributed,
      tx.tableNominalSavings,
      tx.tableRealSavings,
      tx.tableGains,
      tx.tableTarget,
      tx.tableGap,
      tx.tableErosion,
    ];
    const rows = projection.annualRows.map((r) => [
      `${r.calendarYear} (Y${r.year})`,
      r.annualCost,
      r.monthlyCost,
      r.purchasingPower,
      r.totalContributed,
      r.nominalSavings,
      r.realSavings,
      r.investmentGains,
      r.effectiveTarget,
      r.savingsGap,
      `${r.erosionPct}%`,
    ]);
    const csv = buildAnalyticsCsv(headers, rows);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pocketsaathi-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(tx.exportSuccessCsv);
    playSound('coin');
  };

  const comparedScenarios = useMemo(() => {
    return scenarios
      .filter((s) => selectedScenarioIds.includes(s.id))
      .map((s) => ({
        scenario: s,
        result: calcAdvancedFinancialProjection(s.input),
      }));
  }, [scenarios, selectedScenarioIds]);

  const scenarioBarData = useMemo(
    () =>
      comparedScenarios.map(({ scenario, result }) => ({
        name: scenario.name,
        futureCost: result.futureCost,
        nominalSavings: result.nominalSavings,
        realSavings: result.realSavings,
      })),
    [comparedScenarios]
  );

  const returnVsInflationData = useMemo(
    () => [
      { name: tx.legendNominalReturn, rate: Number(input.interestRate) || 0, fill: '#10b981' },
      { name: tx.legendInflation, rate: Number(input.inflationRate) || 0, fill: '#f59e0b' },
      { name: tx.legendRealReturn, rate: projection.realReturnPct, fill: projection.realReturnPct >= 0 ? '#0ea5e9' : '#ef4444' },
    ],
    [tx.legendNominalReturn, tx.legendInflation, tx.legendRealReturn, input.interestRate, input.inflationRate, projection.realReturnPct]
  );

  const categoryChartData = useMemo(
    () =>
      categoryProj.rows.map((r) => ({
        id: r.id,
        name: r.key === 'custom' && r.customName ? r.customName : tx.catLabels[r.key],
        todayMonthly: r.currentMonthly,
        futureMonthly: r.futureMonthly,
        todayAnnual: r.currentAnnual,
        futureAnnual: r.futureAnnual,
        value: catViewMode === 'today' ? r.currentMonthly : r.futureMonthly,
        color: r.color,
        inflationRate: r.inflationRate,
        increasePct: r.increasePct,
        sharePct: catViewMode === 'today' ? r.currentSharePct : r.futureSharePct,
      })),
    [categoryProj.rows, catViewMode, tx.catLabels]
  );

  const yearlyComparisonData = useMemo(
    () =>
      projection.annualRows.slice(1).map((r) => ({
        year: String(r.calendarYear),
        annualCost: r.annualCost,
        annualSavingsAdded: r.annualSavingsAdded,
        gains: r.investmentGains,
      })),
    [projection.annualRows]
  );

  const categoryDisplayName = (c: AnalyticsCategoryItem | { key: AnalyticsCategoryItem['key']; customName?: string }) =>
    c.key === 'custom' && c.customName ? c.customName : tx.catLabels[c.key];

  return (
    <div
      className="ps-no-translate max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8"
      data-no-translate="true"
    >
      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold shadow-xl ps-animate-in ps-no-print"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Hero Header */}
      <header className="ps-hero-mesh rounded-3xl text-white p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/35 text-amber-200">
                <TrendingUp className="w-3.5 h-3.5" />
                {tx.hypotheticalBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/35 text-emerald-200">
                <Wallet className="w-3.5 h-3.5" />
                {tx.actualDataBadge}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
              {tx.dashboardTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
              {tx.dashboardSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 ps-no-print">
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={!projection.valid}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs sm:text-sm font-semibold disabled:opacity-50 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{tx.exportCsv}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs sm:text-sm font-bold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>{tx.exportPdf}</span>
            </button>
          </div>
        </div>
        <div className="flex items-start gap-2 text-xs text-slate-200/85 pt-2 border-t border-white/15">
          <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
          <span>{tx.disclaimerNote}</span>
        </div>
      </header>

      {/* Main Split: Inputs Sidebar + KPIs/Goal */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-4 bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {tx.inputsHeading}
            </h2>
            <button
              type="button"
              onClick={() => {
                setInput(DEFAULT_ANALYTICS_INPUT);
                playSound('click');
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {tx.resetDefaults}
            </button>
          </div>

          <div className="space-y-3.5">
            {(
              [
                { key: 'currentCost', label: tx.currentCost, unit: '₹', step: 1000, min: 0 },
                { key: 'inflationRate', label: `${tx.inflationRate} (${tx.perYearUnit})`, unit: '%', step: 0.5, min: 0 },
                { key: 'interestRate', label: `${tx.interestRate} (${tx.perYearUnit})`, unit: '%', step: 0.5, min: 0 },
                { key: 'years', label: `${tx.timeHorizon} (${tx.yearsUnit})`, unit: tx.yearsUnit, step: 1, min: 1 },
                { key: 'monthlySavings', label: `${tx.monthlySavings} (${tx.perMonthUnit})`, unit: '₹', step: 500, min: 0 },
                { key: 'initialSavings', label: tx.initialSavings, unit: '₹', step: 5000, min: 0 },
                { key: 'targetAmount', label: tx.targetAmount, unit: '₹', step: 10000, min: 0 },
              ] as const
            ).map((f) => {
              const err = errorForField(f.key);
              const val = input[f.key];
              return (
                <div key={f.key} className="space-y-1">
                  <label htmlFor={`an-${f.key}`} className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {f.label}
                  </label>
                  <input
                    id={`an-${f.key}`}
                    type="number"
                    step={f.step}
                    value={Number.isFinite(val) ? val : ''}
                    onChange={(e) => updateField(f.key, e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border text-sm font-mono bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 ${
                      err
                        ? 'border-rose-400 focus:ring-rose-500/40'
                        : 'border-slate-300 dark:border-slate-700 focus:ring-emerald-500/40'
                    }`}
                  />
                  {err && (
                    <p className="text-xs text-rose-600 dark:text-rose-400" role="alert">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}

            <div className="space-y-1">
              <label htmlFor="an-freq" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {tx.compoundingFreq}
              </label>
              <select
                id="an-freq"
                value={input.compoundsPerYear}
                onChange={(e) =>
                  setInput((prev) => ({
                    ...prev,
                    compoundsPerYear: Number(e.target.value) as 1 | 4 | 12,
                  }))
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              >
                <option value={1}>{tx.freqYearly}</option>
                <option value={4}>{tx.freqQuarterly}</option>
                <option value={12}>{tx.freqMonthly}</option>
              </select>
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={input.adjustTargetForInflation}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, adjustTargetForInflation: e.target.checked }))
                }
                className="rounded border-slate-300 dark:border-slate-600 text-emerald-600"
              />
              <span>{tx.adjustTargetLabel}</span>
            </label>
          </div>
        </section>

        {/* Right: KPIs + Goal Progress */}
        <section className="lg:col-span-8 space-y-5">
          {!projection.valid ? (
            <div className="p-8 rounded-3xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-center space-y-2">
              <AlertTriangle className="w-8 h-8 text-rose-600 dark:text-rose-400 mx-auto" />
              <p className="text-sm font-semibold text-rose-800 dark:text-rose-200">
                {tx.noDataChart}
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {[
                  { label: tx.kpiFutureCost, value: formatAmt(projection.futureCost), sub: `${projection.costMultiplier}× ${tx.kpiMultiplier}`, accent: 'text-amber-700 dark:text-amber-400' },
                  { label: tx.kpiPurchasingPower, value: formatAmt(projection.purchasingPowerOfTodayCost), sub: `-${projection.erosionPct}% ${tx.kpiErosion}`, accent: 'text-rose-700 dark:text-rose-400' },
                  { label: tx.kpiNominalSavings, value: formatAmt(projection.nominalSavings), sub: `${tx.kpiTotalContributed}: ${compactAmt(projection.totalContributed)}`, accent: 'text-emerald-700 dark:text-emerald-400' },
                  { label: tx.kpiRealSavings, value: formatAmt(projection.realSavings), sub: `${tx.kpiRealReturn}: ${projection.realReturnPct}%`, accent: 'text-sky-700 dark:text-sky-400' },
                  { label: tx.kpiInvestmentGains, value: formatAmt(projection.investmentGains), sub: `${input.interestRate}${tx.perYearUnit}`, accent: 'text-indigo-700 dark:text-indigo-400' },
                  {
                    label: projection.savingsGap > 0 ? tx.kpiSavingsGap : tx.kpiGoalSurplus,
                    value: formatAmt(projection.savingsGap > 0 ? projection.savingsGap : projection.surplus),
                    sub: `${tx.goalProgressLabel}: ${Math.min(100, projection.goalProgressPct)}%`,
                    accent: projection.savingsGap > 0 ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400',
                  },
                ].map((k) => (
                  <div
                    key={k.label}
                    className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-1 ps-4d-card"
                  >
                    <p className="text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
                      {k.label}
                    </p>
                    <p className={`font-mono text-base sm:text-lg font-extrabold tabular-nums ${k.accent}`}>
                      {k.value}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {k.sub}
                    </p>
                  </div>
                ))}
              </div>

              {/* Financial Goal Tracking Card */}
              <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Target className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    {tx.goalHeading}
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
                      projection.savingsGap === 0
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    {projection.savingsGap === 0 ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                    {projection.savingsGap === 0 ? tx.goalOnTrack : tx.goalShortfall}
                  </span>
                </div>

                <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      projection.savingsGap === 0 ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${Math.min(100, Math.max(0, projection.goalProgressPct))}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">{tx.goalTargetLabel}</p>
                    <p className="font-mono font-bold tabular-nums">{formatAmt(projection.effectiveTarget)}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">{tx.goalProjectedLabel}</p>
                    <p className="font-mono font-bold tabular-nums">{formatAmt(projection.nominalSavings)}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">{tx.goalProgressLabel}</p>
                    <p className="font-mono font-bold tabular-nums">
                      {projection.goalAchievedYear !== null
                        ? `${tx.goalReachedInYear}: Y${projection.goalAchievedYear}`
                        : tx.goalNotReached}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400">{tx.goalExtraMonthlyNeeded}</p>
                    <p className="font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                      {projection.extraMonthlyNeeded > 0 ? `${formatAmt(projection.extraMonthlyNeeded)}${tx.perMonthUnit}` : '₹0'}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      {/* Tabs */}
      <nav className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 ps-no-print">
        {(
          [
            { id: 'overview', label: tx.tabOverview, icon: LineChartIcon },
            { id: 'categories', label: tx.tabCategories, icon: PieChartIcon },
            { id: 'scenarios', label: tx.tabScenarios, icon: Layers },
            { id: 'table', label: tx.tabTable, icon: BarChart3 },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                playSound('click');
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-emerald-700 dark:bg-emerald-500 text-white dark:text-slate-950 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* TAB 1: OVERVIEW GRAPHS */}
      {activeTab === 'overview' && projection.valid && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Future Cost Growth */}
          <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3">
            <h3 className="font-display text-sm sm:text-base font-bold">{tx.chartFutureCostTitle}</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={projection.annualRows}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.22} />
                  <XAxis dataKey="calendarYear" tick={{ fontSize: 11 }} label={{ value: tx.axisYear, position: 'insideBottomRight', offset: -4, fontSize: 10 }} />
                  <YAxis tickFormatter={compactAmt} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: unknown) => [formatAmt(Number(v)), tx.legendFutureCost]} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="annualCost" name={tx.legendFutureCost} stroke="#f59e0b" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Savings Growth vs Goal Target */}
          <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3">
            <h3 className="font-display text-sm sm:text-base font-bold">{tx.chartSavingsGrowthTitle}</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={projection.annualRows}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.22} />
                  <XAxis dataKey="calendarYear" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={compactAmt} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: unknown, name: unknown) => [formatAmt(Number(v)), String(name)]} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="nominalSavings" name={tx.legendNominalSavings} stroke="#10b981" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="realSavings" name={tx.legendRealSavings} stroke="#0ea5e9" strokeWidth={2.5} dot={false} />
                  <Line type="monotone" dataKey="totalContributed" name={tx.legendContributed} stroke="#64748b" strokeWidth={2} strokeDasharray="4 4" dot={false} />
                  <Line type="monotone" dataKey="effectiveTarget" name={tx.legendTarget} stroke="#ef4444" strokeWidth={2} strokeDasharray="6 3" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Purchasing Power Decay */}
          <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3">
            <h3 className="font-display text-sm sm:text-base font-bold">{tx.chartPurchasingPowerTitle}</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={projection.annualRows}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.22} />
                  <XAxis dataKey="calendarYear" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={compactAmt} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: unknown) => [formatAmt(Number(v)), tx.legendPurchasingPower]} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area type="monotone" dataKey="purchasingPower" name={tx.legendPurchasingPower} stroke="#ef4444" fill="#ef4444" fillOpacity={0.18} strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Yearly Financial Comparison Bar */}
          <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3">
            <h3 className="font-display text-sm sm:text-base font-bold">{tx.chartYearlyCompareTitle}</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yearlyComparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.22} />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={compactAmt} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: unknown, name: unknown) => [formatAmt(Number(v)), String(name)]} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="annualCost" name={tx.legendFutureAnnual} fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="annualSavingsAdded" name={tx.legendContributed} fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Inflation vs Investment Return */}
          <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3">
            <h3 className="font-display text-sm sm:text-base font-bold">{tx.chartReturnVsInflationTitle}</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={returnVsInflationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.22} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v: unknown) => [`${v}%`, tx.axisRatePct]} />
                  <Bar dataKey="rate" radius={[6, 6, 0, 0]}>
                    {returnVsInflationData.map((entry) => (
                      <Cell key={entry.name} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Actual Monthly Spending Trend (Real Expense Tracker Data Only) */}
          <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-sm sm:text-base font-bold">{tx.chartMonthlyTrendTitle}</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{tx.trendSyncNote}</p>
              </div>
              <Link to="/expenses" className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline shrink-0">
                {tx.openExpenseTracker}
              </Link>
            </div>
            {!hasActualTrendData ? (
              <div className="h-56 flex flex-col items-center justify-center text-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
                <Wallet className="w-7 h-7 text-slate-400" />
                <p className="text-sm font-semibold">{tx.trendEmptyTitle}</p>
                <p className="text-xs text-slate-500 max-w-xs">{tx.trendEmptyBody}</p>
              </div>
            ) : (
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.22} />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                    <YAxis tickFormatter={compactAmt} tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v: unknown) => [formatAmt(Number(v)), tx.legendActualSpend]} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="actualSpend" name={tx.legendActualSpend} fill="#0ea5e9" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CATEGORY-WISE ANALYSIS */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-500">{tx.totalCurrentMonthly}</p>
              <p className="font-mono text-xl font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
                {formatAmt(categoryProj.totalCurrentMonthly)}
              </p>
            </div>
            <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-500">{tx.totalFutureMonthly} ({input.years}{tx.yearsUnit})</p>
              <p className="font-mono text-xl font-extrabold text-amber-700 dark:text-amber-400 tabular-nums">
                {formatAmt(categoryProj.totalFutureMonthly)}
              </p>
            </div>
            <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-500">{tx.weightedInflation}</p>
              <p className="font-mono text-xl font-extrabold text-rose-700 dark:text-rose-400 tabular-nums">
                {categoryProj.weightedInflationPct}%{tx.perYearUnit}
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm sm:text-base font-bold">{tx.chartCategoryPieTitle}</h3>
                <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setCatViewMode('today')}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${catViewMode === 'today' ? 'bg-emerald-600 text-white' : ''}`}
                  >
                    {tx.categoriesToggleToday}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCatViewMode('future')}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${catViewMode === 'future' ? 'bg-amber-600 text-white' : ''}`}
                  >
                    {tx.categoriesToggleFuture}
                  </button>
                </div>
              </div>
              {categoryChartData.length === 0 ? (
                <p className="text-sm text-slate-500 py-12 text-center">{tx.catEmptyState}</p>
              ) : (
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={categoryChartData} dataKey="value" nameKey="name" innerRadius={48} outerRadius={80} paddingAngle={2}>
                        {categoryChartData.map((c) => <Cell key={c.id} fill={c.color} />)}
                      </Pie>
                      <Tooltip formatter={(v: unknown) => [formatAmt(Number(v)), tx.axisAmountINR]} />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-4">
              <h3 className="font-display text-sm sm:text-base font-bold">{tx.chartCategoryBarTitle}</h3>
              {categoryChartData.length === 0 ? (
                <p className="text-sm text-slate-500 py-12 text-center">{tx.catEmptyState}</p>
              ) : (
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.22} />
                      <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                      <YAxis tickFormatter={compactAmt} tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v: unknown, name: unknown) => [formatAmt(Number(v)), String(name)]} />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Bar dataKey="todayAnnual" name={tx.legendTodayAnnual} fill="#10b981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="futureAnnual" name={tx.legendFutureAnnual} fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>

          {/* Add Custom Category & Editable List */}
          <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-5">
            <h3 className="font-display text-base font-bold">{tx.addCategoryTitle}</h3>
            <form onSubmit={handleAddCategory} className="grid sm:grid-cols-4 gap-3 items-end">
              <div className="space-y-1">
                <label className="text-xs font-semibold">{tx.customCategoryName}</label>
                <input
                  type="text"
                  value={newCatName}
                  onChange={(e) => { setNewCatName(e.target.value); setNewCatError(null); }}
                  placeholder={tx.customCategoryPlaceholder}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">{tx.monthlyCostLabel}</label>
                <input
                  type="number"
                  min="1"
                  value={newCatCost}
                  onChange={(e) => { setNewCatCost(e.target.value); setNewCatError(null); }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">{tx.inflationRate} ({tx.perYearUnit})</label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  step="0.5"
                  value={newCatInflation}
                  onChange={(e) => setNewCatInflation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {tx.addCategoryBtn}
              </button>
            </form>
            {newCatError && <p className="text-xs text-rose-600" role="alert">{newCatError}</p>}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                    <th className="py-2.5 px-2">{tx.axisCategory}</th>
                    <th className="py-2.5 px-2 text-right">{tx.monthlyCostLabel}</th>
                    <th className="py-2.5 px-2 text-right">{tx.inflationRate}</th>
                    <th className="py-2.5 px-2 text-right">{tx.totalFutureMonthly}</th>
                    <th className="py-2.5 px-2 text-right">Δ %</th>
                    <th className="py-2.5 px-2 text-right">{tx.removeLabel}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {categories.map((cat) => {
                    const row = categoryProj.rows.find((r) => r.id === cat.id);
                    return (
                      <tr key={cat.id}>
                        <td className="py-2.5 px-2 font-semibold flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                          <span>{categoryDisplayName(cat)}</span>
                        </td>
                        <td className="py-2.5 px-2 text-right">
                          <input
                            type="number"
                            min="0"
                            value={cat.monthlyCost}
                            onChange={(e) => {
                              const next = Math.max(0, Number(e.target.value) || 0);
                              setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, monthlyCost: next } : c)));
                            }}
                            className="w-24 text-right font-mono px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-transparent"
                          />
                        </td>
                        <td className="py-2.5 px-2 text-right">
                          <input
                            type="number"
                            min="0"
                            max="50"
                            step="0.5"
                            value={cat.inflationRate}
                            onChange={(e) => {
                              const next = Math.max(0, Math.min(50, Number(e.target.value) || 0));
                              setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, inflationRate: next } : c)));
                            }}
                            className="w-16 text-right font-mono px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-transparent"
                          />
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono font-bold tabular-nums">
                          {formatAmt(row?.futureMonthly ?? 0)}
                        </td>
                        <td className="py-2.5 px-2 text-right font-mono text-amber-700 dark:text-amber-400 tabular-nums">
                          +{row?.increasePct ?? 0}%
                        </td>
                        <td className="py-2.5 px-2 text-right">
                          <button
                            type="button"
                            onClick={() => setDeleteCatTarget(cat)}
                            aria-label={tx.removeLabel}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SCENARIO COMPARISON */}
      {activeTab === 'scenarios' && (
        <div className="space-y-6">
          <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
            <div>
              <h3 className="font-display text-base font-bold">{tx.scenariosHeading}</h3>
              <p className="text-xs text-slate-500">{tx.scenariosSubtitle}</p>
            </div>
            <form onSubmit={handleSaveScenario} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={scenarioName}
                onChange={(e) => setScenarioName(e.target.value)}
                placeholder={tx.scenarioNamePlaceholder}
                maxLength={60}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
              <button
                type="submit"
                disabled={!projection.valid}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold disabled:opacity-50 cursor-pointer"
              >
                <BookmarkPlus className="w-4 h-4" />
                {tx.saveScenarioBtn}
              </button>
            </form>
            <p className="text-[11px] text-slate-500">{tx.scenarioLimitNote}</p>
          </div>

          {scenarios.length === 0 ? (
            <div className="py-12 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
              {tx.scenarioEmpty}
            </div>
          ) : (
            <>
              {scenarioBarData.length > 0 && (
                <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm sm:text-base font-bold">{tx.chartScenarioCompareTitle}</h3>
                    <span className="text-xs text-slate-500">{tx.selectUpTo3} ({selectedScenarioIds.length}/3)</span>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={scenarioBarData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.22} />
                        <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                        <YAxis tickFormatter={compactAmt} tick={{ fontSize: 11 }} />
                        <Tooltip formatter={(v: unknown, name: unknown) => [formatAmt(Number(v)), String(name)]} />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        <Bar dataKey="futureCost" name={tx.scenarioColFutureCost} fill="#f59e0b" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="nominalSavings" name={tx.scenarioColNominalSave} fill="#10b981" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="realSavings" name={tx.scenarioColRealSave} fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                      <th className="py-2.5 px-2">{tx.selectedForCompare}</th>
                      <th className="py-2.5 px-2">{tx.scenarioColName}</th>
                      <th className="py-2.5 px-2 text-right">{tx.scenarioColInflation}</th>
                      <th className="py-2.5 px-2 text-right">{tx.scenarioColInterest}</th>
                      <th className="py-2.5 px-2 text-right">{tx.scenarioColYears}</th>
                      <th className="py-2.5 px-2 text-right">{tx.scenarioColFutureCost}</th>
                      <th className="py-2.5 px-2 text-right">{tx.scenarioColNominalSave}</th>
                      <th className="py-2.5 px-2 text-right">{tx.scenarioColRealSave}</th>
                      <th className="py-2.5 px-2 text-right">{tx.scenarioColGap}</th>
                      <th className="py-2.5 px-2 text-right" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {scenarios.map((scn) => {
                      const res = calcAdvancedFinancialProjection(scn.input);
                      const checked = selectedScenarioIds.includes(scn.id);
                      return (
                        <tr key={scn.id}>
                          <td className="py-2.5 px-2">
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={!checked && selectedScenarioIds.length >= 3}
                              onChange={() => toggleScenarioCompare(scn.id)}
                              className="rounded border-slate-300 text-emerald-600"
                            />
                          </td>
                          <td className="py-2.5 px-2 font-semibold">{scn.name}</td>
                          <td className="py-2.5 px-2 text-right font-mono">{scn.input.inflationRate}%</td>
                          <td className="py-2.5 px-2 text-right font-mono">{scn.input.interestRate}%</td>
                          <td className="py-2.5 px-2 text-right font-mono">{scn.input.years}</td>
                          <td className="py-2.5 px-2 text-right font-mono">{formatAmt(res.futureCost)}</td>
                          <td className="py-2.5 px-2 text-right font-mono text-emerald-700 dark:text-emerald-400">{formatAmt(res.nominalSavings)}</td>
                          <td className="py-2.5 px-2 text-right font-mono text-sky-700 dark:text-sky-400">{formatAmt(res.realSavings)}</td>
                          <td className="py-2.5 px-2 text-right font-mono">
                            {res.savingsGap > 0 ? `-${formatAmt(res.savingsGap)}` : `+${formatAmt(res.surplus)}`}
                          </td>
                          <td className="py-2.5 px-2 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => { setInput({ ...scn.input }); playSound('click'); }}
                              className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline mr-2 cursor-pointer"
                            >
                              {tx.loadScenario}
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteScenarioTarget(scn)}
                              aria-label={tx.deleteScenario}
                              className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4 inline" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 4: ANNUAL DATA TABLE */}
      {activeTab === 'table' && projection.valid && (
        <div className="bg-white/90 dark:bg-slate-900/85 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold">{tx.tableHeading}</h3>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {tx.exportCsv}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                  <th className="py-2.5 px-2 whitespace-nowrap">{tx.tableYear}</th>
                  <th className="py-2.5 px-2 text-right whitespace-nowrap">{tx.tableAnnualCost}</th>
                  <th className="py-2.5 px-2 text-right whitespace-nowrap">{tx.tableMonthlyCost}</th>
                  <th className="py-2.5 px-2 text-right whitespace-nowrap">{tx.tablePurchasingPower}</th>
                  <th className="py-2.5 px-2 text-right whitespace-nowrap">{tx.tableContributed}</th>
                  <th className="py-2.5 px-2 text-right whitespace-nowrap">{tx.tableNominalSavings}</th>
                  <th className="py-2.5 px-2 text-right whitespace-nowrap">{tx.tableRealSavings}</th>
                  <th className="py-2.5 px-2 text-right whitespace-nowrap">{tx.tableGains}</th>
                  <th className="py-2.5 px-2 text-right whitespace-nowrap">{tx.tableTarget}</th>
                  <th className="py-2.5 px-2 text-right whitespace-nowrap">{tx.tableGap}</th>
                  <th className="py-2.5 px-2 text-right whitespace-nowrap">{tx.tableErosion}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 font-mono tabular-nums">
                {projection.annualRows.map((r) => (
                  <tr key={r.year} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="py-2 px-2 font-semibold">{r.calendarYear} (Y{r.year})</td>
                    <td className="py-2 px-2 text-right">{formatAmt(r.annualCost)}</td>
                    <td className="py-2 px-2 text-right">{formatAmt(r.monthlyCost)}</td>
                    <td className="py-2 px-2 text-right text-rose-600 dark:text-rose-400">{formatAmt(r.purchasingPower)}</td>
                    <td className="py-2 px-2 text-right">{formatAmt(r.totalContributed)}</td>
                    <td className="py-2 px-2 text-right text-emerald-700 dark:text-emerald-400 font-bold">{formatAmt(r.nominalSavings)}</td>
                    <td className="py-2 px-2 text-right text-sky-700 dark:text-sky-400">{formatAmt(r.realSavings)}</td>
                    <td className="py-2 px-2 text-right">{formatAmt(r.investmentGains)}</td>
                    <td className="py-2 px-2 text-right">{formatAmt(r.effectiveTarget)}</td>
                    <td className="py-2 px-2 text-right">
                      {r.savingsGap > 0 ? `-${formatAmt(r.savingsGap)}` : `+${formatAmt(-r.savingsGap)}`}
                    </td>
                    <td className="py-2 px-2 text-right">{r.erosionPct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Scenario Confirmation Modal */}
      {deleteScenarioTarget && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 ps-no-translate"
          data-no-translate="true"
          role="dialog"
          aria-modal="true"
          onClick={() => setDeleteScenarioTarget(null)}
        >
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm font-semibold">{tx.confirmDeleteScenario}</p>
            <p className="text-xs text-slate-500">{deleteScenarioTarget.name}</p>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setDeleteScenarioTarget(null)} className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer">
                {tx.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setScenarios((prev) => prev.filter((s) => s.id !== deleteScenarioTarget.id));
                  setSelectedScenarioIds((prev) => prev.filter((id) => id !== deleteScenarioTarget.id));
                  setDeleteScenarioTarget(null);
                  playSound('click');
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                {tx.confirm}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Delete Category Confirmation Modal */}
      {deleteCatTarget && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 ps-no-translate"
          data-no-translate="true"
          role="dialog"
          aria-modal="true"
          onClick={() => setDeleteCatTarget(null)}
        >
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm font-semibold">{tx.confirmDeleteCategory}</p>
            <p className="text-xs text-slate-500">{categoryDisplayName(deleteCatTarget)}</p>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setDeleteCatTarget(null)} className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer">
                {tx.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCategories((prev) => prev.filter((c) => c.id !== deleteCatTarget.id));
                  setDeleteCatTarget(null);
                  playSound('click');
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold cursor-pointer"
              >
                {tx.confirm}
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
