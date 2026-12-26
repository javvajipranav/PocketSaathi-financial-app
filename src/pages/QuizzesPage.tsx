import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Trophy,
  XCircle,
} from 'lucide-react';
import { QUIZ_PACKS, getQuizById } from '../data/quizzes';
import { MODULES } from '../data/modules';
import { ASSESSMENT_QUESTIONS } from '../data/assessment';
import { QuizEngine } from '../components/QuizEngine';
import { useApp } from '../context/AppContext';
import { fetchLeaderboard, publishLeaderboardEntry } from '../lib/firestoreSync';
import type { LeaderboardEntry, QuizAttempt, QuizPack, SkillLevel } from '../types';
import { getBandColorClasses, getScoreBand } from '../utils/scoring';
import { getModuleTheme } from '../utils/moduleThemes';

const LEVEL_FILTERS: Array<'All' | SkillLevel> = ['All', 'Beginner', 'Intermediate', 'Advanced'];

function formatDur(s?: number) {
  if (!s) return '—';
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return m > 0 ? `${m}m ${rem}s` : `${rem}s`;
}

function shuffleItems<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function QuizzesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, displayName, user, t, addQuizAttempt, signInWithGoogle } = useApp();
  const [levelFilter, setLevelFilter] = useState<'All' | SkillLevel>('All');
  const [randomize, setRandomize] = useState(true);
  const [customModuleId, setCustomModuleId] = useState(MODULES[0].id);
  const [activeQuiz, setActiveQuiz] = useState<QuizPack | null>(null);
  const [lastAttempt, setLastAttempt] = useState<QuizAttempt | null>(null);
  const [lastAnswers, setLastAnswers] = useState<Record<string, number | null> | null>(null);
  const [lastQuizPack, setLastQuizPack] = useState<QuizPack | null>(null);

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [lbLoading, setLbLoading] = useState(false);
  const [lbPublishing, setLbPublishing] = useState(false);
  const [lbNotice, setLbNotice] = useState<string | null>(null);

  const loadLeaderboard = async () => {
    setLbLoading(true);
    try {
      const rows = await fetchLeaderboard();
      setLeaderboard(rows);
    } finally {
      setLbLoading(false);
    }
  };

  useEffect(() => {
    void loadLeaderboard();
  }, []);

  useEffect(() => {
    const startId = searchParams.get('start');
    if (startId) {
      const found = getQuizById(startId);
      if (found) {
        setActiveQuiz({
          ...found,
          questions: randomize ? shuffleItems(found.questions) : found.questions,
        });
        setLastAttempt(null);
        setLastAnswers(null);
      }
    }
  }, [searchParams, randomize]);

  const filteredQuizzes = useMemo(() => {
    if (levelFilter === 'All') return QUIZ_PACKS;
    return QUIZ_PACKS.filter((q) => q.level === levelFilter);
  }, [levelFilter]);

  const handleStart = (quiz: QuizPack) => {
    setLastAttempt(null);
    setLastAnswers(null);
    setActiveQuiz({
      ...quiz,
      questions: randomize ? shuffleItems(quiz.questions) : quiz.questions,
    });
    setSearchParams({ start: quiz.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartCustomPractice = () => {
    const mod = MODULES.find((m) => m.id === customModuleId) ?? MODULES[0];
    let pool = ASSESSMENT_QUESTIONS.filter((q) => q.moduleId === mod.id);
    if (levelFilter !== 'All') {
      const byLevel = pool.filter((q) => q.level === levelFilter);
      if (byLevel.length >= 2) pool = byLevel;
    }
    const ordered = randomize ? shuffleItems(pool) : pool;
    if (ordered.length === 0) return;

    const customPack: QuizPack = {
      id: `custom-${mod.id}`,
      title: `${mod.shortTitle} Topic Practice`,
      description: `Focused practice generated from Module ${mod.number} (${mod.title}).`,
      moduleId: mod.id,
      level: levelFilter === 'All' ? 'Intermediate' : levelFilter,
      durationMinutes: Math.max(3, Math.ceil(ordered.length * 1.2)),
      questions: ordered,
    };
    setLastAttempt(null);
    setLastAnswers(null);
    setActiveQuiz(customPack);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExit = () => {
    setActiveQuiz(null);
    setSearchParams({});
  };

  const handleComplete = (answers: Record<string, number | null>, timeTakenSeconds: number) => {
    if (!activeQuiz) return;
    let correct = 0;
    const wrongIds: string[] = [];
    for (const q of activeQuiz.questions) {
      if (answers[q.id] === q.correctIndex) correct += 1;
      else wrongIds.push(q.id);
    }
    const score = Math.round((correct / activeQuiz.questions.length) * 100);
    const attempt: QuizAttempt = {
      id: `quiz_${Date.now()}`,
      quizId: activeQuiz.id,
      quizTitle: activeQuiz.title,
      level: activeQuiz.level,
      score,
      correct,
      total: activeQuiz.questions.length,
      timeTakenSeconds,
      wrongQuestionIds: wrongIds,
      date: new Date().toISOString(),
    };
    addQuizAttempt(attempt);
    setLastAttempt(attempt);
    setLastAnswers(answers);
    setLastQuizPack(activeQuiz);
    setActiveQuiz(null);
    setSearchParams({});
  };

  const handlePublishScore = async () => {
    if (!user) {
      await signInWithGoogle();
      return;
    }
    setLbPublishing(true);
    setLbNotice(null);
    try {
      const completedCount = state.completedFeatures.length;
      const pctComplete = Math.round((completedCount / 95) * 100);
      const overallScore = state.assessmentResult
        ? Math.round(state.assessmentResult.overallScore * 0.7 + pctComplete * 0.3)
        : state.quizAttempts.length > 0
          ? Math.round(
              state.quizAttempts.reduce((acc, q) => acc + q.score, 0) / state.quizAttempts.length
            )
          : pctComplete;

      await publishLeaderboardEntry(user.uid, {
        displayName,
        overallScore,
        completedCount,
        streakCount: state.streakCount,
      });
      await loadLeaderboard();
      setLbNotice('Your progress score has been shared to the leaderboard (display name only, no email).');
    } catch {
      setLbNotice('Could not publish score right now. Please ensure your Google account email is verified.');
    } finally {
      setLbPublishing(false);
    }
  };

  if (activeQuiz) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <QuizEngine
          title={activeQuiz.title}
          questions={activeQuiz.questions}
          onComplete={handleComplete}
          onExit={handleExit}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10">
      <header className="ps-hero-mesh text-white rounded-2xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-emerald-300 mb-2">
            Themed Scenario Practice · {QUIZ_PACKS.length} Quiz Packs + Custom Topic Generator
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Practice Quizzes
          </h1>
          <p className="text-sm sm:text-base text-slate-200 mt-2.5 leading-relaxed">
            Sharpen your instincts across Beginner, Intermediate, and Advanced packs with randomization, live timing, explanations, and wrong-answer reviews.
          </p>
        </div>

        <label className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={randomize}
            onChange={(e) => setRandomize(e.target.checked)}
            className="accent-emerald-400 w-4 h-4"
          />
          <Shuffle className="w-4 h-4 text-emerald-300" />
          <span>{t.randomizeQuestions}</span>
        </label>
      </header>

      {lastAttempt && (
        <div className="bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-800 rounded-2xl p-6 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Completed: {lastAttempt.quizTitle}
                </p>
                <p className={`text-sm font-semibold mt-0.5 ${getBandColorClasses(getScoreBand(lastAttempt.score))}`}>
                  {lastAttempt.score}% accuracy · {lastAttempt.correct}/{lastAttempt.total} correct · {formatDur(lastAttempt.timeTakenSeconds)} · {getScoreBand(lastAttempt.score)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const pack = getQuizById(lastAttempt.quizId);
                  if (pack) handleStart(pack);
                  else if (lastQuizPack) handleStart(lastQuizPack);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 dark:text-emerald-300 hover:underline"
              >
                <RotateCcw className="w-4 h-4" />
                {t.retake}
              </button>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950 rounded-xl"
              >
                Dashboard
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {lastQuizPack && lastAnswers && lastAttempt.wrongQuestionIds && lastAttempt.wrongQuestionIds.length > 0 && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Review incorrect / skipped answers ({lastAttempt.wrongQuestionIds.length})
              </p>
              {lastQuizPack.questions
                .filter((q) => lastAttempt.wrongQuestionIds?.includes(q.id))
                .map((q) => (
                  <div key={q.id} className="text-xs sm:text-sm bg-rose-50/60 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-900/50 rounded-xl p-3.5 space-y-1">
                    <p className="font-semibold text-slate-900 dark:text-slate-100 flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <span>{q.question}</span>
                    </p>
                    <p className="text-xs text-emerald-800 dark:text-emerald-300 font-medium pl-6">
                      Correct answer: {q.options[q.correctIndex]}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 pl-6">{q.explanation}</p>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {/* Custom Topic Practice Builder */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 flex items-center justify-center shrink-0">
            <SlidersHorizontal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              {t.customPractice}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Pick any of the 10 modules to launch a focused practice test drawn from the 50-question bank.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <select
            value={customModuleId}
            onChange={(e) => setCustomModuleId(e.target.value)}
            aria-label="Choose module for topic practice"
            className="px-3 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100"
          >
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.number}. {m.shortTitle}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleStartCustomPractice}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold rounded-xl bg-sky-700 hover:bg-sky-800 text-white transition-colors whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5" />
            Launch Practice
          </button>
        </div>
      </section>

      {/* Segmented Level Filter */}
      <div className="inline-flex flex-wrap border border-slate-200 dark:border-slate-800 rounded-xl p-1 bg-slate-100 dark:bg-slate-900">
        {LEVEL_FILTERS.map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setLevelFilter(lvl)}
            className={`px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
              levelFilter === lvl
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* Quiz Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredQuizzes.map((quiz) => {
          const theme = getModuleTheme(quiz.moduleId ?? 'banking-basics');
          const bestAttempt = state.quizAttempts
            .filter((a) => a.quizId === quiz.id)
            .sort((a, b) => b.score - a.score)[0];

          return (
            <div
              key={quiz.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div className={`h-2 bg-gradient-to-r ${theme.gradientClass}`} />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <span>{quiz.level}</span>
                    <span>·</span>
                    <span>{quiz.questions.length} questions</span>
                    <span>·</span>
                    <Clock className="w-3.5 h-3.5 inline" />
                    <span>{quiz.durationMinutes} min</span>
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mt-2 leading-snug">
                    {quiz.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {quiz.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  {bestAttempt ? (
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      Best: {bestAttempt.score}%
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400 dark:text-slate-500">Not tried yet</span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleStart(quiz)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3.5 h-3.5" />
                    {t.startQuiz}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Opt-In Community Leaderboard (Firestore backed, zero fake entries) */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                {t.leaderboardTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Opt-in rankings showing display name and learning scores only — never emails or private data.
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={lbPublishing}
            onClick={() => void handlePublishScore()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-amber-600 hover:bg-amber-700 text-white disabled:opacity-60 transition-colors"
          >
            {lbPublishing
              ? 'Sharing...'
              : user
                ? 'Share My Score'
                : 'Sign In to Join'}
          </button>
        </div>

        {lbNotice && (
          <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">{lbNotice}</p>
        )}

        {lbLoading ? (
          <p className="text-sm text-slate-500 py-4">Loading leaderboard...</p>
        ) : leaderboard.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-4">
            No learners have opted in yet. Sign in with Google and click &ldquo;Share My Score&rdquo; to take the #1 spot!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-2 pr-4 font-semibold">Rank</th>
                  <th className="py-2 pr-4 font-semibold">Learner</th>
                  <th className="py-2 pr-4 font-semibold text-right">Score</th>
                  <th className="py-2 pr-4 font-semibold text-right">Lessons</th>
                  <th className="py-2 text-right font-semibold">Streak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {leaderboard.map((row, idx) => (
                  <tr key={row.userId}>
                    <td className="py-2.5 pr-4 font-mono font-bold text-slate-600 dark:text-slate-400">
                      #{idx + 1}
                    </td>
                    <td className="py-2.5 pr-4 font-semibold text-slate-900 dark:text-slate-100">
                      {row.displayName}
                    </td>
                    <td className="py-2.5 pr-4 text-right font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {row.overallScore}%
                    </td>
                    <td className="py-2.5 pr-4 text-right font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                      {row.completedCount}/95
                    </td>
                    <td className="py-2.5 text-right font-mono text-amber-600 dark:text-amber-400 tabular-nums">
                      {row.streakCount}d
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* History */}
      {state.quizAttempts.length > 0 && (
        <section className="pt-2">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            Recent quiz attempts
          </h2>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80">
                <tr>
                  <th className="py-3 px-4 font-semibold">Quiz</th>
                  <th className="py-3 px-4 font-semibold">Level</th>
                  <th className="py-3 px-4 font-semibold text-right">Time</th>
                  <th className="py-3 px-4 font-semibold text-right">Score</th>
                  <th className="py-3 px-4 font-semibold text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {state.quizAttempts.slice(0, 12).map((a) => (
                  <tr key={a.id}>
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">
                      {a.quizTitle}
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{a.level}</td>
                    <td className="py-3 px-4 text-right font-mono text-xs text-slate-500 tabular-nums">
                      {formatDur(a.timeTakenSeconds)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {a.score}% ({a.correct}/{a.total})
                    </td>
                    <td className="py-3 px-4 text-right text-slate-500 dark:text-slate-400 text-xs tabular-nums whitespace-nowrap">
                      {new Date(a.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
