import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  Clock,
  Flame,
  Printer,
  ShieldCheck,
  Sparkles,
  Swords,
  Building2,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { MODULES } from '../data/modules';
import { FEATURES } from '../data/features';
import { computeXpSummary } from '../utils/gamification';
import { computeBadges } from '../utils/badges';
import { playSound } from '../utils/sound';

export function MonthlyReportPage() {
  const { state, displayName } = useApp();
  const xp = useMemo(() => computeXpSummary(state), [state]);
  const badges = useMemo(() => computeBadges(state), [state]);
  const unlockedBadges = badges.filter((b) => b.unlocked).length;

  const estimatedMinutes = useMemo(() => {
    const completedSet = new Set(state.completedFeatures);
    const lessonMins = FEATURES.filter((f) => completedSet.has(f.id)).reduce(
      (sum, f) => sum + (f.readMinutes || 4),
      0
    );
    const quizMins = state.quizAttempts.length * 4;
    const arenaMins = state.arenaResults.length * 3;
    const simMins = state.simulatorRuns.length * 6;
    const labMins = state.cityVisited.length * 2 + state.scamCompleted.length * 3;
    return lessonMins + quizMins + arenaMins + simMins + labMins;
  }, [state]);

  const moduleProgressData = useMemo(() => {
    const completedSet = new Set(state.completedFeatures);
    return MODULES.map((m) => {
      const modFeatures = FEATURES.filter((f) => f.moduleId === m.id);
      const done = modFeatures.filter((f) => completedSet.has(f.id)).length;
      const pct = modFeatures.length > 0 ? Math.round((done / modFeatures.length) * 100) : 0;
      return {
        name: `M${m.number}`,
        title: m.shortTitle,
        pct,
        done,
        total: modFeatures.length,
      };
    });
  }, [state.completedFeatures]);

  const quizTrendData = useMemo(() => {
    return [...state.quizAttempts]
      .slice(0, 10)
      .reverse()
      .map((q, idx) => ({
        label: `#${idx + 1}`,
        title: q.quizTitle,
        score: q.score,
      }));
  }, [state.quizAttempts]);

  const avgQuizScore = useMemo(() => {
    if (state.quizAttempts.length === 0) return null;
    return Math.round(
      state.quizAttempts.reduce((sum, q) => sum + q.score, 0) / state.quizAttempts.length
    );
  }, [state.quizAttempts]);

  const last30Days = useMemo(() => {
    const activeSet = new Set(state.activeDates);
    const days: Array<{ iso: string; active: boolean; label: string }> = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
      ).padStart(2, '0')}`;
      days.push({
        iso,
        active: activeSet.has(iso),
        label: `${d.getDate()}/${d.getMonth() + 1}`,
      });
    }
    return days;
  }, [state.activeDates]);

  const activeDaysCount = last30Days.filter((d) => d.active).length;

  const reportMonthLabel = new Date().toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const handlePrint = () => {
    playSound('click');
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <section className="ps-hero-mesh text-white rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-emerald-300 inline-flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5" />
            Monthly Learning Report · {reportMonthLabel}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
            {displayName}&apos;s Progress Summary
          </h1>
          <p className="text-sm text-slate-200 max-w-xl">
            Honest snapshot of your completed lessons, assessment accuracy, interactive lab runs, and daily learning rhythm.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Print / Save PDF
          </button>
          <Link
            to="/certificates"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
          >
            <Award className="w-4 h-4" /> Certificates
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <Sparkles className="w-4 h-4" /> Total XP &amp; Level
          </span>
          <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {xp.totalXp.toLocaleString('en-IN')} XP
          </p>
          <p className="text-xs text-slate-500">
            Level {xp.levelNumber} · {xp.levelTitle}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
            <Flame className="w-4 h-4" /> Active Streak
          </span>
          <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {state.streakCount} {state.streakCount === 1 ? 'day' : 'days'}
          </p>
          <p className="text-xs text-slate-500">{activeDaysCount} active days in last 30</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400">
            <BookOpen className="w-4 h-4" /> Lessons Completed
          </span>
          <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {state.completedFeatures.length} / {FEATURES.length}
          </p>
          <p className="text-xs text-slate-500">{xp.completedModuleIds.length} full modules completed</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400">
            <Clock className="w-4 h-4" /> Estimated Time
          </span>
          <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {estimatedMinutes} min
          </p>
          <p className="text-xs text-slate-500">{unlockedBadges} / {badges.length} badges earned</p>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 flex items-center justify-center shrink-0">
            <Swords className="w-5 h-5" />
          </div>
          <div>
            <p className="font-display text-xl font-extrabold">{state.arenaResults.length}</p>
            <p className="text-xs text-slate-500">Challenge Arena battles played</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <p className="font-display text-xl font-extrabold">{state.cityVisited.length} / 6</p>
            <p className="text-xs text-slate-500">Financial City districts explored</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="font-display text-xl font-extrabold">{state.scamCompleted.length} / 6</p>
            <p className="text-xs text-slate-500">Scam Detective cases solved</p>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Module Completion (%)
            </h2>
            <p className="text-xs text-slate-500">Progress across all 10 PocketSaathi modules</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moduleProgressData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value) => [`${value}%`, 'Completed']}
                  labelFormatter={(_, payload) =>
                    payload?.[0]?.payload?.title || ''
                  }
                />
                <Bar dataKey="pct" fill="#059669" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Quiz Score Trend
              </h2>
              <p className="text-xs text-slate-500">
                {avgQuizScore !== null
                  ? `Average across ${state.quizAttempts.length} attempts: ${avgQuizScore}%`
                  : 'Complete quizzes to plot your accuracy curve'}
              </p>
            </div>
            <Link
              to="/quizzes"
              className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline print:hidden"
            >
              Take Quiz →
            </Link>
          </div>

          {quizTrendData.length > 0 ? (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={quizTrendData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => [`${value}%`, 'Score']}
                    labelFormatter={(_, payload) => payload?.[0]?.payload?.title || ''}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#0284c7"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-center p-6 space-y-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                No quiz attempts recorded yet
              </p>
              <p className="text-xs text-slate-500 max-w-xs">
                Scores are never invented. Finish any themed quiz to start tracking your real score trend here.
              </p>
            </div>
          )}
        </section>
      </div>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold inline-flex items-center gap-2 text-slate-900 dark:text-slate-100">
              <Calendar className="w-5 h-5 text-emerald-600" /> Last 30 Days Activity
            </h2>
            <p className="text-xs text-slate-500">
              You studied on {activeDaysCount} of the past 30 days.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-600 inline-block" /> Active
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-200 dark:bg-slate-800 inline-block" /> Inactive
            </span>
          </div>
        </div>
        <div className="grid grid-cols-10 sm:grid-cols-15 gap-2">
          {last30Days.map((day) => (
            <div
              key={day.iso}
              title={`${day.label}: ${day.active ? 'Active' : 'No activity'}`}
              className={`h-8 rounded-lg flex items-center justify-center text-[10px] font-semibold transition-colors ${
                day.active
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
              }`}
            >
              {day.label.split('/')[0]}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          Assessment &amp; Achievements Snapshot
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-2xl border ${
                b.unlocked
                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 opacity-75'
              }`}
            >
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{b.title}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{b.description}</p>
              <p className="text-[11px] font-semibold mt-2 text-emerald-700 dark:text-emerald-400">
                {b.unlocked ? 'Unlocked' : b.progressText}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
