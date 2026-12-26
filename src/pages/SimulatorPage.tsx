import { useMemo, useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  Gamepad2,
  Layers,
  RotateCcw,
  Shield,
  Target,
} from 'lucide-react';
import { SIMULATOR_PROFILES } from '../data/simulator';
import { LIFE_SCENARIOS, simulateTenYearComparison } from '../data/lifeScenarios';
import type { SimulatorChoice, SimulatorProfile } from '../types';
import { formatCompactINR, formatINR } from '../utils/calculations';
import { useApp } from '../context/AppContext';
import { RobotMascot } from '../components/RobotMascot';
import { CelebrationBurst } from '../components/CelebrationBurst';
import { playSound } from '../utils/sound';

type TopTab = 'scenarios' | 'monthly';
type SimPhase = 'select' | 'allocate' | 'playing' | 'summary';

interface MonthLog {
  month: number;
  eventTitle: string;
  choiceLabel: string;
  lesson: string;
  savingsTotal: number;
  savingsDelta: number;
  emergency: number;
  emergencyDelta: number;
  happiness: number;
  happinessDelta: number;
}

export function SimulatorPage() {
  const { addSimulatorRun, state, t } = useApp();
  const [tab, setTab] = useState<TopTab>('monthly');

  // 6-Month Simulator state (preserved completely)
  const [phase, setPhase] = useState<SimPhase>('select');
  const [profile, setProfile] = useState<SimulatorProfile>(SIMULATOR_PROFILES[0]);
  const [allocations, setAllocations] = useState(SIMULATOR_PROFILES[0].defaultAllocations);
  const [monthIdx, setMonthIdx] = useState(0);
  const [emergency, setEmergency] = useState(SIMULATOR_PROFILES[0].startingEmergency);
  const [savingsTotal, setSavingsTotal] = useState(0);
  const [happiness, setHappiness] = useState(70);
  const [logs, setLogs] = useState<MonthLog[]>([]);
  const [lastLesson, setLastLesson] = useState<string | null>(null);
  const [lastDelta, setLastDelta] = useState<{ sav: number; em: number } | null>(null);
  const [celebrate, setCelebrate] = useState(false);

  // 9 Interactive Life Scenarios Lab state
  const [activeScenarioId, setActiveScenarioId] = useState(LIFE_SCENARIOS[0].id);
  const [pickedChoiceIdx, setPickedChoiceIdx] = useState<number | null>(null);

  const activeScenario = useMemo(
    () => LIFE_SCENARIOS.find((s) => s.id === activeScenarioId) ?? LIFE_SCENARIOS[0],
    [activeScenarioId]
  );

  const comparisonData = useMemo(
    () =>
      simulateTenYearComparison(
        activeScenario.startingSavings,
        activeScenario.choices[0],
        activeScenario.choices[1]
      ),
    [activeScenario]
  );

  const totalAllocated = useMemo(
    () =>
      allocations.essentials +
      allocations.lifestyle +
      allocations.savings +
      allocations.emergency +
      allocations.debtOrInvest,
    [allocations]
  );

  const pickProfile = (p: SimulatorProfile) => {
    playSound('click');
    setProfile(p);
    setAllocations({ ...p.defaultAllocations });
    setPhase('allocate');
    setLastLesson(null);
    setLastDelta(null);
  };

  const startMonths = () => {
    playSound('simEvent');
    setMonthIdx(0);
    setEmergency(profile.startingEmergency);
    setSavingsTotal(0);
    setHappiness(70);
    setLogs([]);
    setLastLesson(null);
    setLastDelta(null);
    setPhase('playing');
  };

  const handleChoice = (choice: SimulatorChoice) => {
    const monthlyBuild = allocations.savings + allocations.debtOrInvest;
    const nextSavings = Math.max(0, savingsTotal + monthlyBuild - Math.max(0, choice.cost * 0.25));
    const nextEmergency = Math.max(0, emergency + allocations.emergency + choice.emergencyImpact);
    const nextHappiness = Math.max(0, Math.min(100, happiness + choice.happinessImpact));

    const savDelta = Math.round(nextSavings - savingsTotal);
    const emDelta = Math.round(nextEmergency - emergency);

    const entry: MonthLog = {
      month: monthIdx + 1,
      eventTitle: profile.events[monthIdx].title,
      choiceLabel: choice.label,
      lesson: choice.lesson,
      savingsTotal: Math.round(nextSavings),
      savingsDelta: savDelta,
      emergency: Math.round(nextEmergency),
      emergencyDelta: emDelta,
      happiness: nextHappiness,
      happinessDelta: nextHappiness - happiness,
    };

    if (choice.emergencyImpact < -2000 || choice.happinessImpact < -5) {
      playSound('error');
    } else {
      playSound('simEvent');
    }

    setLogs((prev) => [...prev, entry]);
    setSavingsTotal(Math.round(nextSavings));
    setEmergency(Math.round(nextEmergency));
    setHappiness(nextHappiness);
    setLastLesson(choice.lesson);
    setLastDelta({ sav: savDelta, em: emDelta });

    if (monthIdx + 1 >= profile.events.length) {
      const savingsRate = Math.round(
        ((allocations.savings + allocations.emergency + allocations.debtOrInvest) /
          profile.monthlyIncome) *
          100
      );
      addSimulatorRun({
        id: `sim_${Date.now()}`,
        profileId: profile.id,
        profileTitle: profile.title,
        monthsPlayed: profile.events.length,
        finalBalance: Math.round(nextSavings),
        finalEmergency: Math.round(nextEmergency),
        savingsRate,
        goalReached: nextSavings + nextEmergency >= profile.savingsGoal,
        date: new Date().toISOString(),
      });
      setCelebrate(true);
      playSound('achievement');
      setPhase('summary');
    } else {
      setMonthIdx((i) => i + 1);
    }
  };

  const chartData = useMemo(
    () => [
      { month: 'Start', Savings: 0, Emergency: profile.startingEmergency },
      ...logs.map((l) => ({
        month: `M${l.month}`,
        Savings: l.savingsTotal,
        Emergency: l.emergency,
      })),
    ],
    [logs, profile.startingEmergency]
  );

  const currentEvent = profile.events[monthIdx];
  const combinedTotal = savingsTotal + emergency;
  const goalPct = Math.min(100, Math.round((combinedTotal / profile.savingsGoal) * 100));
  const plannedSavingsRate = Math.round(
    ((allocations.savings + allocations.emergency + allocations.debtOrInvest) /
      profile.monthlyIncome) *
      100
  );
  const emergencyTarget = Math.max(1, profile.monthlyIncome * 3);
  const healthScore = Math.min(
    100,
    Math.round(
      Math.min(1, combinedTotal / profile.savingsGoal) * 40 +
        Math.min(1, emergency / emergencyTarget) * 25 +
        Math.min(1, plannedSavingsRate / 25) * 20 +
        (happiness / 100) * 15
    )
  );
  const outcomeTier =
    healthScore >= 85
      ? { label: 'Financial Champion', tone: 'text-emerald-700 dark:text-emerald-300', note: 'You balanced goal growth, emergency safety, and daily well-being smoothly.' }
      : healthScore >= 65
        ? { label: 'Steady Builder', tone: 'text-sky-700 dark:text-sky-300', note: 'Strong habits! Raising your emergency buffer slightly makes surprises effortless.' }
        : healthScore >= 45
          ? { label: 'Close Call', tone: 'text-amber-700 dark:text-amber-300', note: 'You stayed afloat, though unexpected costs tested your cushion.' }
          : { label: 'Reset & Rebuild', tone: 'text-rose-700 dark:text-rose-300', note: 'Try raising Emergency Top-Up and Goal Savings slightly before Month 1.' };

  const handleDownloadReport = () => {
    const lines = [
      'POCKETSAATHI 2.0 — MONEY LIFE SIMULATOR REPORT',
      `Profile: ${profile.title} | Monthly Income: ${formatINR(profile.monthlyIncome)}`,
      `Financial Health Score: ${healthScore}/100 (${outcomeTier.label})`,
      `Final Combined Reserve: ${formatINR(combinedTotal)} / Goal ${formatINR(profile.savingsGoal)} (${goalPct}%)`,
      `Emergency Buffer: ${formatINR(emergency)} | Well-being: ${happiness}/100`,
      `Planned Savings Rate: ${plannedSavingsRate}%`,
      '================================================================',
      '',
      'MONTH-BY-MONTH DECISIONS',
      ...logs.map(
        (l) =>
          `Month ${l.month} - ${l.eventTitle}\n  Choice: ${l.choiceLabel}\n  Savings: ${formatINR(l.savingsTotal)} (${l.savingsDelta >= 0 ? '+' : ''}${formatINR(l.savingsDelta)}) | Emergency: ${formatINR(l.emergency)} | Well-being: ${l.happiness}/100\n  Lesson: ${l.lesson}\n`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pocketsaathi-simulator-${profile.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const finalDiff = Math.abs(
    comparisonData[comparisonData.length - 1].A - comparisonData[comparisonData.length - 1].B
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <CelebrationBurst active={celebrate} onDone={() => setCelebrate(false)} />

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-4 max-w-2xl">
          <RobotMascot
            mood={phase === 'summary' ? 'celebrate' : lastDelta && lastDelta.em < 0 ? 'alert' : 'happy'}
            size={74}
          />
          <div>
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
              Animated Practice · 4 Profiles · 9 Life Scenarios
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              {t.simTitle}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              {t.simSubtitle}
            </p>
          </div>
        </div>
        {tab === 'monthly' && phase !== 'select' && (
          <button
            type="button"
            onClick={() => {
              playSound('click');
              setPhase('select');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.simChangeProfile}
          </button>
        )}
      </header>

      {/* Mode Switcher */}
      <div className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
        <button
          type="button"
          onClick={() => { playSound('click'); setTab('monthly'); }}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
            tab === 'monthly'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Gamepad2 className="w-4 h-4" />
          6-Month Budget Challenge
        </button>
        <button
          type="button"
          onClick={() => { playSound('click'); setTab('scenarios'); }}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all ${
            tab === 'scenarios'
              ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          <Layers className="w-4 h-4" />
          9 Life Scenarios (10-Yr Impact)
        </button>
      </div>

      {/* ================================================================= */}
      {/* TAB A: 9 INTERACTIVE LIFE SCENARIOS + 10-YEAR COMPARISON          */}
      {/* ================================================================= */}
      {tab === 'scenarios' && (
        <div className="space-y-6 ps-pop-in">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2">
            {LIFE_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  playSound('click');
                  setActiveScenarioId(sc.id);
                  setPickedChoiceIdx(null);
                }}
                className={`p-2.5 rounded-xl border text-center transition-all hover:-translate-y-0.5 ${
                  sc.id === activeScenario.id
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/45 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-400'
                }`}
              >
                <span className="text-xl block mb-1" aria-hidden="true">{sc.emoji}</span>
                <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 leading-tight block">
                  {sc.title}
                </span>
              </button>
            ))}
          </div>

          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {activeScenario.emoji} Starting Savings: {formatINR(activeScenario.startingSavings)}
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {activeScenario.title} — {activeScenario.subtitle}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{activeScenario.context}</p>
              </div>
              <RobotMascot
                mood={pickedChoiceIdx === 0 ? 'celebrate' : pickedChoiceIdx === 1 ? 'alert' : 'thinking'}
                size={68}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {activeScenario.choices.map((ch, idx) => {
                const picked = pickedChoiceIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setPickedChoiceIdx(idx);
                      playSound(idx === 0 ? 'success' : 'error');
                    }}
                    className={`p-5 rounded-2xl border text-left transition-all duration-200 hover:-translate-y-0.5 ${
                      picked
                        ? idx === 0
                          ? 'border-emerald-600 bg-emerald-50/75 dark:bg-emerald-950/35 ring-2 ring-emerald-500/30'
                          : 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/30 ring-2 ring-amber-500/30'
                        : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Option {idx === 0 ? 'A' : 'B'} · {ch.tag}
                      </span>
                      <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                        {formatCompactINR(comparisonData[comparisonData.length - 1][idx === 0 ? 'A' : 'B'])} in 10 yrs
                      </span>
                    </div>
                    <p className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      {ch.label}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {ch.summary}
                    </p>
                    {picked && (
                      <p className="text-xs font-medium text-slate-800 dark:text-slate-200 mt-3 pt-2.5 border-t border-slate-200/80 dark:border-slate-700 ps-pop-in">
                        Key Lesson: {ch.lesson}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  10-Year Wealth Comparison
                </p>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  Long-term difference: {formatCompactINR(finalDiff)}
                </p>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                    <XAxis dataKey="year" fontSize={11} />
                    <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                    <Tooltip formatter={(val) => formatINR(Number(val))} />
                    <Legend />
                    <Area type="monotone" dataKey="A" stroke="#047857" fill="#10b981" fillOpacity={0.35} name="Option A (Long-term focus)" />
                    <Area type="monotone" dataKey="B" stroke="#d97706" fill="#f59e0b" fillOpacity={0.25} name="Option B (Alternative)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB B: EXISTING 6-MONTH SIMULATOR (UPGRADED WITH MOTION & SOUND)  */}
      {/* ================================================================= */}
      {tab === 'monthly' && (
        <>
          {phase === 'select' && (
            <div className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-5">
                {SIMULATOR_PROFILES.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div>
                      <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                        {p.title}
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">{p.subtitle}</p>
                      <div className="grid grid-cols-3 gap-3 mt-5 text-xs">
                        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-2.5">
                          <span className="text-slate-500 dark:text-slate-400 block">Income</span>
                          <span className="font-mono font-semibold tabular-nums">
                            {formatCompactINR(p.monthlyIncome)}/mo
                          </span>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-2.5">
                          <span className="text-slate-500 dark:text-slate-400 block">Emergency</span>
                          <span className="font-mono font-semibold tabular-nums">
                            {formatCompactINR(p.startingEmergency)}
                          </span>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-2.5">
                          <span className="text-slate-500 dark:text-slate-400 block">6-Mo Goal</span>
                          <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                            {formatCompactINR(p.savingsGoal)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => pickProfile(p)}
                      className="mt-6 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 rounded-xl transition-colors"
                    >
                      Plan {p.title} Budget
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {state.simulatorRuns.length > 0 && (
                <section>
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100 mb-3">
                    Your past simulator runs
                  </h2>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                        <tr>
                          <th className="py-3 px-4 font-medium">Profile</th>
                          <th className="py-3 px-4 font-medium text-right">Final Reserve</th>
                          <th className="py-3 px-4 font-medium text-right">Goal</th>
                          <th className="py-3 px-4 font-medium text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {state.simulatorRuns.slice(0, 6).map((r) => (
                          <tr key={r.id}>
                            <td className="py-3 px-4 font-medium">{r.profileTitle}</td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums">
                              {formatINR(r.finalBalance + r.finalEmergency)}
                            </td>
                            <td className="py-3 px-4 text-right text-xs font-semibold">
                              <span className={r.goalReached ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}>
                                {r.goalReached ? 'Reached' : 'In Progress'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right text-xs text-slate-500 tabular-nums">
                              {new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>
          )}

          {phase === 'allocate' && (
            <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 ps-pop-in">
              <div>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Step 1 · Monthly Budget Split
                </p>
                <h2 className="font-display text-2xl font-bold mt-1">
                  {profile.title} — {formatINR(profile.monthlyIncome)}/month
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Adjust your monthly buckets before Month 1 begins.
                </p>
              </div>
              <div className="space-y-4">
                {(
                  [
                    ['essentials', 'Essentials (rent, groceries, commute)'],
                    ['lifestyle', 'Lifestyle & Wants'],
                    ['savings', 'Goal Savings'],
                    ['emergency', 'Emergency Fund Top-Up'],
                    ['debtOrInvest', 'SIP / Debt Prepayment'],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <label className="font-medium text-slate-700 dark:text-slate-300">{label}</label>
                      <span className="font-mono font-semibold tabular-nums">{formatINR(allocations[key])}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={profile.monthlyIncome}
                      step={500}
                      value={allocations[key]}
                      onChange={(e) => setAllocations((prev) => ({ ...prev, [key]: Number(e.target.value) }))}
                      className="ps-slider w-full"
                    />
                  </div>
                ))}
              </div>
              <div className={`rounded-xl border p-4 flex items-center justify-between text-sm ${
                totalAllocated <= profile.monthlyIncome
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
              }`}>
                <span>Total allocated</span>
                <span className="font-mono font-bold tabular-nums">
                  {formatINR(totalAllocated)} / {formatINR(profile.monthlyIncome)}
                </span>
              </div>
              <button
                type="button"
                disabled={totalAllocated > profile.monthlyIncome}
                onClick={startMonths}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white rounded-xl transition-colors"
              >
                {t.simStart} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {phase === 'playing' && currentEvent && (
            <div className="space-y-6 ps-pop-in">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Progress</p>
                  <p className="font-mono text-xl font-bold tabular-nums mt-0.5">
                    Month {monthIdx + 1} / {profile.events.length}
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5 text-sky-600" /> Emergency Buffer
                  </p>
                  <p className="font-mono text-xl font-bold tabular-nums mt-0.5 ps-pop-in" key={emergency}>
                    {formatINR(emergency)}
                  </p>
                  {lastDelta && (
                    <span className={`text-[11px] font-mono ${lastDelta.em >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {lastDelta.em >= 0 ? '+' : ''}{formatINR(lastDelta.em)}
                    </span>
                  )}
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Target className="w-3.5 h-3.5 text-emerald-600" /> Goal ({goalPct}%)
                  </p>
                  <p className="font-mono text-xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-0.5 ps-pop-in" key={combinedTotal}>
                    {formatCompactINR(combinedTotal)} / {formatCompactINR(profile.savingsGoal)}
                  </p>
                </div>
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                  <p className="text-xs text-slate-500">Well-being</p>
                  <p className="font-mono text-xl font-bold tabular-nums mt-0.5">{happiness}/100</p>
                </div>
              </div>

              {lastLesson && (
                <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl px-4 py-3 text-sm text-emerald-900 dark:text-emerald-200 ps-pop-in">
                  <strong>Previous lesson:</strong> {lastLesson}
                </div>
              )}

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Month {monthIdx + 1} Event</p>
                  <h2 className="font-display text-2xl font-bold mt-1">{currentEvent.title}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">{currentEvent.description}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {currentEvent.choices.map((ch, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChoice(ch)}
                      className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-500 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/25 text-left transition-all hover:-translate-y-0.5"
                    >
                      <p className="font-display font-bold text-base">{ch.label}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{ch.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {phase === 'summary' && (
            <div className="space-y-6 ps-pop-in">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                      <Award className="w-4 h-4" />
                      {t.simHealthScore}: {healthScore}/100
                    </p>
                    <h2 className={`font-display text-3xl font-extrabold mt-1 ${outcomeTier.tone}`}>
                      {outcomeTier.label}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{outcomeTier.note}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadReport}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-slate-300 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Download className="w-4 h-4" /> {t.simDownloadReport}
                    </button>
                    <button
                      type="button"
                      onClick={startMonths}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-emerald-700 text-white rounded-xl"
                    >
                      <RotateCcw className="w-4 h-4" /> Play Again
                    </button>
                  </div>
                </div>

                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                      <XAxis dataKey="month" fontSize={11} />
                      <YAxis tickFormatter={(v) => formatCompactINR(Number(v))} fontSize={11} />
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend />
                      <Area type="monotone" dataKey="Savings" stackId="1" stroke="#047857" fill="#10b981" fillOpacity={0.45} />
                      <Area type="monotone" dataKey="Emergency" stackId="1" stroke="#0284c7" fill="#38bdf8" fillOpacity={0.45} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold">{t.simMonthlyReport}</h3>
                  {logs.map((l) => (
                    <div key={l.month} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/70 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                          Month {l.month}: {l.eventTitle} — <span className="text-emerald-700 dark:text-emerald-400">{l.choiceLabel}</span>
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 mt-0.5">{l.lesson}</p>
                      </div>
                      <div className="flex items-center gap-2 font-mono tabular-nums shrink-0 text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{formatCompactINR(l.savingsTotal + l.emergency)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
