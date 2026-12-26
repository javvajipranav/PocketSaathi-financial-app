import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, Plus, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/calculations';
import { playSound } from '../utils/sound';
import type { LifeGoalItem } from '../types';

const DEFAULT_GOALS: LifeGoalItem[] = [
  { id: 'def-emg', title: '6-Month Emergency Fund', category: 'emergency', targetAmount: 150000, currentSaved: 35000, yearsAway: 2, expectedReturnPct: 6 },
  { id: 'def-veh', title: 'Two-Wheeler / Vehicle', category: 'vehicle', targetAmount: 120000, currentSaved: 20000, yearsAway: 3, expectedReturnPct: 8 },
  { id: 'def-home', title: 'House Down Payment', category: 'house', targetAmount: 1000000, currentSaved: 100000, yearsAway: 8, expectedReturnPct: 10 },
];

function requiredMonthlySip(target: number, current: number, years: number, annualPct: number): number {
  const n = Math.max(1, years * 12);
  const r = annualPct / 100 / 12;
  const futureCurrent = current * Math.pow(1 + r, n);
  const gap = Math.max(0, target - futureCurrent);
  if (gap === 0) return 0;
  if (r === 0) return Math.round(gap / n);
  return Math.round(gap / (((Math.pow(1 + r, n) - 1) / r) * (1 + r)));
}

export function FutureLifePlannerPage() {
  const { state, savePlannerGoal, deletePlannerGoal } = useApp();
  const goals = state.plannerGoals.length > 0 ? state.plannerGoals : DEFAULT_GOALS;
  const usingDefaults = state.plannerGoals.length === 0;

  const [title, setTitle] = useState('');
  const [target, setTarget] = useState(200000);
  const [saved, setSaved] = useState(15000);
  const [years, setYears] = useState(4);
  const [rate, setRate] = useState(9);

  const enriched = useMemo(
    () =>
      goals
        .map((g) => ({
          ...g,
          progressPct: Math.min(100, Math.round((g.currentSaved / Math.max(1, g.targetAmount)) * 100)),
          monthlySip: requiredMonthlySip(g.targetAmount, g.currentSaved, g.yearsAway, g.expectedReturnPct),
        }))
        .sort((a, b) => a.yearsAway - b.yearsAway),
    [goals]
  );

  const totalMonthlySip = enriched.reduce((sum, g) => sum + g.monthlySip, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    playSound('success');
    if (usingDefaults) {
      DEFAULT_GOALS.forEach((d) => savePlannerGoal(d));
    }
    savePlannerGoal({
      id: `goal-${Date.now()}`,
      title: title.trim().slice(0, 50),
      category: 'custom',
      targetAmount: Math.max(1000, target),
      currentSaved: Math.max(0, saved),
      yearsAway: Math.max(1, Math.min(40, years)),
      expectedReturnPct: Math.max(0, Math.min(18, rate)),
    });
    setTitle('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
            Future Life Planner · Goal Timeline
          </p>
          <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white inline-flex items-center gap-2.5">
            <CalendarClock className="w-7 h-7 text-teal-600" />
            Map Your Money Milestones
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Add real financial goals and see the estimated monthly saving needed for each milestone.
          </p>
        </div>
        <Link to="/labs" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline self-start">
          ← All Labs
        </Link>
      </header>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Add goal form */}
        <form
          onSubmit={handleAdd}
          className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4"
        >
          <h2 className="font-display text-base font-bold">Add New Goal</h2>
          <div className="space-y-1">
            <label className="text-xs font-semibold">Goal Name</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Higher Studies, Laptop"
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold">Target (₹)</label>
              <input type="number" min={1000} value={target} onChange={(e) => setTarget(Number(e.target.value))} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">Saved (₹)</label>
              <input type="number" min={0} value={saved} onChange={(e) => setSaved(Number(e.target.value))} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold">Years Away</label>
              <input type="number" min={1} max={40} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">Est. Return %</label>
              <input type="number" min={0} max={18} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono" />
            </div>
          </div>
          <button type="submit" className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold">
            <Plus className="w-4 h-4" /> Add Goal to Timeline
          </button>
          <p className="text-[11px] text-slate-500">
            Estimated total monthly saving across goals: <strong className="font-mono text-emerald-700 dark:text-emerald-400">{formatINR(totalMonthlySip)}/mo</strong>
          </p>
        </form>

        {/* Timeline & Chart */}
        <section className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
            <h2 className="font-display text-base font-bold">Target vs Already Saved</h2>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={enriched}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                  <XAxis dataKey="title" tick={{ fontSize: 10 }} />
                  <YAxis tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(val: unknown) => formatINR(Number(val))} />
                  <Bar dataKey="currentSaved" name="Saved" fill="#059669" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="targetAmount" name="Target" fill="#0284c7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-3">
            {enriched.map((g) => (
              <div key={g.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-teal-700 dark:text-teal-400">In {g.yearsAway} yr{g.yearsAway > 1 ? 's' : ''}</p>
                    <h3 className="font-display text-base font-bold">{g.title}</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">{formatINR(g.monthlySip)}/mo</span>
                    {!usingDefaults && (
                      <button type="button" onClick={() => deletePlannerGoal(g.id)} className="text-slate-400 hover:text-rose-600 p-1" aria-label={`Delete ${g.title}`}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all" style={{ width: `${Math.max(4, g.progressPct)}%` }} />
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-500">
                  <span>Saved {formatINR(g.currentSaved)} ({g.progressPct}%)</span>
                  <span>Target {formatINR(g.targetAmount)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
