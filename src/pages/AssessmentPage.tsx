import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  Printer,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ASSESSMENT_QUESTIONS, QUICK_ASSESSMENT_QUESTIONS } from '../data/assessment';
import { QuizEngine } from '../components/QuizEngine';
import { useApp } from '../context/AppContext';
import { calculateAssessmentResult, getBandColorClasses, getScoreBand } from '../utils/scoring';
import { buildRecommendations } from '../utils/recommendations';
import { ProgressRing } from '../components/BrandMark';

type AssessmentView = 'intro' | 'running' | 'results';

function formatDuration(seconds?: number): string {
  if (!seconds || seconds <= 0) return '—';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export function AssessmentPage() {
  const { state, displayName, saveAssessmentResult, openChatWithPrompt } = useApp();
  const [mode, setMode] = useState<'full' | 'quick'>('quick');
  const [view, setView] = useState<AssessmentView>(() =>
    state.assessmentResult ? 'results' : 'intro'
  );
  const [showWrongOnly, setShowWrongOnly] = useState(true);

  const activeQuestions = mode === 'full' ? ASSESSMENT_QUESTIONS : QUICK_ASSESSMENT_QUESTIONS;

  const startAssessment = (selectedMode: 'full' | 'quick') => {
    setMode(selectedMode);
    setView('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleComplete = (answers: Record<string, number | null>, timeTakenSeconds: number) => {
    const result = {
      ...calculateAssessmentResult(activeQuestions, answers, mode),
      timeTakenSeconds,
    };
    saveAssessmentResult(result);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const latest = state.assessmentResult;
  const recommendations = useMemo(
    () => buildRecommendations(latest, state.completedFeatures),
    [latest, state.completedFeatures]
  );

  const chartData = useMemo(() => {
    if (!latest) return [];
    return latest.moduleScores.map((m) => ({
      name: m.moduleTitle.split(' ').slice(0, 2).join(' '),
      fullTitle: m.moduleTitle,
      score: m.percentage,
    }));
  }, [latest]);

  const attemptTrend = useMemo(() => {
    return [...state.assessmentHistory]
      .reverse()
      .map((a, idx) => ({
        attempt: `#${idx + 1}`,
        score: a.overallScore,
        mode: a.mode === 'full' ? 'Full (50)' : 'Quick (10)',
      }));
  }, [state.assessmentHistory]);

  const answerReviewItems = useMemo(() => {
    if (!latest || !latest.answers || Object.keys(latest.answers).length === 0) return [];
    const pool = latest.mode === 'full' ? ASSESSMENT_QUESTIONS : QUICK_ASSESSMENT_QUESTIONS;
    return pool
      .filter((q) => Object.prototype.hasOwnProperty.call(latest.answers, q.id))
      .map((q) => {
        const picked = latest.answers[q.id];
        const correct = picked === q.correctIndex;
        return { question: q, picked, correct };
      })
      .filter((item) => (showWrongOnly ? !item.correct : true));
  }, [latest, showWrongOnly]);

  const handleDownloadReport = () => {
    if (!latest) return;
    const lines = [
      '======================================================',
      'POCKETSAATHI 2.0 — PERSONAL FINANCIAL LITERACY REPORT',
      '======================================================',
      `Learner: ${displayName}`,
      `Date: ${new Date(latest.date).toLocaleString('en-IN')}`,
      `Mode: ${latest.mode === 'full' ? 'Full 50-Question Assessment' : 'Quick 10-Question Check'}`,
      `Overall Score: ${latest.overallScore}% (${getScoreBand(latest.overallScore)})`,
      `Correct: ${latest.totalCorrect} / ${latest.totalQuestions} | Skipped: ${latest.totalSkipped}`,
      `Time Taken: ${formatDuration(latest.timeTakenSeconds)}`,
      '',
      'MODULE-WISE BREAKDOWN:',
      '------------------------------------------------------',
      ...latest.moduleScores.map(
        (m) => `- ${m.moduleTitle}: ${m.percentage}% (${m.correct}/${m.total}) — ${m.band}`
      ),
      '',
      'RECOMMENDED NEXT LESSONS:',
      '------------------------------------------------------',
      ...recommendations.recommendedLessons.map(
        (l) => `- Lesson #${l.number}: ${l.title} (${l.level})`
      ),
      '',
      'Note: Educational assessment only. Official references:',
      'RBI (rbi.org.in) | SEBI (investor.sebi.gov.in) | NCFE (ncfe.org.in)',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PocketSaathi-Report-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const barColor = (score: number) => {
    if (score >= 80) return '#047857';
    if (score >= 60) return '#0284c7';
    if (score >= 40) return '#d97706';
    return '#e11d48';
  };

  if (view === 'running') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <QuizEngine
          title={mode === 'full' ? 'Full 50-Question Assessment' : 'Quick 10-Question Check'}
          questions={activeQuestions}
          onComplete={handleComplete}
          onExit={() => setView(latest ? 'results' : 'intro')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
      {view === 'intro' || !latest ? (
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="ps-hero-mesh text-white rounded-2xl p-7 sm:p-10 space-y-4">
            <p className="text-xs font-semibold text-emerald-300">
              Scenario-Based Diagnostic · All 10 Core Modules
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Measure your real-world money readiness, {displayName}
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Every scenario reflects real Indian life — UPI scams, credit card minimums, SIP dips, insurance clauses, and tax filings. Get instant explanations, accuracy %, timing, wrong-answer review, and a downloadable report.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/60 transition-colors shadow-xs">
              <div>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1.5">
                  Fast baseline · ~4 minutes
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                  Quick 10-Question Assessment
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  1 high-impact question from every module to surface strengths and your first study milestone quickly.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startAssessment('quick')}
                className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 rounded-xl transition-colors"
              >
                Start 10-Question Check
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/60 transition-colors shadow-xs">
              <div>
                <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-400 mb-1.5">
                  Full diagnostic · ~18 minutes
                </p>
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                  Full 50-Question Assessment
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  5 scenario questions per module for accurate percentages, deep radar insights, and a complete downloadable report.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startAssessment('full')}
                className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold border border-emerald-700 dark:border-emerald-500 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl transition-colors"
              >
                Start 50-Question Full Test
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            {[
              { range: '0% – 39%', label: 'Beginner', cls: 'text-rose-700 dark:text-rose-400' },
              { range: '40% – 59%', label: 'Developing', cls: 'text-amber-700 dark:text-amber-400' },
              { range: '60% – 79%', label: 'Good Progress', cls: 'text-sky-700 dark:text-sky-400' },
              { range: '80% – 100%', label: 'Strong Understanding', cls: 'text-emerald-700 dark:text-emerald-400' },
            ].map((b) => (
              <div key={b.label} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">{b.range}</p>
                <p className={`font-bold mt-1 ${b.cls}`}>{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Result Summary Hero */}
          <div className="ps-hero-mesh text-white rounded-2xl p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <ProgressRing
                percentage={latest.overallScore}
                size={104}
                strokeWidth={9}
                color="#34d399"
                trackColor="rgba(255,255,255,0.14)"
                label={`${latest.overallScore}%`}
                sublabel="accuracy"
                labelClassName="text-white"
                sublabelClassName="text-slate-300"
              />
              <div>
                <p className="text-xs font-medium text-emerald-300">
                  {latest.mode === 'full' ? 'Full 50-Question Assessment' : 'Quick 10-Question Check'} ·{' '}
                  {new Date(latest.date).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold mt-1">
                  {getScoreBand(latest.overallScore)}
                </h1>
                <p className="text-sm text-slate-300 mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
                  <span>{latest.totalCorrect} / {latest.totalQuestions} correct</span>
                  {latest.totalSkipped > 0 && <span>· {latest.totalSkipped} skipped</span>}
                  {latest.timeTakenSeconds ? (
                    <span className="inline-flex items-center gap-1">
                      · <Clock className="w-3.5 h-3.5" /> {formatDuration(latest.timeTakenSeconds)}
                    </span>
                  ) : null}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 ps-no-print">
              <button
                type="button"
                onClick={handleDownloadReport}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Report
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
              >
                <Printer className="w-4 h-4" />
                Print
              </button>
              <button
                type="button"
                onClick={() => startAssessment('quick')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Retake (10)
              </button>
              <button
                type="button"
                onClick={() => startAssessment('full')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 transition-colors"
              >
                <ClipboardCheck className="w-4 h-4" />
                Full Test (50)
              </button>
            </div>
          </div>

          {/* Topic Breakdown & Attempt Comparison */}
          <div className={`grid gap-6 ${attemptTrend.length >= 2 ? 'lg:grid-cols-12' : ''}`}>
            <section className={`${attemptTrend.length >= 2 ? 'lg:col-span-8' : ''} bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6`}>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Topic-wise performance breakdown
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    openChatWithPrompt(
                      `My PocketSaathi assessment score is ${latest.overallScore}%. Weakest areas: ${
                        recommendations.weakModules.map((m) => `${m.moduleTitle} (${m.percentage}%)`).join(', ') || 'none below 70%'
                      }. Build me a practical 7-day learning plan.`
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline ps-no-print"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Ask AI for a 7-day plan
                </button>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 28 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.25} />
                    <XAxis
                      dataKey="name"
                      angle={-25}
                      textAnchor="end"
                      height={56}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                    />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} unit="%" />
                    <Tooltip
                      formatter={(value: unknown) => [`${String(value)}%`, 'Score']}
                      labelFormatter={(_, payload) =>
                        String(payload?.[0]?.payload?.fullTitle ?? '')
                      }
                    />
                    <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                      {chartData.map((entry, idx) => (
                        <Cell key={idx} fill={barColor(entry.score)} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            {attemptTrend.length >= 2 && (
              <section className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
                  Progress across attempts
                </h2>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={attemptTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.25} />
                      <XAxis dataKey="attempt" tick={{ fontSize: 11 }} />
                      <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
                      <Tooltip formatter={(v: unknown) => [`${String(v)}%`, 'Score']} />
                      <Line type="monotone" dataKey="score" stroke="#047857" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </section>
            )}
          </div>

          {/* Strengths & Focus */}
          <div className="grid md:grid-cols-2 gap-6">
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Strongest topics (80%+)
                </h2>
              </div>
              {recommendations.strongModules.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Review the recommended lessons below and retake to turn modules green.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {recommendations.strongModules.map((m) => (
                    <li key={m.moduleId} className="flex items-center justify-between gap-2 text-sm py-2.5">
                      <Link
                        to={`/modules/${m.moduleId}`}
                        className="text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 font-medium"
                      >
                        {m.moduleTitle}
                      </Link>
                      <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                        {m.percentage}%
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  Areas needing improvement
                </h2>
              </div>
              {recommendations.weakModules.length === 0 ? (
                <p className="text-sm text-emerald-700 dark:text-emerald-400">
                  Every tested module scored 70% or higher! Try the full 50-question mode or Advanced quizzes.
                </p>
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {recommendations.weakModules.map((m) => (
                    <li key={m.moduleId} className="flex items-center justify-between gap-2 text-sm py-2.5">
                      <Link
                        to={`/modules/${m.moduleId}`}
                        className="text-slate-800 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400 font-medium"
                      >
                        {m.moduleTitle}
                      </Link>
                      <span className={`font-mono text-xs font-bold tabular-nums ${getBandColorClasses(getScoreBand(m.percentage))}`}>
                        {m.percentage}%
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          {/* Incorrect Answer Review */}
          {Object.keys(latest.answers ?? {}).length > 0 && (
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Detailed answer analysis
                </h2>
                <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs">
                  <button
                    type="button"
                    onClick={() => setShowWrongOnly(true)}
                    className={`px-3 py-1 rounded-md font-medium ${showWrongOnly ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs' : 'text-slate-500'}`}
                  >
                    Incorrect / Skipped
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowWrongOnly(false)}
                    className={`px-3 py-1 rounded-md font-medium ${!showWrongOnly ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs' : 'text-slate-500'}`}
                  >
                    All Answers
                  </button>
                </div>
              </div>

              {answerReviewItems.length === 0 ? (
                <p className="text-sm text-emerald-700 dark:text-emerald-400 py-4">
                  Perfect round — zero incorrect or skipped questions to review!
                </p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {answerReviewItems.map(({ question: q, picked, correct }) => (
                    <div key={q.id} className="py-4 space-y-2">
                      <div className="flex items-start gap-2.5">
                        {correct ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-1" />
                        )}
                        <div className="space-y-1 flex-1">
                          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {q.question}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            Your answer:{' '}
                            <span className={correct ? 'text-emerald-700 dark:text-emerald-400 font-medium' : 'text-rose-700 dark:text-rose-400 font-medium'}>
                              {picked === null || picked === undefined ? 'Skipped' : q.options[picked]}
                            </span>
                            {!correct && (
                              <>
                                {' '}· Correct:{' '}
                                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                                  {q.options[q.correctIndex]}
                                </span>
                              </>
                            )}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Recommended Next Lessons */}
          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100 mb-4">
              Personalized next lessons
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendations.recommendedLessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  to={`/feature/${lesson.id}`}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 rounded-2xl p-5 transition-colors"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Lesson {lesson.number} · {lesson.level}
                  </p>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2">
                    {lesson.summary}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
