import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ShieldCheck, TrendingUp } from 'lucide-react';
import { formatINR } from '../utils/calculations';
import { RobotMascot } from '../components/RobotMascot';
import { playSound } from '../utils/sound';
import { useApp } from '../context/AppContext';

const STARTING_CAPITAL = 100000;

const MARKET_SCENARIOS = [
  { id: 'steady', label: 'Steady Economy', rates: { equity: 0.11, debt: 0.068, gold: 0.075, cash: 0.035 }, note: 'Balanced long-term educational illustration.' },
  { id: 'bull', label: 'Optimistic Rally', rates: { equity: 0.19, debt: 0.065, gold: 0.05, cash: 0.035 }, note: 'Equity surges in high growth years; debt lags slightly.' },
  { id: 'dip', label: 'Market Dip (-15% Yr 2)', rates: { equity: 0.04, debt: 0.07, gold: 0.11, cash: 0.035 }, note: 'Gold and debt cushion sudden equity drawdowns.' },
  { id: 'inflation', label: 'High Inflation', rates: { equity: 0.08, debt: 0.058, gold: 0.13, cash: 0.03 }, note: 'Idle cash loses purchasing power fastest during inflation.' },
];

export function InvestmentPlaygroundPage() {
  const { t } = useApp();
  const [equity, setEquity] = useState(50);
  const [debt, setDebt] = useState(25);
  const [gold, setGold] = useState(15);
  const [scenarioId, setScenarioId] = useState('steady');
  const [years, setYears] = useState(5);

  const totalAllocated = equity + debt + gold;
  const cash = Math.max(0, 100 - totalAllocated);
  const overAllocated = totalAllocated > 100;
  const scenario = MARKET_SCENARIOS.find((s) => s.id === scenarioId) ?? MARKET_SCENARIOS[0];

  const projection = useMemo(() => {
    // Normalize proportionally when sliders exceed 100% so starting capital stays exactly ₹1,00,000
    const divisor = totalAllocated > 100 ? totalAllocated : 100;
    const eqShare = equity / divisor;
    const dbShare = debt / divisor;
    const gdShare = gold / divisor;
    const csShare = totalAllocated > 100 ? 0 : cash / 100;
    let eqVal = STARTING_CAPITAL * eqShare;
    let dbVal = STARTING_CAPITAL * dbShare;
    let gdVal = STARTING_CAPITAL * gdShare;
    let csVal = STARTING_CAPITAL * csShare;

    const rows = [{ year: 'Start', total: Math.round(STARTING_CAPITAL) }];
    for (let y = 1; y <= years; y++) {
      const dipFactor = scenario.id === 'dip' && y === 2 ? -0.15 : scenario.rates.equity;
      eqVal *= 1 + dipFactor;
      dbVal *= 1 + scenario.rates.debt;
      gdVal *= 1 + scenario.rates.gold;
      csVal *= 1 + scenario.rates.cash;
      rows.push({ year: `Yr ${y}`, total: Math.round(eqVal + dbVal + gdVal + csVal) });
    }
    return rows;
  }, [equity, debt, gold, cash, totalAllocated, years, scenario]);

  const finalVal = projection[projection.length - 1]?.total ?? STARTING_CAPITAL;
  const gain = finalVal - STARTING_CAPITAL;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <RobotMascot mood={gain >= 0 ? 'happy' : 'alert'} size={66} />
          <div>
            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              {t.investmentPlaygroundTitle} · Fictional ₹1,00,000
            </p>
            <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              Simulate Diversification Risk-Free
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Experiment with asset allocation and see how market scenarios behave over time.
            </p>
          </div>
        </div>
        <Link to="/labs" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline self-start">
          ← All Labs
        </Link>
      </header>

      <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          <strong>Educational simulation only:</strong> Simulated figures use fictional money and hypothetical annual assumptions. Real market returns fluctuate and are NEVER guaranteed.
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5">
          <h2 className="font-display text-base font-bold">Allocate ₹1,00,000</h2>
          {[
            { label: 'Equity Index Fund', val: equity, set: setEquity, color: 'text-indigo-600 dark:text-indigo-400' },
            { label: 'Debt / Fixed Deposit', val: debt, set: setDebt, color: 'text-sky-600 dark:text-sky-400' },
            { label: 'Gold ETF', val: gold, set: setGold, color: 'text-amber-600 dark:text-amber-400' },
          ].map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="flex justify-between text-xs sm:text-sm">
                <span>{item.label}</span>
                <span className={`font-mono font-bold ${item.color}`}>{item.val}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={item.val}
                onChange={(e) => item.set(Number(e.target.value))}
                className="ps-slider"
              />
            </div>
          ))}
          <div className={`p-3 rounded-xl text-xs font-mono flex justify-between ${overAllocated ? 'bg-rose-50 dark:bg-rose-950/35 text-rose-700' : 'bg-slate-50 dark:bg-slate-800/60'}`}>
            <span>Savings Cash (remaining)</span>
            <span className="font-bold">{overAllocated ? 'Reduce above 100%!' : `${cash}%`}</span>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-semibold">Market Scenario</p>
            <div className="grid grid-cols-2 gap-2">
              {MARKET_SCENARIOS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => { playSound('click'); setScenarioId(s.id); }}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all ${
                    s.id === scenarioId
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500">{scenario.note}</p>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Simulation Horizon</span>
              <span className="font-mono font-bold">{years} years</span>
            </div>
            <input type="range" min={3} max={15} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="ps-slider" />
          </div>
        </section>

        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
              <p className="text-[11px] text-slate-500">Simulated Capital</p>
              <p className="font-mono text-base sm:text-lg font-bold tabular-nums">{formatINR(STARTING_CAPITAL)}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/35">
              <p className="text-[11px] text-emerald-700 dark:text-emerald-300">Illustrative Value</p>
              <p className="font-mono text-base sm:text-lg font-bold text-emerald-800 dark:text-emerald-200 tabular-nums">{formatINR(finalVal)}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/35">
              <p className="text-[11px] text-indigo-700 dark:text-indigo-300">Net Change</p>
              <p className="font-mono text-base sm:text-lg font-bold text-indigo-800 dark:text-indigo-200 tabular-nums">
                {gain >= 0 ? '+' : ''}{formatINR(gain)}
              </p>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={projection}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.22} />
                <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(val: unknown) => [formatINR(Number(val)), 'Simulated Value']} />
                <Line type="monotone" dataKey="total" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              Compare with SIP &amp; FD calculators for exact math
            </span>
            <Link to="/calculators/sip" className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
              Open SIP Calculator →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
