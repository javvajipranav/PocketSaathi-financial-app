import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BookmarkPlus,
  Check,
  Info,
  Lightbulb,
  MessageSquare,
  Search,
  Trash2,
} from 'lucide-react';
import { CALCULATORS } from '../data/calculators';
import type { CalculatorId, CalculatorMeta } from '../types';
import {
  ILLUSTRATIVE_RATES_TO_INR,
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
} from '../utils/calculations';
import { CalculatorIllustration } from '../components/Illustrations';
import { useApp } from '../context/AppContext';
import { playSound } from '../utils/sound';
import { useTranslatedList } from '../lib/translator';
import { trCalc } from '../utils/calcLabels';

const CHART_COLORS = ['#047857', '#0284c7', '#d97706', '#64748b'];

const CATEGORY_GRADIENT: Record<CalculatorMeta['category'], string> = {
  Planning: 'from-emerald-700 via-teal-600 to-cyan-700',
  Growth: 'from-sky-700 via-indigo-600 to-emerald-600',
  'Deposits & Retirement': 'from-teal-700 via-emerald-700 to-amber-700',
  'Loans & Tax': 'from-amber-700 via-orange-600 to-rose-700',
};

const CALC_EXAMPLES: Record<CalculatorId, string> = {
  budget: 'Example: On a ₹35,000 first-job salary in Bengaluru or Pune, aim for ₹17,500 needs, ₹10,500 wants, and ₹7,000 savings/emergency fund.',
  'savings-goal': 'Example: Saving for a ₹60,000 laptop in 18 months with ₹10,000 already saved needs ~₹2,700/month in a safe recurring deposit.',
  'simple-interest': 'Example: ₹50,000 lent at 8% simple interest for 3 years earns ₹12,000 flat interest (₹4,000 each year).',
  'compound-interest': 'Example: Many Indian bank FDs compound quarterly (4×/year), earning noticeably more than simple annual interest over 5+ years.',
  sip: 'Example: A ₹2,000/month student SIP stepping up 10% annually grows far faster than waiting until age 30 to start.',
  emi: 'Example: Reducing a ₹10 lakh loan tenure from 15 years to 10 years increases EMI slightly but saves lakhs in total interest.',
  'loan-eligibility': 'Example: With ₹60,000 monthly take-home pay and ₹8,000 existing bike EMI, keeping total EMIs under 45% frees ₹19,000/month for a new loan.',
  fd: 'Example: Locking ₹1,00,000 in a 3-year bank FD at ~7% compounded quarterly keeps emergency or near-term funds predictable.',
  rd: 'Example: Putting ₹3,000/month into a 24-month RD steadily builds a festival, laptop, or emergency buffer without lump-sum pressure.',
  ppf: 'Example: Investing ₹1,00,000/year in PPF over 15 years demonstrates disciplined long-term tax-efficient compounding backed by the Government of India.',
  retirement: 'Example: Monthly household expenses of ₹35,000 at age 25 rise significantly by age 60 under 6% inflation — starting early cuts required monthly SIP sharply.',
  tax: 'Example: Compare New vs Old regime side-by-side before choosing — deductions like 80C, 80D, and HRA matter only under the Old Regime.',
  inflation: 'Example: A ₹5 lakh college fee today could cost nearly ₹8.9 lakh in 10 years if education inflation runs at 6% per year.',
  currency: 'Example: Useful for comparing international student tuition, remote freelance invoices, or travel budgets before checking live bank rates.',
  salary: 'Example: A ₹12 LPA CTC includes employer PF and tax deductions — your actual monthly bank credit is noticeably lower than ₹1,00,000.',
  'net-worth': 'Example: Track Assets minus Liabilities every 6 months — paying off ₹20,000 of credit card debt boosts net worth just like saving ₹20,000.',
};

function SliderField({
  label,
  value,
  min,
  max,
  step = 1,
  unitPrefix = '',
  unitSuffix = '',
  onChange,
  formatValue,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unitPrefix?: string;
  unitSuffix?: string;
  onChange: (val: number) => void;
  formatValue?: (val: number) => string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
        <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1">
          {unitPrefix && (
            <span className="text-xs text-slate-400 font-mono">{unitPrefix}</span>
          )}
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => {
              const next = Number(e.target.value);
              if (Number.isFinite(next)) {
                onChange(Math.min(max, Math.max(min, next)));
              }
            }}
            aria-label={`${label} numeric input`}
            className="w-24 bg-transparent text-right font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none tabular-nums"
          />
          {unitSuffix && (
            <span className="text-xs text-slate-400 font-mono">{unitSuffix.trim()}</span>
          )}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="ps-slider w-full"
      />
      <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono tabular-nums">
        <span>{formatValue ? formatValue(min) : `${unitPrefix}${min}${unitSuffix}`}</span>
        <span>{formatValue ? formatValue(max) : `${unitPrefix}${max}${unitSuffix}`}</span>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  accent = false,
  sub,
}: {
  label: string;
  value: string;
  accent?: boolean;
  sub?: string;
}) {
  return (
    <div
      className={`rounded-xl border p-4 transition-transform duration-200 hover:-translate-y-0.5 ${
        accent
          ? 'bg-emerald-50/85 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800'
          : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/80'
      }`}
    >
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p
        className={`font-mono text-xl sm:text-2xl font-bold tabular-nums mt-1 ps-pop-in ${
          accent ? 'text-emerald-800 dark:text-emerald-300' : 'text-slate-900 dark:text-slate-100'
        }`}
      >
        {value}
      </p>
      {sub && <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{sub}</p>}
    </div>
  );
}

export function CalculatorsPage() {
  const { calcId } = useParams<{ calcId?: string }>();
  const navigate = useNavigate();
  const { state, t, saveCalculation, deleteSavedCalculation, openChatWithPrompt } = useApp();

  const [categoryFilter, setCategoryFilter] = useState<'All' | CalculatorMeta['category']>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [saveLabel, setSaveLabel] = useState('');
  const [justSaved, setJustSaved] = useState(false);

  const activeMeta = useMemo(
    () => (calcId ? CALCULATORS.find((c) => c.id === calcId) ?? null : null),
    [calcId]
  );

  const tr = (text: string) => trCalc(state.language, text);

  // Batch-translate active calculator text when non-English is selected
  const activeCopyInputs = useMemo(() => {
    if (!activeMeta) return [];
    return [activeMeta.title, activeMeta.description, activeMeta.formulaNote, CALC_EXAMPLES[activeMeta.id]];
  }, [activeMeta]);
  const { items: activeCopy } = useTranslatedList(activeCopyInputs, state.language);

  // Batch-translate all 16 hub card titles & descriptions so the Calculator Centre translates completely
  const hubCardInputs = useMemo(() => {
    if (activeMeta) return [];
    const list: string[] = [];
    for (const c of CALCULATORS) {
      list.push(c.shortTitle, c.description);
    }
    return list;
  }, [activeMeta]);
  const { items: hubCardTranslated } = useTranslatedList(hubCardInputs, state.language);

  // States for all 16 calculators
  const [income, setIncome] = useState(50000);
  const [needsPct, setNeedsPct] = useState(50);
  const [wantsPct, setWantsPct] = useState(30);

  const [goalTarget, setGoalTarget] = useState(150000);
  const [goalCurrent, setGoalCurrent] = useState(20000);
  const [goalMonths, setGoalMonths] = useState(24);
  const [goalRate, setGoalRate] = useState(6);

  const [siPrincipal, setSiPrincipal] = useState(50000);
  const [siRate, setSiRate] = useState(7.5);
  const [siYears, setSiYears] = useState(5);

  const [ciPrincipal, setCiPrincipal] = useState(50000);
  const [ciRate, setCiRate] = useState(10);
  const [ciYears, setCiYears] = useState(10);
  const [ciFreq, setCiFreq] = useState(4);

  const [sipMonthly, setSipMonthly] = useState(5000);
  const [sipReturn, setSipReturn] = useState(12);
  const [sipYears, setSipYears] = useState(15);
  const [sipStepUp, setSipStepUp] = useState(5);

  const [emiPrincipal, setEmiPrincipal] = useState(1000000);
  const [emiRate, setEmiRate] = useState(9);
  const [emiYears, setEmiYears] = useState(10);

  const [eligIncome, setEligIncome] = useState(65000);
  const [eligExistingEmi, setEligExistingEmi] = useState(8000);
  const [eligRate, setEligRate] = useState(8.75);
  const [eligTenure, setEligTenure] = useState(20);
  const [eligFoir, setEligFoir] = useState(45);

  const [fdPrincipal, setFdPrincipal] = useState(100000);
  const [fdRate, setFdRate] = useState(7.0);
  const [fdYears, setFdYears] = useState(3);

  const [rdMonthly, setRdMonthly] = useState(5000);
  const [rdRate, setRdRate] = useState(6.75);
  const [rdMonths, setRdMonths] = useState(36);

  const [ppfYearly, setPpfYearly] = useState(100000);
  const [ppfRate, setPpfRate] = useState(7.1);
  const [ppfYears, setPpfYears] = useState(15);

  const [retAge, setRetAge] = useState(26);
  const [retTargetAge, setRetTargetAge] = useState(60);
  const [retExpense, setRetExpense] = useState(35000);
  const [retInflation, setRetInflation] = useState(6);
  const [retPostYears, setRetPostYears] = useState(25);
  const [retReturn, setRetReturn] = useState(11);

  const [taxIncome, setTaxIncome] = useState(1500000);
  const [tax80C, setTax80C] = useState(150000);
  const [tax80D, setTax80D] = useState(25000);
  const [taxHra, setTaxHra] = useState(120000);

  const [infCost, setInfCost] = useState(50000);
  const [infRate, setInfRate] = useState(6);
  const [infYears, setInfYears] = useState(10);

  const [currAmount, setCurrAmount] = useState(1000);
  const [currFrom, setCurrFrom] = useState('INR');
  const [currTo, setCurrTo] = useState('USD');

  const [salCtc, setSalCtc] = useState(1200000);
  const [salEmpPf, setSalEmpPf] = useState(21600);
  const [salSelfPf, setSalSelfPf] = useState(21600);
  const [salPt, setSalPt] = useState(200);

  const [nwCash, setNwCash] = useState(120000);
  const [nwInvest, setNwInvest] = useState(350000);
  const [nwGoldProp, setNwGoldProp] = useState(200000);
  const [nwLoans, setNwLoans] = useState(180000);
  const [nwCardDebt, setNwCardDebt] = useState(15000);

  // Derived results
  const savingsPct = Math.max(0, 100 - needsPct - wantsPct);
  const budgetData = useMemo(
    () => [
      { name: trCalc(state.language, 'Needs'), value: Math.round((income * needsPct) / 100), pct: needsPct },
      { name: trCalc(state.language, 'Wants'), value: Math.round((income * wantsPct) / 100), pct: wantsPct },
      { name: trCalc(state.language, 'Savings & Debt'), value: Math.round((income * savingsPct) / 100), pct: savingsPct },
    ],
    [income, needsPct, wantsPct, savingsPct, state.language]
  );

  const goalRes = useMemo(() => calcSavingsGoal(goalTarget, goalCurrent, goalMonths, goalRate), [goalTarget, goalCurrent, goalMonths, goalRate]);
  const siRes = useMemo(() => calcSimpleInterest(siPrincipal, siRate, siYears), [siPrincipal, siRate, siYears]);
  const ciRes = useMemo(() => calcCompoundInterest(ciPrincipal, ciRate, ciYears, ciFreq), [ciPrincipal, ciRate, ciYears, ciFreq]);
  const sipRes = useMemo(() => calcSip(sipMonthly, sipReturn, sipYears, sipStepUp), [sipMonthly, sipReturn, sipYears, sipStepUp]);
  const emiRes = useMemo(() => calcEmi(emiPrincipal, emiRate, emiYears), [emiPrincipal, emiRate, emiYears]);
  const eligRes = useMemo(() => calcLoanEligibility(eligIncome, eligExistingEmi, eligRate, eligTenure, eligFoir), [eligIncome, eligExistingEmi, eligRate, eligTenure, eligFoir]);
  const fdRes = useMemo(() => calcFd(fdPrincipal, fdRate, fdYears), [fdPrincipal, fdRate, fdYears]);
  const rdRes = useMemo(() => calcRd(rdMonthly, rdRate, rdMonths), [rdMonthly, rdRate, rdMonths]);
  const ppfRes = useMemo(() => calcPpf(ppfYearly, ppfRate, ppfYears), [ppfYearly, ppfRate, ppfYears]);
  const retRes = useMemo(() => calcRetirement(retAge, Math.max(retAge + 5, retTargetAge), retExpense, retInflation, retPostYears, retReturn), [retAge, retTargetAge, retExpense, retInflation, retPostYears, retReturn]);
  const taxRes = useMemo(() => calcIncomeTaxComparison(taxIncome, tax80C, tax80D, taxHra), [taxIncome, tax80C, tax80D, taxHra]);
  const infRes = useMemo(() => calcInflation(infCost, infRate, infYears), [infCost, infRate, infYears]);
  const currRes = useMemo(() => calcCurrency(currAmount, currFrom, currTo), [currAmount, currFrom, currTo]);
  const salRes = useMemo(() => calcSalaryEstimate(salCtc, salEmpPf, salSelfPf, salPt), [salCtc, salEmpPf, salSelfPf, salPt]);

  const totalAssets = nwCash + nwInvest + nwGoldProp;
  const totalLiabilities = nwLoans + nwCardDebt;
  const netWorth = totalAssets - totalLiabilities;

  const filteredCalculators = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return CALCULATORS.filter((c) => {
      if (categoryFilter !== 'All' && c.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [categoryFilter, searchTerm]);

  const getCurrentSnapshot = (): { primaryLabel: string; primaryValue: string; summary: string } => {
    if (!activeMeta) return { primaryLabel: 'Value', primaryValue: '₹0', summary: '' };
    switch (activeMeta.id) {
      case 'budget': return { primaryLabel: 'Monthly Savings', primaryValue: formatINR((income * savingsPct) / 100), summary: `${needsPct}/${wantsPct}/${savingsPct} on ${formatINR(income)}` };
      case 'savings-goal': return { primaryLabel: 'Monthly Needed', primaryValue: formatINR(goalRes.monthlyNeeded), summary: `Target ${formatCompactINR(goalTarget)} in ${goalMonths} mo` };
      case 'simple-interest': return { primaryLabel: 'Maturity Amount', primaryValue: formatINR(siRes.total), summary: `${formatCompactINR(siPrincipal)} @ ${siRate}% × ${siYears} yr` };
      case 'compound-interest': return { primaryLabel: 'Maturity Amount', primaryValue: formatINR(ciRes.total), summary: `${formatCompactINR(ciPrincipal)} @ ${ciRate}% × ${ciYears} yr` };
      case 'sip': return { primaryLabel: 'Estimated Corpus', primaryValue: formatCompactINR(sipRes.value), summary: `${formatINR(sipMonthly)}/mo @ ${sipReturn}% × ${sipYears} yr` };
      case 'emi': return { primaryLabel: 'Monthly EMI', primaryValue: formatINR(emiRes.emi), summary: `${formatCompactINR(emiPrincipal)} @ ${emiRate}% × ${emiYears} yr` };
      case 'loan-eligibility': return { primaryLabel: 'Max Eligible Loan', primaryValue: formatCompactINR(eligRes.maxLoan), summary: `Max EMI ${formatINR(eligRes.maxAllowedEmi)}/mo @ ${eligRate}%` };
      case 'fd': return { primaryLabel: 'FD Maturity', primaryValue: formatINR(fdRes.maturity), summary: `${formatCompactINR(fdPrincipal)} @ ${fdRate}% × ${fdYears} yr` };
      case 'rd': return { primaryLabel: 'RD Maturity', primaryValue: formatINR(rdRes.maturity), summary: `${formatINR(rdMonthly)}/mo @ ${rdRate}% × ${rdMonths} mo` };
      case 'ppf': return { primaryLabel: 'PPF Maturity', primaryValue: formatCompactINR(ppfRes.maturity), summary: `${formatINR(ppfYearly)}/yr @ ${ppfRate}% × ${ppfYears} yr` };
      case 'retirement': return { primaryLabel: 'Required Corpus', primaryValue: formatCompactINR(retRes.requiredCorpus), summary: `Monthly SIP ${formatINR(retRes.requiredMonthlySip)} (Age ${retAge}→${retTargetAge})` };
      case 'tax': return { primaryLabel: `${taxRes.recommended} saves`, primaryValue: formatINR(taxRes.savings), summary: `New ${formatINR(taxRes.newTotal)} vs Old ${formatINR(taxRes.oldTotal)}` };
      case 'inflation': return { primaryLabel: 'Future Cost', primaryValue: formatINR(infRes.futureCost), summary: `${formatCompactINR(infCost)} @ ${infRate}% in ${infYears} yr` };
      case 'currency': return { primaryLabel: 'Converted', primaryValue: `${currRes.symbol}${currRes.converted.toFixed(2)}`, summary: `${currAmount} ${currFrom} → ${currTo} (illustrative)` };
      case 'salary': return { primaryLabel: 'Est. In-Hand', primaryValue: `${formatINR(salRes.monthlyTakeHome)}/mo`, summary: `CTC ${formatCompactINR(salCtc)}/yr` };
      case 'net-worth': return { primaryLabel: 'Net Worth', primaryValue: formatCompactINR(netWorth), summary: `Assets ${formatCompactINR(totalAssets)} − Debt ${formatCompactINR(totalLiabilities)}` };
    }
  };

  const handleSaveSnapshot = () => {
    if (!activeMeta) return;
    const snap = getCurrentSnapshot();
    saveCalculation({
      id: `calc_${Date.now()}`,
      calculatorId: activeMeta.id,
      calculatorTitle: activeMeta.shortTitle,
      label: saveLabel.trim() || `${activeMeta.shortTitle} plan`,
      primaryMetricLabel: snap.primaryLabel,
      primaryMetricValue: snap.primaryValue,
      summary: snap.summary,
      date: new Date().toISOString(),
    });
    playSound('success');
    setSaveLabel('');
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);
  };

  // =========================================================================
  // VIEW 1: DEDICATED CALCULATOR CENTRE HUB (/calculators)
  // =========================================================================
  if (!activeMeta) {
    const categories: Array<'All' | CalculatorMeta['category']> = [
      'All',
      'Planning',
      'Growth',
      'Deposits & Retirement',
      'Loans & Tax',
    ];

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1.5">
              {tr('16 Dedicated Tools · 4 Categories · Indian Rupee (₹)')}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              {t.calcCentreTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {t.calcCentreSubtitle}
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={tr('Filter calculators (SIP, FD, Tax...)')}
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            />
          </div>
        </header>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                playSound('click');
                setCategoryFilter(cat);
              }}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-emerald-700 dark:bg-emerald-500 text-white dark:text-slate-950 shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-400'
              }`}
            >
              {cat === 'All' ? `${t.calcAllCategories} (${CALCULATORS.length})` : tr(cat)}
            </button>
          ))}
        </div>

        {/* Dedicated Calculator Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 ps-4d-perspective">
          {filteredCalculators.map((calc) => {
            const origIdx = CALCULATORS.findIndex((c) => c.id === calc.id);
            const cardTitle = hubCardTranslated[origIdx * 2] || tr(calc.shortTitle);
            const cardDesc = hubCardTranslated[origIdx * 2 + 1] || calc.description;
            return (
              <Link
                key={calc.id}
                to={`/calculators/${calc.id}`}
                onClick={() => playSound('click')}
                className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 rounded-2xl p-5 flex flex-col justify-between ps-4d-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <CalculatorIllustration calcId={calc.id} className="w-12 h-12 shrink-0 transition-transform duration-200 group-hover:scale-105" />
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {tr(calc.category)}
                    </span>
                  </div>
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {cardTitle}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                    {cardDesc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <span>{tr('Open Calculator')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Saved Comparisons */}
        {state.savedCalculations.length > 0 && (
          <section className="pt-4 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {t.calcSavedSnapshots}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {state.savedCalculations.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.calculatorTitle} · {item.primaryMetricLabel}
                    </p>
                    <p className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-0.5">
                      {item.primaryMetricValue}
                    </p>
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate mt-0.5">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{item.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteSavedCalculation(item.id)}
                    aria-label="Delete saved calculation"
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 pt-2">
          <Info className="w-4 h-4 shrink-0" />
          <span>{t.disclaimerShort}</span>
        </p>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: DEDICATED SINGLE CALCULATOR PAGE (/calculators/:calcId)
  // =========================================================================
  const localizedTitle = activeCopy[0] || activeMeta.title;
  const localizedDesc = activeCopy[1] || activeMeta.description;
  const localizedFormulaNote = activeCopy[2] || activeMeta.formulaNote;
  const localizedExample = activeCopy[3] || CALC_EXAMPLES[activeMeta.id];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {/* Breadcrumb back to Centre */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/calculators"
          onClick={() => playSound('click')}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.calcBackToCentre}
        </Link>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {tr(activeMeta.category)} · {CALCULATORS.findIndex((c) => c.id === activeMeta.id) + 1} / {CALCULATORS.length}
        </span>
      </div>

      {/* Dedicated Calculator Hero */}
      <div className={`rounded-2xl bg-gradient-to-br ${CATEGORY_GRADIENT[activeMeta.category]} p-6 sm:p-8 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-5`}>
        <div className="flex items-start gap-4 max-w-2xl">
          <div className="bg-white/95 rounded-2xl p-1.5 shrink-0 shadow-sm">
            <CalculatorIllustration calcId={activeMeta.id} className="w-12 h-12" />
          </div>
          <div>
            <p className="text-xs font-medium text-white/80">{tr(activeMeta.category)}</p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5">
              {localizedTitle}
            </h1>
            <p className="text-sm text-white/90 mt-1.5 leading-relaxed">{localizedDesc}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            openChatWithPrompt(`Explain how the ${activeMeta.title} works with a simple Indian rupee example and what assumptions I should check.`)
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl bg-white text-slate-900 hover:bg-emerald-50 transition-colors shrink-0 self-start sm:self-center cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 text-emerald-700" />
          {tr('Ask AI')}
        </button>
      </div>

      {/* Two-zone interactive workspace */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Inputs */}
          <div className="lg:col-span-5 space-y-5">
            {activeMeta.id === 'budget' && (
              <>
                <SliderField label={tr('Monthly Take-Home Income')} value={income} min={5000} max={500000} step={1000} unitPrefix="₹" onChange={setIncome} formatValue={(v) => formatCompactINR(v)} />
                <SliderField label={tr('Needs Allocation (%)')} value={needsPct} min={10} max={80} unitSuffix="%" onChange={(v) => { setNeedsPct(v); if (v + wantsPct > 100) setWantsPct(Math.max(0, 100 - v)); }} />
                <SliderField label={tr('Wants Allocation (%)')} value={wantsPct} min={0} max={Math.max(0, 100 - needsPct)} unitSuffix="%" onChange={setWantsPct} />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {tr('Remaining auto-assigned to Savings & Debt:')} <strong className="font-mono text-emerald-700 dark:text-emerald-400">{savingsPct}%</strong>
                </p>
              </>
            )}

            {activeMeta.id === 'savings-goal' && (
              <>
                <SliderField label={tr('Target Goal Amount')} value={goalTarget} min={5000} max={5000000} step={5000} unitPrefix="₹" onChange={setGoalTarget} formatValue={formatCompactINR} />
                <SliderField label={tr('Already Saved')} value={goalCurrent} min={0} max={goalTarget} step={1000} unitPrefix="₹" onChange={setGoalCurrent} formatValue={formatCompactINR} />
                <SliderField label={tr('Timeframe (Months)')} value={goalMonths} min={3} max={240} unitSuffix=" mo" onChange={setGoalMonths} />
                <SliderField label={tr('Expected Annual Return')} value={goalRate} min={0} max={18} step={0.5} unitSuffix="%" onChange={setGoalRate} />
              </>
            )}

            {activeMeta.id === 'simple-interest' && (
              <>
                <SliderField label={tr('Principal Amount')} value={siPrincipal} min={1000} max={2000000} step={1000} unitPrefix="₹" onChange={setSiPrincipal} formatValue={formatCompactINR} />
                <SliderField label={tr('Annual Interest Rate')} value={siRate} min={1} max={24} step={0.25} unitSuffix="%" onChange={setSiRate} />
                <SliderField label={tr('Tenure (Years)')} value={siYears} min={1} max={30} unitSuffix=" yr" onChange={setSiYears} />
              </>
            )}

            {activeMeta.id === 'compound-interest' && (
              <>
                <SliderField label={tr('Principal Amount')} value={ciPrincipal} min={1000} max={2000000} step={1000} unitPrefix="₹" onChange={setCiPrincipal} formatValue={formatCompactINR} />
                <SliderField label={tr('Annual Return Rate')} value={ciRate} min={1} max={24} step={0.25} unitSuffix="%" onChange={setCiRate} />
                <SliderField label={tr('Tenure (Years)')} value={ciYears} min={1} max={35} unitSuffix=" yr" onChange={setCiYears} />
                <div className="space-y-1.5">
                  <label className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 block">{tr('Compounding Frequency')}</label>
                  <select value={ciFreq} onChange={(e) => setCiFreq(Number(e.target.value))} className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl">
                    <option value={1}>{tr('Yearly (1×/year)')}</option>
                    <option value={2}>{tr('Half-Yearly (2×/year)')}</option>
                    <option value={4}>{tr('Quarterly (4×/year — common FD)')}</option>
                    <option value={12}>{tr('Monthly (12×/year)')}</option>
                  </select>
                </div>
              </>
            )}

            {activeMeta.id === 'sip' && (
              <>
                <SliderField label={tr('Monthly SIP Amount')} value={sipMonthly} min={500} max={100000} step={500} unitPrefix="₹" onChange={setSipMonthly} formatValue={formatCompactINR} />
                <SliderField label={tr('Expected Annual Return')} value={sipReturn} min={1} max={22} step={0.5} unitSuffix="%" onChange={setSipReturn} />
                <SliderField label={tr('Duration (Years)')} value={sipYears} min={1} max={40} unitSuffix=" yr" onChange={setSipYears} />
                <SliderField label={tr('Annual Step-Up')} value={sipStepUp} min={0} max={25} unitSuffix="%" onChange={setSipStepUp} />
              </>
            )}

            {activeMeta.id === 'emi' && (
              <>
                <SliderField label={tr('Loan Amount')} value={emiPrincipal} min={10000} max={10000000} step={10000} unitPrefix="₹" onChange={setEmiPrincipal} formatValue={formatCompactINR} />
                <SliderField label={tr('Annual Interest Rate')} value={emiRate} min={4} max={28} step={0.25} unitSuffix="%" onChange={setEmiRate} />
                <SliderField label={tr('Tenure (Years)')} value={emiYears} min={1} max={30} unitSuffix=" yr" onChange={setEmiYears} />
              </>
            )}

            {activeMeta.id === 'loan-eligibility' && (
              <>
                <SliderField label={tr('Net Monthly Income')} value={eligIncome} min={15000} max={500000} step={2500} unitPrefix="₹" onChange={setEligIncome} formatValue={formatCompactINR} />
                <SliderField label={tr('Existing Monthly EMIs')} value={eligExistingEmi} min={0} max={200000} step={1000} unitPrefix="₹" onChange={setEligExistingEmi} formatValue={formatCompactINR} />
                <SliderField label={tr('Expected Interest Rate')} value={eligRate} min={6} max={20} step={0.25} unitSuffix="%" onChange={setEligRate} />
                <SliderField label={tr('Loan Tenure (Years)')} value={eligTenure} min={1} max={30} unitSuffix=" yr" onChange={setEligTenure} />
                <SliderField label={tr('Max Safe EMI Ratio (FOIR)')} value={eligFoir} min={25} max={60} unitSuffix="%" onChange={setEligFoir} />
              </>
            )}

            {activeMeta.id === 'fd' && (
              <>
                <SliderField label={tr('FD Deposit Amount')} value={fdPrincipal} min={5000} max={5000000} step={5000} unitPrefix="₹" onChange={setFdPrincipal} formatValue={formatCompactINR} />
                <SliderField label={tr('Annual Interest Rate')} value={fdRate} min={3} max={10} step={0.1} unitSuffix="%" onChange={setFdRate} />
                <SliderField label={tr('Tenure (Years)')} value={fdYears} min={1} max={15} unitSuffix=" yr" onChange={setFdYears} />
              </>
            )}

            {activeMeta.id === 'rd' && (
              <>
                <SliderField label={tr('Monthly RD Deposit')} value={rdMonthly} min={500} max={100000} step={500} unitPrefix="₹" onChange={setRdMonthly} formatValue={formatCompactINR} />
                <SliderField label={tr('Annual Interest Rate')} value={rdRate} min={3} max={10} step={0.1} unitSuffix="%" onChange={setRdRate} />
                <SliderField label={tr('Tenure (Months)')} value={rdMonths} min={6} max={120} step={6} unitSuffix=" mo" onChange={setRdMonths} />
              </>
            )}

            {activeMeta.id === 'ppf' && (
              <>
                <SliderField label={tr('Yearly PPF Deposit (Max ₹1.5L)')} value={ppfYearly} min={500} max={150000} step={500} unitPrefix="₹" onChange={setPpfYearly} formatValue={formatCompactINR} />
                <SliderField label={tr('Illustrative Interest Rate')} value={ppfRate} min={5} max={9} step={0.1} unitSuffix="%" onChange={setPpfRate} />
                <SliderField label={tr('Duration (Years, Min 15)')} value={ppfYears} min={15} max={35} unitSuffix=" yr" onChange={setPpfYears} />
              </>
            )}

            {activeMeta.id === 'retirement' && (
              <>
                <SliderField label={tr('Current Age')} value={retAge} min={18} max={55} unitSuffix=" yr" onChange={(v) => { setRetAge(v); if (retTargetAge <= v + 4) setRetTargetAge(Math.min(70, v + 5)); }} />
                <SliderField label={tr('Retirement Age')} value={retTargetAge} min={Math.min(70, retAge + 5)} max={75} unitSuffix=" yr" onChange={setRetTargetAge} />
                <SliderField label={tr('Today’s Monthly Expense')} value={retExpense} min={10000} max={250000} step={2500} unitPrefix="₹" onChange={setRetExpense} formatValue={formatCompactINR} />
                <SliderField label={tr('Expected Inflation')} value={retInflation} min={3} max={10} step={0.5} unitSuffix="%" onChange={setRetInflation} />
                <SliderField label={tr('Expected Pre-Retire Return')} value={retReturn} min={5} max={16} step={0.5} unitSuffix="%" onChange={setRetReturn} />
                <SliderField label={tr('Years in Retirement')} value={retPostYears} min={10} max={35} unitSuffix=" yr" onChange={setRetPostYears} />
              </>
            )}

            {activeMeta.id === 'tax' && (
              <>
                <SliderField label={tr('Gross Annual Income')} value={taxIncome} min={300000} max={5000000} step={25000} unitPrefix="₹" onChange={setTaxIncome} formatValue={formatCompactINR} />
                <SliderField label={tr('Section 80C (Old Regime, max ₹1.5L)')} value={tax80C} min={0} max={150000} step={5000} unitPrefix="₹" onChange={setTax80C} formatValue={formatCompactINR} />
                <SliderField label={tr('Health Insurance 80D (Old)')} value={tax80D} min={0} max={100000} step={5000} unitPrefix="₹" onChange={setTax80D} formatValue={formatCompactINR} />
                <SliderField label={tr('HRA / Home Loan Interest (Old)')} value={taxHra} min={0} max={500000} step={10000} unitPrefix="₹" onChange={setTaxHra} formatValue={formatCompactINR} />
              </>
            )}

            {activeMeta.id === 'inflation' && (
              <>
                <SliderField label={tr('Present Cost')} value={infCost} min={1000} max={5000000} step={1000} unitPrefix="₹" onChange={setInfCost} formatValue={formatCompactINR} />
                <SliderField label={tr('Annual Inflation Rate')} value={infRate} min={1} max={15} step={0.5} unitSuffix="%" onChange={setInfRate} />
                <SliderField label={tr('Years Ahead')} value={infYears} min={1} max={40} unitSuffix=" yr" onChange={setInfYears} />
              </>
            )}

            {activeMeta.id === 'currency' && (
              <>
                <SliderField label={tr('Amount')} value={currAmount} min={1} max={1000000} step={10} onChange={setCurrAmount} />
                <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
                  <div>
                    <label className="text-xs font-medium text-slate-600 dark:text-slate-400 block mb-1">{tr('From')}</label>
                    <select value={currFrom} onChange={(e) => setCurrFrom(e.target.value)} className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl">
                      {Object.keys(ILLUSTRATIVE_RATES_TO_INR).map((code) => <option key={code} value={code}>{code}</option>)}
                    </select>
                  </div>
                  <button type="button" onClick={() => { setCurrFrom(currTo); setCurrTo(currFrom); playSound('click'); }} className="p-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl hover:bg-emerald-50 cursor-pointer" aria-label="Swap currencies">
                    <ArrowLeftRight className="w-4 h-4" />
                  </button>
                  <div>
                    <label className="text-xs font-medium text-slate-600 dark:text-slate-400 block mb-1">{tr('To')}</label>
                    <select value={currTo} onChange={(e) => setCurrTo(e.target.value)} className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl">
                      {Object.keys(ILLUSTRATIVE_RATES_TO_INR).map((code) => <option key={code} value={code}>{code}</option>)}
                    </select>
                  </div>
                </div>
              </>
            )}

            {activeMeta.id === 'salary' && (
              <>
                <SliderField label={tr('Annual CTC')} value={salCtc} min={200000} max={5000000} step={25000} unitPrefix="₹" onChange={setSalCtc} formatValue={formatCompactINR} />
                <SliderField label={tr('Employer PF (Annual)')} value={salEmpPf} min={0} max={150000} step={1200} unitPrefix="₹" onChange={setSalEmpPf} formatValue={formatCompactINR} />
                <SliderField label={tr('Employee PF (Annual)')} value={salSelfPf} min={0} max={150000} step={1200} unitPrefix="₹" onChange={setSalSelfPf} formatValue={formatCompactINR} />
                <SliderField label={tr('Monthly Prof. Tax')} value={salPt} min={0} max={300} step={50} unitPrefix="₹" onChange={setSalPt} />
              </>
            )}

            {activeMeta.id === 'net-worth' && (
              <>
                <SliderField label={tr('Cash, Bank & FD')} value={nwCash} min={0} max={5000000} step={5000} unitPrefix="₹" onChange={setNwCash} formatValue={formatCompactINR} />
                <SliderField label={tr('Investments (PF / MF / Shares)')} value={nwInvest} min={0} max={10000000} step={10000} unitPrefix="₹" onChange={setNwInvest} formatValue={formatCompactINR} />
                <SliderField label={tr('Gold & Property')} value={nwGoldProp} min={0} max={20000000} step={25000} unitPrefix="₹" onChange={setNwGoldProp} formatValue={formatCompactINR} />
                <SliderField label={tr('Loans Remaining')} value={nwLoans} min={0} max={15000000} step={10000} unitPrefix="₹" onChange={setNwLoans} formatValue={formatCompactINR} />
                <SliderField label={tr('Credit Card & Short Debt')} value={nwCardDebt} min={0} max={1000000} step={2500} unitPrefix="₹" onChange={setNwCardDebt} formatValue={formatCompactINR} />
              </>
            )}

            {/* Save snapshot bar */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex gap-2">
              <input
                type="text"
                value={saveLabel}
                onChange={(e) => setSaveLabel(e.target.value)}
                placeholder={tr('Label (e.g. Dream Bike Plan)')}
                className="flex-1 min-w-0 px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl"
              />
              <button
                type="button"
                onClick={handleSaveSnapshot}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white shrink-0 cursor-pointer"
              >
                {justSaved ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                {justSaved ? tr('Saved') : t.calcSaveSnapshot}
              </button>
            </div>
          </div>

          {/* RIGHT: Live Results & Chart */}
          <div className="lg:col-span-7 space-y-5">
            {activeMeta.id === 'budget' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Needs')} value={formatINR(budgetData[0].value)} sub={`${needsPct}%`} />
                  <MetricCard label={tr('Wants')} value={formatINR(budgetData[1].value)} sub={`${wantsPct}%`} />
                  <MetricCard label={tr('Savings & Debt')} value={formatINR(budgetData[2].value)} accent sub={`${savingsPct}%`} />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={budgetData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={3}>
                        {budgetData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i]} />)}
                      </Pie>
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'savings-goal' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Monthly Saving Needed')} value={formatINR(goalRes.monthlyNeeded)} accent />
                  <MetricCard label={tr('Future Value of Saved')} value={formatINR(goalRes.futureCurrent)} />
                  <MetricCard label={tr('Estimated Gains')} value={formatINR(goalRes.estimatedGains)} />
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: tr('Already Saved'), Amount: goalCurrent },
                      { name: tr('Deposited'), Amount: Math.max(0, goalRes.totalContribution - goalCurrent) },
                      { name: tr('Est. Gains'), Amount: goalRes.estimatedGains },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="name" fontSize={12} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Bar dataKey="Amount" fill="#047857" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'simple-interest' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Principal')} value={formatINR(siPrincipal)} />
                  <MetricCard label={tr('Simple Interest')} value={formatINR(siRes.interest)} />
                  <MetricCard label={tr('Maturity Amount')} value={formatINR(siRes.total)} accent />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={siRes.timeline}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="year" fontSize={11} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                      <Area type="monotone" dataKey="principal" stackId="1" stroke="#64748b" fill="#94a3b8" fillOpacity={0.35} name={tr('Principal')} />
                      <Area type="monotone" dataKey="interest" stackId="1" stroke="#047857" fill="#10b981" fillOpacity={0.55} name={tr('Interest')} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'compound-interest' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Principal')} value={formatINR(ciPrincipal)} />
                  <MetricCard label={tr('Compound Interest')} value={formatINR(ciRes.interest)} />
                  <MetricCard label={tr('Maturity Amount')} value={formatINR(ciRes.total)} accent />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={ciRes.timeline}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="year" fontSize={11} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                      <Area type="monotone" dataKey="principal" stackId="1" stroke="#64748b" fill="#94a3b8" fillOpacity={0.35} name={tr('Principal')} />
                      <Area type="monotone" dataKey="interest" stackId="1" stroke="#0284c7" fill="#0ea5e9" fillOpacity={0.55} name={tr('Interest')} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'sip' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Total Invested')} value={formatCompactINR(sipRes.invested)} />
                  <MetricCard label={tr('Estimated Returns')} value={formatCompactINR(sipRes.gains)} />
                  <MetricCard label={tr('Projected Corpus')} value={formatCompactINR(sipRes.value)} accent />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={sipRes.timeline}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="year" fontSize={11} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                      <Area type="monotone" dataKey="invested" stackId="1" stroke="#0284c7" fill="#0ea5e9" fillOpacity={0.4} name={tr('Invested')} />
                      <Area type="monotone" dataKey="returns" stackId="1" stroke="#047857" fill="#10b981" fillOpacity={0.55} name={tr('Est. Gains')} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'emi' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Monthly EMI')} value={formatINR(emiRes.emi)} accent />
                  <MetricCard label={tr('Total Interest')} value={formatCompactINR(emiRes.totalInterest)} />
                  <MetricCard label={tr('Total Payable')} value={formatCompactINR(emiRes.totalPayment)} />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={emiRes.schedule}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="year" fontSize={11} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                      <Bar dataKey="principalPaid" stackId="a" fill="#047857" name={tr('Principal')} />
                      <Bar dataKey="interestPaid" stackId="a" fill="#d97706" name={tr('Interest')} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'loan-eligibility' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Max Eligible Loan')} value={formatCompactINR(eligRes.maxLoan)} accent />
                  <MetricCard label={tr('Safe Monthly EMI')} value={formatINR(eligRes.maxAllowedEmi)} />
                  <MetricCard label={tr('Est. Total Interest')} value={formatCompactINR(eligRes.totalInterest)} />
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: tr('Principal'), value: eligRes.maxLoan },
                          { name: tr('Interest'), value: eligRes.totalInterest },
                        ]}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={56}
                        outerRadius={90}
                      >
                        <Cell fill="#047857" />
                        <Cell fill="#d97706" />
                      </Pie>
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'fd' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Deposit Amount')} value={formatINR(fdRes.invested)} />
                  <MetricCard label={tr('Interest Earned')} value={formatINR(fdRes.interest)} />
                  <MetricCard label={tr('Maturity Amount')} value={formatINR(fdRes.maturity)} accent />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={fdRes.timeline}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="year" fontSize={11} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                      <Area type="monotone" dataKey="principal" stackId="1" stroke="#64748b" fill="#94a3b8" fillOpacity={0.35} name={tr('Deposit')} />
                      <Area type="monotone" dataKey="interest" stackId="1" stroke="#047857" fill="#10b981" fillOpacity={0.55} name={tr('Interest')} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'rd' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Total Deposited')} value={formatINR(rdRes.invested)} />
                  <MetricCard label={tr('Interest Earned')} value={formatINR(rdRes.interest)} />
                  <MetricCard label={tr('RD Maturity')} value={formatINR(rdRes.maturity)} accent />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={rdRes.timeline}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="year" fontSize={11} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                      <Bar dataKey="invested" stackId="a" fill="#0284c7" name={tr('Deposited')} />
                      <Bar dataKey="interest" stackId="a" fill="#10b981" name={tr('Interest')} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'ppf' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Total Invested')} value={formatCompactINR(ppfRes.invested)} />
                  <MetricCard label={tr('Compounded Interest')} value={formatCompactINR(ppfRes.interest)} />
                  <MetricCard label={tr('PPF Maturity Value')} value={formatCompactINR(ppfRes.maturity)} accent />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={ppfRes.timeline}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="year" fontSize={11} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                      <Area type="monotone" dataKey="invested" stackId="1" stroke="#0f766e" fill="#14b8a6" fillOpacity={0.4} name={tr('Invested')} />
                      <Area type="monotone" dataKey="interest" stackId="1" stroke="#d97706" fill="#f59e0b" fillOpacity={0.5} name={tr('Interest')} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'retirement' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Required Corpus')} value={formatCompactINR(retRes.requiredCorpus)} accent />
                  <MetricCard label={tr('Monthly SIP Needed')} value={formatINR(retRes.requiredMonthlySip)} sub={`${retRes.yearsToRetire} yr`} />
                  <MetricCard label={tr('Future Monthly Spend')} value={formatINR(retRes.futureMonthlyExpense)} sub={`${retInflation}%`} />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={retRes.timeline}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="year" fontSize={10} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                      <Area type="monotone" dataKey="invested" stroke="#64748b" fill="#94a3b8" fillOpacity={0.35} name={tr('Invested')} />
                      <Area type="monotone" dataKey="corpus" stroke="#047857" fill="#10b981" fillOpacity={0.45} name={tr('Projected Corpus')} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'tax' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('New Regime (Est.)')} value={formatINR(taxRes.newTotal)} accent={taxRes.recommended === 'New Regime'} sub={formatCompactINR(taxRes.newTaxable)} />
                  <MetricCard label={tr('Old Regime (Est.)')} value={formatINR(taxRes.oldTotal)} accent={taxRes.recommended === 'Old Regime'} sub={formatCompactINR(taxRes.oldTaxable)} />
                  <MetricCard label={tr(taxRes.recommended)} value={formatINR(taxRes.savings)} sub={tr('per year (illustrative)')} />
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { regime: tr('New Regime'), Tax: taxRes.newTotal },
                      { regime: tr('Old Regime'), Tax: taxRes.oldTotal },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="regime" fontSize={12} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Bar dataKey="Tax" fill="#0284c7" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'inflation' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Today’s Cost')} value={formatINR(infCost)} />
                  <MetricCard label={tr('Future Cost')} value={formatINR(infRes.futureCost)} sub={`${infYears} yr`} accent />
                  <MetricCard label={tr('Today’s Value in Future')} value={formatINR(infRes.purchasingPowerOfTodayAmount)} />
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={infRes.timeline}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="year" fontSize={11} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                      <Area type="monotone" dataKey="cost" stroke="#e11d48" fill="#fb7185" fillOpacity={0.35} name={tr('Future Cost')} />
                      <Area type="monotone" dataKey="power" stroke="#0284c7" fill="#38bdf8" fillOpacity={0.35} name={tr('Purchasing Power')} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'currency' && (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-3">
                  <MetricCard label={`${tr('Currency')} (${currTo})`} value={`${currRes.symbol}${currRes.converted.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`} accent />
                  <MetricCard label={tr('Illustrative Rate')} value={`1 ${currFrom} = ${currRes.unitRate.toFixed(3)} ${currTo}`} sub={tr('Offline educational reference')} />
                </div>
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
                  {tr('These are illustrative offline educational rates, NOT live forex market quotes. Always check your bank or RBI reference rate before transferring money.')}
                </div>
              </div>
            )}

            {activeMeta.id === 'salary' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Est. Monthly In-Hand')} value={formatINR(salRes.monthlyTakeHome)} accent />
                  <MetricCard label={tr('Monthly Tax (Est.)')} value={formatINR(salRes.monthlyIncomeTax)} />
                  <MetricCard label={tr('Monthly Employee PF')} value={formatINR(salRes.monthlyEmployeePf)} />
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: tr('In-Hand'), value: salRes.monthlyTakeHome },
                          { name: tr('Income Tax'), value: salRes.monthlyIncomeTax },
                          { name: tr('Employee PF'), value: salRes.monthlyEmployeePf },
                          { name: tr('Prof. Tax'), value: salRes.monthlyProfTax },
                        ]}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={52}
                        outerRadius={88}
                      >
                        {CHART_COLORS.map((col, idx) => <Cell key={idx} fill={col} />)}
                      </Pie>
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {activeMeta.id === 'net-worth' && (
              <>
                <div className="grid sm:grid-cols-3 gap-3">
                  <MetricCard label={tr('Total Assets')} value={formatCompactINR(totalAssets)} />
                  <MetricCard label={tr('Total Liabilities')} value={formatCompactINR(totalLiabilities)} />
                  <MetricCard label={tr('Net Worth')} value={formatCompactINR(netWorth)} accent={netWorth >= 0} />
                </div>
                <div className="h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { name: tr('Assets'), Value: totalAssets },
                      { name: tr('Liabilities'), Value: totalLiabilities },
                      { name: tr('Net Worth'), Value: Math.max(0, netWorth) },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="name" fontSize={12} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Bar dataKey="Value" fill="#047857" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

            {/* Formula, assumptions & real Indian example */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{t.calcFormula} &amp; {t.calcAssumptions}</p>
                <p className="font-mono text-xs text-emerald-700 dark:text-emerald-400">{activeMeta.formulaLabel}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{localizedFormulaNote}</p>
              </div>
              <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/60 p-4 space-y-1.5">
                <p className="text-xs font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                  {t.calcRealExample}
                </p>
                <p className="text-xs text-amber-900/90 dark:text-amber-200/90 leading-relaxed">{localizedExample}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Switch to another calculator */}
      <section className="space-y-3">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{tr('Switch calculator')}</p>
        <div className="flex flex-wrap gap-2">
          {CALCULATORS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                playSound('click');
                navigate(`/calculators/${c.id}`);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                c.id === activeMeta.id
                  ? 'bg-emerald-700 dark:bg-emerald-500 text-white dark:text-slate-950 border-emerald-700 dark:border-emerald-500'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-400'
              }`}
            >
              {tr(c.shortTitle)}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
