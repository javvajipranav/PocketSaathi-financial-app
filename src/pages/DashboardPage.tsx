import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  ArrowRight,
  Award,
  Bookmark,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  Cloud,
  Flame,
  LogOut,
  Pencil,
  Trash2,
  UserCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FEATURES, getFeatureById } from '../data/features';
import { MODULES } from '../data/modules';
import { buildRecommendations } from '../utils/recommendations';
import { computeBadges } from '../utils/badges';
import { getBandColorClasses, getScoreBand } from '../utils/scoring';
import { formatINR } from '../utils/calculations';
import { getModuleTheme } from '../utils/moduleThemes';
import { ProgressRing } from '../components/BrandMark';

export function DashboardPage() {
  const {
    state,
    displayName,
    setUserName,
    user,
    syncingCloud,
    setAuthModalOpen,
    signOutUser,
    deleteSavedCalculation,
    resetAllData,
    openChatWithPrompt,
  } = useApp();

  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState('');

  const assessment = state.assessmentResult;
  const recommendations = useMemo(
    () => buildRecommendations(assessment, state.completedFeatures),
    [assessment, state.completedFeatures]
  );
  const badges = useMemo(() => computeBadges(state), [state]);
  const unlockedBadges = badges.filter((b) => b.unlocked).length;

  const progressPct = Math.round((state.completedFeatures.length / FEATURES.length) * 100);
  const knowledgeScore = assessment
    ? Math.round(assessment.overallScore * 0.7 + progressPct * 0.3)
    : progressPct;

  const completedSet = useMemo(() => new Set(state.completedFeatures), [state.completedFeatures]);

  const moduleProgressRows = useMemo(
    () =>
      MODULES.map((m) => {
        const list = FEATURES.filter((f) => f.moduleId === m.id);
        const done = list.filter((f) => completedSet.has(f.id)).length;
        return {
          module: m,
          done,
          total: list.length,
          pct: Math.round((done / list.length) * 100),
          theme: getModuleTheme(m.id),
        };
      }),
    [completedSet]
  );

  const radarData = useMemo(() => {
    if (!assessment) return [];
    return assessment.moduleScores.map((m) => ({
      topic: m.moduleTitle.split(' ')[0],
      fullTitle: m.moduleTitle,
      score: m.percentage,
    }));
  }, [assessment]);

  const quizChartData = useMemo(() => {
    return [...state.quizAttempts]
      .reverse()
      .slice(-10)
      .map((a, i) => ({
        label: `Q${i + 1}`,
        title: a.quizTitle,
        score: a.score,
      }));
  }, [state.quizAttempts]);

  // Real last-7-days activity chart from activeDates
  const activityData = useMemo(() => {
    const activeSet = new Set(state.activeDates);
    const out: { day: string; active: number }[] = [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      out.push({
        day: d.toLocaleDateString('en-IN', { weekday: 'short' }),
        active: activeSet.has(iso) ? 1 : 0,
      });
    }
    return out;
  }, [state.activeDates]);

  const handleResetConfirm = async () => {
    setResetting(true);
    try {
      await resetAllData();
      setConfirmResetOpen(false);
    } finally {
      setResetting(false);
    }
  };

  const completedLessons = state.completedFeatures
    .map((id) => getFeatureById(id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  const bookmarkedLessons = state.bookmarkedFeatures
    .map((id) => getFeatureById(id))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Executive Gradient Hero Header */}
      <header className="ps-hero-mesh text-white rounded-2xl p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg">
        <div className="flex items-center gap-5">
          <ProgressRing
            percentage={knowledgeScore}
            size={100}
            strokeWidth={9}
            color="#34d399"
            trackColor="rgba(255,255,255,0.14)"
            label={`${knowledgeScore}%`}
            sublabel={assessment ? 'score' : 'progress'}
            labelClassName="text-white"
            sublabelClassName="text-slate-300"
          />
          <div>
            <p className="text-xs font-semibold text-emerald-300 inline-flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              {state.streakCount} day streak · Personal Analytics
            </p>
            {editingName ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const trimmed = draftName.trim();
                  if (trimmed) setUserName(trimmed);
                  setEditingName(false);
                }}
                className="flex flex-wrap items-center gap-2 mt-1.5"
              >
                <input
                  type="text"
                  maxLength={40}
                  autoFocus
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="px-3 py-1.5 text-lg font-display font-bold rounded-lg bg-white/15 border border-white/30 text-white placeholder:text-slate-300 focus:outline-none focus:border-emerald-300"
                  placeholder="Your name"
                />
                <button
                  type="submit"
                  className="p-2 rounded-lg bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                  aria-label="Save display name"
                >
                  <Check className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setEditingName(false)}
                  className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20"
                  aria-label="Cancel name edit"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2.5 mt-1">
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
                  {displayName}&apos;s Financial Dashboard
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    setDraftName(state.userName || displayName);
                    setEditingName(true);
                  }}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/15 transition-colors shrink-0"
                  title="Edit your display name"
                  aria-label="Edit your display name"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              </div>
            )}
            <p className="text-sm text-slate-300 mt-1.5 inline-flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{state.completedFeatures.length} of 95 lessons completed</span>
              <span>·</span>
              <span>{unlockedBadges} of {badges.length} badges unlocked</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-emerald-300" />
                {(() => {
                  const readMins = completedLessons.reduce((acc, f) => acc + f.readMinutes, 0);
                  const quizSecs =
                    state.quizAttempts.reduce((acc, q) => acc + (q.timeTakenSeconds ?? 0), 0) +
                    state.assessmentHistory.reduce((acc, a) => acc + (a.timeTakenSeconds ?? 0), 0);
                  const totalMins = Math.round(readMins + quizSecs / 60);
                  return totalMins > 0 ? `~${totalMins} min invested` : '0 min invested yet';
                })()}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/10 border border-white/20">
              <UserCheck className="w-4 h-4 text-emerald-300 shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-white">
                  {user.displayName || 'Signed in'}
                </p>
                <p className="text-slate-300">
                  {syncingCloud ? 'Syncing cloud...' : 'Firebase cloud sync active'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="ml-2 text-xs text-slate-200 hover:text-rose-300 inline-flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 transition-colors"
            >
              <Cloud className="w-4 h-4" />
              Sign in to Sync Progress
            </button>
          )}
        </div>
      </header>

      {/* KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Lessons completed</p>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tabular-nums mt-1">
            {state.completedFeatures.length}
            <span className="text-sm font-normal text-slate-400"> / 95</span>
          </p>
          <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-600 to-teal-500"
              style={{ width: `${Math.max(progressPct > 0 ? 4 : 0, progressPct)}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Assessment score</p>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tabular-nums mt-1">
            {assessment ? `${assessment.overallScore}%` : '—'}
          </p>
          <p className={`text-xs mt-2 font-semibold ${assessment ? getBandColorClasses(getScoreBand(assessment.overallScore)) : 'text-slate-400'}`}>
            {assessment ? getScoreBand(assessment.overallScore) : 'Take assessment to measure'}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Quizzes &amp; simulator</p>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tabular-nums mt-1">
            {state.quizAttempts.length + state.simulatorRuns.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {state.quizAttempts.length} quizzes · {state.simulatorRuns.length} runs
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
          <p className="text-xs text-slate-500 dark:text-slate-400">Badges &amp; saved tools</p>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tabular-nums mt-1">
            {unlockedBadges}
            <span className="text-sm font-normal text-slate-400"> / {badges.length}</span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {state.savedCalculations.length} saved calculations
          </p>
        </div>
      </section>

      {/* Module Completion Bars + Activity Graph */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Module completion breakdown
            </h2>
            <Link to="/learn" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
              Roadmap →
            </Link>
          </div>
          <div className="space-y-3">
            {moduleProgressRows.map(({ module, done, total, pct, theme }) => (
              <Link key={module.id} to={`/modules/${module.id}`} className="block group">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                    {module.number}. {module.shortTitle}
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {done}/{total} ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${theme.barClass} transition-all duration-500`}
                    style={{ width: `${Math.max(done > 0 ? 5 : 0, pct)}%` }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Weekly Active Days */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">
              Last 7 days activity
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Active learning days recorded locally on this device
            </p>
            <div className="h-36 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 1]} ticks={[0, 1]} hide />
                  <Tooltip formatter={(v: unknown) => [Number(v) === 1 ? 'Active' : 'No activity', 'Status']} />
                  <Bar dataKey="active" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quiz Performance Trend */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex-1">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mb-3">
              Quiz performance trend
            </h2>
            {quizChartData.length === 0 ? (
              <div className="py-6 text-center space-y-2">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Complete any themed quiz to plot your score trajectory.
                </p>
                <Link to="/quizzes" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
                  Browse 11 quizzes →
                </Link>
              </div>
            ) : (
              <div className="h-36 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={quizChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v: unknown) => [`${String(v)}%`, 'Score']} />
                    <Area type="monotone" dataKey="score" stroke="#047857" fill="#047857" fillOpacity={0.25} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Assessment Radar or Honest CTA */}
      {!assessment ? (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-4">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            Unlock your knowledge radar chart
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            No fake placeholder scores are shown here. Take the quick 10-question check or full 50-question assessment to generate your real module radar and personalized study plan.
          </p>
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 rounded-xl transition-colors"
          >
            Start Assessment
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      ) : (
        <section className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mb-3">
              Module confidence radar
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#94a3b8" strokeOpacity={0.3} />
                  <PolarAngleAxis dataKey="topic" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Radar name="Score %" dataKey="score" stroke="#047857" fill="#047857" fillOpacity={0.35} />
                  <Tooltip formatter={(v: unknown) => [`${String(v)}%`, 'Score']} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Recommended focus lessons
              </h2>
              <button
                type="button"
                onClick={() =>
                  openChatWithPrompt(
                    `Review my PocketSaathi progress (${state.completedFeatures.length}/95 lessons, ${assessment.overallScore}% assessment score). Suggest my next 3 high-impact actions.`
                  )
                }
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Ask AI →
              </button>
            </div>
            <div className="space-y-2.5">
              {recommendations.recommendedLessons.slice(0, 5).map((l) => (
                <Link
                  key={l.id}
                  to={`/feature/${l.id}`}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/35 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {l.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Lesson #{l.number} · {l.level}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Saved Calculator Comparisons */}
      {state.savedCalculations.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 inline-flex items-center gap-2">
              <Calculator className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              Saved calculations
            </h2>
            <Link to="/calculators" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
              Open calculators →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.savedCalculations.slice(0, 6).map((c) => (
              <div key={c.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                      {c.calculatorTitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => deleteSavedCalculation(c.id)}
                      className="text-slate-400 hover:text-rose-600"
                      aria-label="Delete saved calculation"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
                    {c.primaryMetricValue}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{c.primaryMetricLabel}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">{c.summary}</p>
                </div>
                <Link
                  to={`/calculators/${c.calculatorId}`}
                  className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  Reopen tool →
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bookmarks & Completed Lists */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <Bookmark className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Bookmarked lessons ({bookmarkedLessons.length})
            </h2>
          </div>
          {bookmarkedLessons.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Bookmark lessons while reading to keep them pinned here.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto">
              {bookmarkedLessons.map((l) => (
                <li key={l.id} className="py-2">
                  <Link
                    to={`/feature/${l.id}`}
                    className="text-sm text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{l.title}</span>
                    <span className="text-xs text-slate-400 font-mono shrink-0">#{l.number}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Recently completed ({completedLessons.length})
            </h2>
          </div>
          {completedLessons.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Mark lessons complete as you read to track progress toward all 95 topics.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto">
              {completedLessons.slice(-10).reverse().map((l) => (
                <li key={l.id} className="py-2">
                  <Link
                    to={`/feature/${l.id}`}
                    className="text-sm text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 flex items-center justify-between gap-2"
                  >
                    <span className="truncate">{l.title}</span>
                    <span className="text-xs text-slate-400 font-mono shrink-0">#{l.number}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Badges */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            Achievement badges ({unlockedBadges}/{badges.length})
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`rounded-2xl border p-4 ${
                b.unlocked
                  ? 'bg-gradient-to-br from-amber-50 to-emerald-50 dark:from-amber-950/30 dark:to-emerald-950/30 border-amber-300/70 dark:border-amber-700/60'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-75'
              }`}
            >
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{b.title}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                {b.description}
              </p>
              <p
                className={`text-[11px] font-mono mt-2.5 ${
                  b.unlocked ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-slate-400'
                }`}
              >
                {b.unlocked ? 'Unlocked' : b.progressText}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Simulator summary if played */}
      {state.simulatorRuns.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 mb-3">
            Recent simulator runs
          </h3>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            {state.simulatorRuns.slice(0, 5).map((r) => (
              <li key={r.id} className="py-2.5 flex justify-between gap-3">
                <span className="truncate text-slate-800 dark:text-slate-200 font-medium">
                  {r.profileTitle} · {r.goalReached ? 'Goal Reached' : 'In Progress'}
                </span>
                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {formatINR(r.finalBalance + r.finalEmergency)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Danger Zone */}
      <section className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Reset learning data
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Clears completed lessons, bookmarks, assessment, quizzes, simulator runs, saved calculations, and AI chat history
            {user ? ' from both this device and your signed-in cloud account.' : ' on this device.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setConfirmResetOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-rose-700 dark:text-rose-400 border border-rose-300 dark:border-rose-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Reset All Data
        </button>
      </section>

      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 id="reset-dialog-title" className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Reset all PocketSaathi progress?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              This clears your completed lessons, bookmarks, assessment results, quiz attempts, simulator runs, saved calculations, and AI Assistant history. Your name, theme, and language are preserved.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={resetting}
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={resetting}
                onClick={() => void handleResetConfirm()}
                className="px-4 py-2 text-sm font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-xl disabled:opacity-60"
              >
                {resetting ? 'Resetting...' : 'Yes, Reset Everything'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
