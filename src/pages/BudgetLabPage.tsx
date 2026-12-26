import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { AlertTriangle, BookmarkPlus, Trash2, Wallet } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/calculations';
import { RobotMascot } from '../components/RobotMascot';
import { playSound } from '../utils/sound';

const STRESS_EVENTS = [
  { label: 'Phone screen repair', amount: 4500 },
  { label: 'Sudden clinic & medicine bill', amount: 3200 },
  { label: 'Family travel emergency', amount: 6000 },
  { label: 'Laptop charger / battery replacement', amount: 3800 },
];

export function BudgetLabPage() {
  const { state, saveBudgetSnapshot, deleteBudgetSnapshot } = useApp();
  const [label, setLabel] = useState('Student Monthly Plan');
  const [income, setIncome] = useState(30000);
  const [needs, setNeeds] = useState(14500);
  const [wants, setWants] = useState(7500);
  const [savings, setSavings] = useState(5000);
  const [emergency, setEmergency] = useState(3000);
  const [shock, setShock] = useState<{ label: string; amount: number } | null>(null);
  const [savedMsg, setSavedMsg] = useState(false);

  const totalAllocated = needs + wants + savings + emergency;
  const remaining = income - totalAllocated;
  const savingsRate = income > 0 ? Math.round(((savings + emergency) / income) * 100) : 0;

  const chartData = useMemo(
    () => [
      { name: 'Needs', value: Math.max(0, needs), color: '#0284c7' },
      { name: 'Wants', value: Math.max(0, wants), color: '#f59e0b' },
      { name: 'Savings/SIP', value: Math.max(0, savings), color: '#059669' },
      { name: 'Emergency', value: Math.max(0, emergency), color: '#7c3aed' },
    ],
    [needs, wants, savings, emergency]
  );

  const triggerShock = () => {
    const picked = STRESS_EVENTS[Math.floor(Math.random() * STRESS_EVENTS.length)];
    playSound('notify');
    setShock(picked);
  };

  const handleSave = () => {
    playSound('success');
    saveBudgetSnapshot({
      id: `bgt-${Date.now()}`,
      label: label.trim().slice(0, 40) || 'My Budget',
      income,
      needs,
      wants,
      savings,
      emergency,
      date: new Date().toISOString(),
    });
    setSavedMsg(true);
    window.setTimeout(() => setSavedMsg(false), 1800);
  };

  const apply503020 = () => {
    playSound('click');
    setNeeds(Math.round(income * 0.5));
    setWants(Math.round(income * 0.3));
    setSavings(Math.round(income * 0.12));
    setEmergency(Math.round(income * 0.08));
  };

  const mood = remaining < 0 ? 'alert' : savingsRate >= 20 ? 'happy' : 'thinking';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <RobotMascot mood={mood} size={66} />
          <div>
            <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
              Personal Budget Lab · Fictional Sandbox
            </p>
            <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              Practice Monthly Cashflow
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Drag the sliders to balance fictional income, bills, fun, savings &amp; emergency funds.
            </p>
          </div>
        </div>
        <Link to="/labs" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline self-start">
          ← All Labs
        </Link>
      </header>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              maxLength={40}
              aria-label="Budget scenario name"
              className="px-3 py-2 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
            <button
              type="button"
              onClick={apply503020}
              className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-emerald-400 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
            >
              Apply 50 / 30 / 20 Preset
            </button>
          </div>

          {[
            { name: 'Monthly Income / Allowance', val: income, set: setIncome, max: 150000, step: 1000, color: 'text-slate-900 dark:text-white' },
            { name: 'Essential Needs (rent, food, travel)', val: needs, set: setNeeds, max: 100000, step: 500, color: 'text-sky-700 dark:text-sky-400' },
            { name: 'Wants (dining, shopping, OTT)', val: wants, set: setWants, max: 60000, step: 500, color: 'text-amber-600 dark:text-amber-400' },
            { name: 'Long-Term Savings / SIPs', val: savings, set: setSavings, max: 60000, step: 500, color: 'text-emerald-700 dark:text-emerald-400' },
            { name: 'Emergency Reserve Contribution', val: emergency, set: setEmergency, max: 40000, step: 500, color: 'text-violet-700 dark:text-violet-400' },
          ].map((row) => (
            <div key={row.name} className="space-y-1.5">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-300">{row.name}</span>
                <span className={`font-mono font-bold tabular-nums ${row.color}`}>
                  {formatINR(row.val)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={row.max}
                step={row.step}
                value={row.val}
                onChange={(e) => row.set(Number(e.target.value))}
                className="ps-slider"
              />
            </div>
          ))}

          <div className="flex flex-wrap gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold"
            >
              <BookmarkPlus className="w-4 h-4" />
              {savedMsg ? 'Saved!' : 'Save Scenario'}
            </button>
            <button
              type="button"
              onClick={triggerShock}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-400 text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/35 text-xs sm:text-sm font-semibold"
            >
              <AlertTriangle className="w-4 h-4" />
              Stress-Test Surprise Bill
            </button>
          </div>
        </section>

        {/* Live chart + health summary */}
        <section className="lg:col-span-5 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold inline-flex items-center gap-2">
                <Wallet className="w-5 h-5 text-emerald-600" />
                Live Breakdown
              </h2>
              <span className={`font-mono text-xs font-bold ${remaining < 0 ? 'text-rose-600' : 'text-emerald-700 dark:text-emerald-400'}`}>
                {remaining < 0 ? `Deficit ${formatINR(Math.abs(remaining))}` : `Unallocated ${formatINR(remaining)}`}
              </span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={56} outerRadius={86} paddingAngle={3}>
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: unknown) => formatINR(Number(val))} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <p className="text-slate-500">Savings Rate</p>
                <p className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-400">{savingsRate}%</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <p className="text-slate-500">Needs Ratio</p>
                <p className="font-mono text-lg font-bold text-sky-700 dark:text-sky-400">
                  {income > 0 ? Math.round((needs / income) * 100) : 0}%
                </p>
              </div>
            </div>

            {shock && (
              <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                emergency >= shock.amount
                  ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
              }`}>
                <p className="font-bold">Surprise Bill: {shock.label} ({formatINR(shock.amount)})</p>
                <p className="mt-1">
                  {emergency >= shock.amount
                    ? `Covered smoothly! Your monthly emergency fund (${formatINR(emergency)}) absorbs this without borrowing.`
                    : `Shortfall of ${formatINR(shock.amount - emergency)}. You would need to dip into Wants or prior emergency savings instead of a high-interest loan.`}
                </p>
              </div>
            )}
          </div>

          {state.budgetSnapshots.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-3">
              <h3 className="font-display text-sm font-bold">Saved Scenarios ({state.budgetSnapshots.length})</h3>
              <ul className="space-y-2 max-h-52 overflow-y-auto text-xs">
                {state.budgetSnapshots.map((s) => (
                  <li key={s.id} className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{s.label}</p>
                      <p className="font-mono text-slate-500">
                        Income {formatINR(s.income)} · Save {formatINR(s.savings + s.emergency)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteBudgetSnapshot(s.id)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                      aria-label="Delete saved budget scenario"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
