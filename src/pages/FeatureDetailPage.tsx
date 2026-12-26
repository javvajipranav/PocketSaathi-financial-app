import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  HelpCircle,
  MessageSquare,
  Save,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  StickyNote,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { getAdjacentFeatures, getFeatureById, getFeaturesByModule } from '../data/features';
import { getModuleById } from '../data/modules';
import { CALCULATORS } from '../data/calculators';
import { ASSESSMENT_QUESTIONS } from '../data/assessment';
import { QUIZ_PACKS } from '../data/quizzes';
import { useApp } from '../context/AppContext';
import { getModuleTheme } from '../utils/moduleThemes';
import { formatINR } from '../utils/calculations';
import { LessonDiagram, ModuleIllustration } from '../components/Illustrations';
import { FeatureAnimatedIntro } from '../components/FeatureAnimatedIntro';
import { LessonDeepDive } from '../components/LessonDeepDive';
import { CelebrationBurst } from '../components/CelebrationBurst';
import { playSound } from '../utils/sound';
import { isTtsSupported, speakText, stopSpeaking } from '../utils/voice';
import { useTranslatedList } from '../lib/translator';

function LessonInteractiveLab({ moduleId }: { moduleId: string }) {
  const [monthly, setMonthly] = useState(
    moduleId === 'saving-budgeting' || moduleId === 'banking-basics' ? 25000 : 5000
  );
  const [monthsOrYears, setMonthsOrYears] = useState(
    moduleId === 'investing-foundations' || moduleId === 'mutual-funds-markets' || moduleId === 'business-retirement'
      ? 10
      : 6
  );

  if (moduleId === 'investing-foundations' || moduleId === 'mutual-funds-markets' || moduleId === 'business-retirement') {
    const r = 0.11 / 12;
    const n = monthsOrYears * 12;
    const fv = monthly * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
    const invested = monthly * n;
    return (
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
          <SlidersHorizontal className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          Interactive Example: Power of Steady Monthly Investing (11% illustrative)
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400">Monthly SIP</span>
              <span className="font-mono font-semibold tabular-nums">{formatINR(monthly)}</span>
            </div>
            <input type="range" min={500} max={25000} step={500} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="ps-slider" />
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400">Duration</span>
              <span className="font-mono font-semibold tabular-nums">{monthsOrYears} years</span>
            </div>
            <input type="range" min={2} max={25} step={1} value={monthsOrYears} onChange={(e) => setMonthsOrYears(Number(e.target.value))} className="ps-slider" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center pt-1">
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
            <p className="text-[11px] text-slate-500">Invested</p>
            <p className="font-mono text-sm sm:text-base font-bold tabular-nums">{formatINR(invested)}</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
            <p className="text-[11px] text-slate-500">Est. Growth</p>
            <p className="font-mono text-sm sm:text-base font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">{formatINR(fv - invested)}</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-950/40 rounded-xl p-3">
            <p className="text-[11px] text-emerald-700 dark:text-emerald-300">Projected Value</p>
            <p className="font-mono text-sm sm:text-base font-bold text-emerald-800 dark:text-emerald-200 tabular-nums">{formatINR(fv)}</p>
          </div>
        </div>
      </section>
    );
  }

  if (moduleId === 'saving-budgeting' || moduleId === 'banking-basics' || moduleId === 'digital-payments') {
    const needs = Math.round(monthly * 0.5);
    const wants = Math.round(monthly * 0.3);
    const save = Math.round(monthly * 0.2);
    return (
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
          <SlidersHorizontal className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          Interactive Example: Quick 50 / 30 / 20 Rupee Split
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-400">Monthly Income / Allowance</span>
            <span className="font-mono font-semibold tabular-nums">{formatINR(monthly)}</span>
          </div>
          <input type="range" min={3000} max={100000} step={1000} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="ps-slider" />
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
            <p className="text-[11px] text-slate-500">Needs (50%)</p>
            <p className="font-mono text-sm sm:text-base font-bold tabular-nums">{formatINR(needs)}</p>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
            <p className="text-[11px] text-slate-500">Wants (30%)</p>
            <p className="font-mono text-sm sm:text-base font-bold tabular-nums">{formatINR(wants)}</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-950/40 rounded-xl p-3">
            <p className="text-[11px] text-emerald-700 dark:text-emerald-300">Savings (20%)</p>
            <p className="font-mono text-sm sm:text-base font-bold text-emerald-800 dark:text-emerald-200 tabular-nums">{formatINR(save)}</p>
          </div>
        </div>
      </section>
    );
  }

  // Emergency / Protection / Credit / Tax / Fraud interactive quick check
  const emergencyTarget = monthly * monthsOrYears;
  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
        <SlidersHorizontal className="w-4 h-4 text-sky-600 dark:text-sky-400" />
        Interactive Example: Personal Safety Buffer Check
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-400">Essential Monthly Expenses</span>
            <span className="font-mono font-semibold tabular-nums">{formatINR(monthly)}</span>
          </div>
          <input type="range" min={3000} max={80000} step={1000} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="ps-slider" />
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-400">Safety Months Covered</span>
            <span className="font-mono font-semibold tabular-nums">{monthsOrYears} months</span>
          </div>
          <input type="range" min={3} max={12} step={1} value={monthsOrYears} onChange={(e) => setMonthsOrYears(Number(e.target.value))} className="ps-slider" />
        </div>
      </div>
      <div className="rounded-xl bg-sky-50/80 dark:bg-sky-950/35 p-3.5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-sky-900 dark:text-sky-200">
          Recommended liquid reserve (keep in savings/FD, never risky bets):
        </span>
        <span className="font-mono text-base font-bold text-sky-800 dark:text-sky-300 tabular-nums">
          {formatINR(emergencyTarget)}
        </span>
      </div>
    </section>
  );
}

export function FeatureDetailPage() {
  const { featureId } = useParams<{ featureId: string }>();
  const {
    state,
    t,
    toggleCompleteFeature,
    toggleBookmarkFeature,
    saveLessonNote,
    markFeatureVisited,
    openChatWithPrompt,
    contentSettings,
  } = useApp();

  const feature = featureId ? getFeatureById(featureId) : undefined;
  const mod = feature ? getModuleById(feature.moduleId) : undefined;
  const isLessonUnpublished = Boolean(
    feature &&
      (contentSettings.unpublishedLessonIds.includes(feature.id) ||
        contentSettings.unpublishedModuleIds.includes(feature.moduleId))
  );
  const { prev: rawPrev, next: rawNext } = feature
    ? getAdjacentFeatures(feature.id)
    : { prev: undefined, next: undefined };
  const isHidden = (f: typeof feature) =>
    Boolean(
      f &&
        (contentSettings.unpublishedLessonIds.includes(f.id) ||
          contentSettings.unpublishedModuleIds.includes(f.moduleId))
    );
  const prev = rawPrev && !isHidden(rawPrev) ? rawPrev : null;
  const next = rawNext && !isHidden(rawNext) ? rawNext : null;

  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);
  const [whyExpanded, setWhyExpanded] = useState(false);
  const [celebrateXp, setCelebrateXp] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [stage, setStage] = useState<'start' | 'learn' | 'practice' | 'quiz'>('start');
  const ttsSupported = useMemo(() => isTtsSupported(), []);

  useEffect(() => {
    if (feature && !isLessonUnpublished) {
      markFeatureVisited(feature.id);
      setCheckedSteps({});
      setPickedOption(null);
      setNoteDraft(state.lessonNotes[feature.id] ?? '');
      setNoteSavedToast(false);
      setWhyExpanded(false);
      setCelebrateXp(false);
      setStage('start');
      stopSpeaking();
      setSpeaking(false);
    }
    return () => {
      stopSpeaking();
    };
  }, [feature?.id, isLessonUnpublished, markFeatureVisited]);

  const knowledgeQuestion = useMemo(() => {
    if (!feature) return null;
    const pool = ASSESSMENT_QUESTIONS.filter((q) => q.moduleId === feature.moduleId);
    if (pool.length === 0) return null;
    return pool[feature.number % pool.length];
  }, [feature]);

  const warmUpQuestion = useMemo(() => {
    if (!feature) return undefined;
    const pool = ASSESSMENT_QUESTIONS.filter((q) => q.moduleId === feature.moduleId);
    if (pool.length < 2) return undefined;
    return pool[(feature.number + 1) % pool.length];
  }, [feature]);

  const relatedLessons = useMemo(() => {
    if (!feature) return [];
    return getFeaturesByModule(feature.moduleId)
      .filter(
        (f) =>
          f.id !== feature.id &&
          !contentSettings.unpublishedLessonIds.includes(f.id) &&
          !contentSettings.unpublishedModuleIds.includes(f.moduleId)
      )
      .slice(0, 3);
  }, [feature, contentSettings.unpublishedLessonIds, contentSettings.unpublishedModuleIds]);

  const lessonTexts = useMemo(() => {
    if (!feature) return [];
    return [feature.title, feature.summary, feature.overview, feature.whyItMatters, feature.example];
  }, [feature]);
  const { items: translatedLesson, loading: translatingLesson } = useTranslatedList(lessonTexts, state.language);

  if (!feature || !mod || isLessonUnpublished) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
          {!feature || !mod ? 'Lesson not found' : 'Lesson temporarily unpublished'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          {!feature || !mod
            ? 'This lesson link may be outdated. Explore all available lessons in the learning roadmap.'
            : 'This lesson is currently hidden by an administrator. Please check back later or explore other published lessons.'}
        </p>
        <Link
          to="/learn"
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 rounded-lg transition-colors"
        >
          Browse all lessons
        </Link>
      </div>
    );
  }

  const theme = getModuleTheme(mod.id);
  const isCompleted = state.completedFeatures.includes(feature.id);
  const isBookmarked = state.bookmarkedFeatures.includes(feature.id);
  const relatedCalc = feature.relatedCalculatorId
    ? CALCULATORS.find((c) => c.id === feature.relatedCalculatorId)
    : undefined;
  const moduleQuiz = QUIZ_PACKS.find((q) => q.moduleId === mod.id);

  const handleToggleComplete = () => {
    const willComplete = !isCompleted;
    toggleCompleteFeature(feature.id);
    if (willComplete) {
      playSound('achievement');
      setCelebrateXp(true);
      setTimeout(() => setCelebrateXp(false), 3800);
    } else {
      playSound('click');
    }
  };

  const handleDownloadStudySheet = () => {
    const lines = [
      `POCKETSAATHI 2.0 — LESSON #${feature.number} STUDY SHEET`,
      `${feature.title}`,
      `Module ${mod.number}: ${mod.title} | Level: ${feature.level} | ${feature.readMinutes} min read`,
      `================================================================`,
      ``,
      `SUMMARY`,
      feature.summary,
      ``,
      `SIMPLE EXPLANATION`,
      feature.overview,
      ``,
      `WHY IT MATTERS`,
      feature.whyItMatters,
      ``,
      `PRACTICAL INDIAN EXAMPLE (₹)`,
      feature.example,
      feature.formula ? `\nFORMULA: ${feature.formula}` : '',
      ``,
      `STEP-BY-STEP ACTION CHECKLIST`,
      ...feature.steps.map((s, i) => `${i + 1}. ${s}`),
      ``,
      `COMMON MISTAKES TO AVOID`,
      ...feature.mistakes.map((m) => `- ${m}`),
      ``,
      `SAFETY WARNING`,
      feature.safetyTip,
      ``,
      `KEY TAKEAWAYS`,
      ...feature.keyTakeaways.map((k) => `- ${k}`),
      ``,
      `OFFICIAL REFERENCES`,
      ...feature.references.map((r) => `- ${r.label} (${r.authority}): ${r.url}`),
      noteDraft.trim() ? `\nMY PERSONAL NOTES\n${noteDraft.trim()}` : '',
      ``,
      `Educational platform only. Verify live rates/rules on official portals.`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pocketsaathi-lesson-${feature.number}-${feature.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveNote = () => {
    saveLessonNote(feature.id, noteDraft);
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 1800);
  };

  const displayTitle = translatedLesson[0] || feature.title;
  const displayOverview = translatedLesson[2] || feature.overview;
  const displayWhy = translatedLesson[3] || feature.whyItMatters;
  const displayExample = translatedLesson[4] || feature.example;

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <CelebrationBurst active={celebrateXp} />
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-5">
        <Link to="/learn" className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
          Learn
        </Link>
        <span>/</span>
        <Link
          to={`/modules/${mod.id}`}
          className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
        >
          Module {mod.number}: {mod.shortTitle}
        </Link>
        <span>/</span>
        <span className="text-slate-700 dark:text-slate-300 font-medium">
          Lesson {feature.number}
        </span>
      </nav>

      {/* Module-themed Hero Header */}
      <header className={`rounded-2xl bg-gradient-to-br ${theme.gradientClass} text-white p-6 sm:p-9 shadow-xl space-y-5 ps-4d-perspective`}>
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/90">
          <span>Lesson {feature.number} of 95</span>
          <span>·</span>
          <span>{mod.shortTitle}</span>
          <span>·</span>
          <span>{feature.level}</span>
          <span>·</span>
          <span>{feature.readMinutes} min read</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <ModuleIllustration
            moduleId={mod.id}
            className="w-16 h-16 rounded-2xl shadow-md bg-white/15 p-0.5 shrink-0"
          />
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {displayTitle}
            </h1>
            <p className="text-sm sm:text-lg text-white/90 mt-2.5 leading-relaxed max-w-3xl">
              {translatedLesson[1] || feature.summary}
            </p>
          </div>
        </div>

        {/* Action bar */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={handleToggleComplete}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-white text-emerald-800 shadow-xs'
                : 'bg-slate-950/30 hover:bg-slate-950/45 border border-white/30 text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Completed (+50 XP)' : 'Mark as Complete'}
          </button>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              toggleBookmarkFeature(feature.id);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white transition-colors whitespace-nowrap shrink-0"
          >
            {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            {isBookmarked ? 'Saved' : 'Bookmark'}
          </button>

          <button
            type="button"
            onClick={() =>
              openChatWithPrompt(
                `Explain "${feature.title}" from Module ${mod.number} (${mod.title}) in simple language with a practical Indian ₹ example and one beginner mistake to avoid.`
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            Ask AI
          </button>

          <button
            type="button"
            onClick={handleDownloadStudySheet}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            {t.downloadSheet}
          </button>

          {ttsSupported && (
            <button
              type="button"
              onClick={() => {
                if (speaking) {
                  stopSpeaking();
                  setSpeaking(false);
                } else {
                  const full = `${displayTitle}. ${translatedLesson[1] || feature.summary}. ${displayOverview}. Example: ${displayExample}`;
                  speakText(full, state.language, {
                    onStart: () => setSpeaking(true),
                    onEnd: () => setSpeaking(false),
                    onError: () => setSpeaking(false),
                  });
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white transition-colors whitespace-nowrap shrink-0"
              aria-label={speaking ? 'Stop reading lesson' : 'Listen to lesson'}
            >
              {speaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              {speaking ? 'Stop Audio' : 'Listen'}
            </button>
          )}

          {relatedCalc && (
            <Link
              to={`/calculators/${relatedCalc.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Calculator className="w-4 h-4" />
              Try {relatedCalc.shortTitle}
            </Link>
          )}
        </div>
      </header>

      {/* Interactive 4-Stage Studio Navigation */}
      <div className="mt-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 sm:p-4 space-y-3 shadow-sm">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(
            [
              ['start', '1. Start & Warm-Up'],
              ['learn', '2. Learn & Example'],
              ['practice', '3. Practice Lab'],
              ['quiz', '4. Quiz & Reward'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                playSound('click');
                setStage(id);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ps-btn-press ${
                stage === id
                  ? `bg-gradient-to-r ${theme.gradientClass} text-white shadow-sm`
                  : 'bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500">
          <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${theme.gradientClass} ps-concept-bar`}
              style={{
                width:
                  stage === 'start'
                    ? '25%'
                    : stage === 'learn'
                      ? '50%'
                      : stage === 'practice'
                        ? '75%'
                        : '100%',
              }}
            />
          </div>
          <span>
            {stage === 'start' ? '25%' : stage === 'learn' ? '50%' : stage === 'practice' ? '75%' : '100%'} stage
          </span>
        </div>
      </div>

      {stage === 'start' && (
        <div className="mt-6 space-y-5 ps-animate-in">
          <FeatureAnimatedIntro
            feature={feature}
            moduleTitle={mod.shortTitle}
            warmUpQuestion={warmUpQuestion}
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                playSound('click');
                setStage('learn');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold cursor-pointer ps-btn-press"
            >
              Next: Learn Core Concept <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {state.language !== 'en' && (
        <div className="mt-5 px-4 py-3 rounded-xl bg-sky-50/80 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800/70 text-xs sm:text-sm text-sky-900 dark:text-sky-200 flex flex-wrap items-center justify-between gap-3">
          <span>{translatingLesson ? t.translatingLabel : t.languageNoteBanner}</span>
          <button
            type="button"
            onClick={() =>
              openChatWithPrompt(
                `Explain the lesson "${feature.title}" clearly in my selected language with a simple ₹ example and key safety tips.`
              )
            }
            className="text-xs font-bold text-sky-800 dark:text-sky-300 underline shrink-0"
          >
            Translate &amp; Explain with AI →
          </button>
        </div>
      )}

      {celebrateXp && (
        <div className="mt-5 px-5 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 text-white flex flex-wrap items-center justify-between gap-3 shadow-lg ps-animate-in">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
            <div>
              <p className="font-display text-sm sm:text-base font-bold">
                Awesome progress! +50 XP earned
              </p>
              <p className="text-xs text-emerald-100">
                Lesson #{feature.number} badge added to your learning history.
              </p>
            </div>
          </div>
          {next && (
            <Link
              to={`/feature/${next.id}`}
              className="px-4 py-1.5 rounded-lg bg-white text-emerald-800 text-xs font-bold hover:bg-emerald-50"
            >
              Next Lesson →
            </Link>
          )}
        </div>
      )}

      {/* Content Grid (Shown for Learn / Practice / Quiz stages) */}
      <div className={`grid lg:grid-cols-12 gap-8 py-8 ${stage === 'start' ? 'hidden' : ''}`}>
        <div className="lg:col-span-8 space-y-6">
          {/* Learning Objectives Card */}
          <section className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2.5 ${stage !== 'learn' ? 'hidden' : ''}`}>
            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              What you&apos;ll learn in {feature.readMinutes} minutes
            </p>
            <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {feature.keyTakeaways.slice(0, 4).map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3 ${stage !== 'learn' ? 'hidden' : ''}`}>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              {t.simpleExplanation}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {displayOverview}
            </p>
            <button
              type="button"
              onClick={() => {
                playSound('click');
                setWhyExpanded((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 pt-1 hover:underline cursor-pointer"
              aria-expanded={whyExpanded}
            >
              {whyExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              {t.whyItMatters}
            </button>
            {whyExpanded && (
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
                {displayWhy}
              </p>
            )}
          </section>

          {/* Visual Concept Diagram */}
          <div className={stage !== 'learn' ? 'hidden' : ''}>
            <LessonDiagram moduleId={mod.id} />
          </div>

          {/* Indian Rupee Scenario Box */}
          <section className={`${theme.softBgClass} border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-5 sm:p-6 ps-4d-card ${stage !== 'learn' ? 'hidden' : ''}`}>
            <h2 className={`font-display text-base font-bold ${theme.textAccentClass} mb-2`}>
              {t.indianExample}
            </h2>
            <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
              {displayExample}
            </p>
          </section>

          {/* Deep Concept Mastery: 4D Time-Lapse, Mental Model, Regulatory Context & Reflection */}
          <div className={stage !== 'learn' ? 'hidden' : ''}>
            <LessonDeepDive feature={feature} mod={mod} />
          </div>

          {/* Interactive Hands-On Micro-Lab */}
          <div className={stage !== 'practice' ? 'hidden' : ''}>
            <LessonInteractiveLab moduleId={mod.id} />
          </div>

          {feature.formula && (
            <section className={`bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 ${stage !== 'learn' ? 'hidden' : ''}`}>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                Formula to remember
              </p>
              <p className="font-mono text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {feature.formula}
              </p>
            </section>
          )}

          {/* Interactive Checkable Steps */}
          <section className={`space-y-3 ${stage !== 'practice' ? 'hidden' : ''}`}>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {t.actionChecklist}
              </h2>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {Object.values(checkedSteps).filter(Boolean).length}/{feature.steps.length} done
              </span>
            </div>
            <div className="space-y-2">
              {feature.steps.map((step, i) => {
                const ticked = Boolean(checkedSteps[i]);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      playSound('coin');
                      setCheckedSteps((prev) => ({ ...prev, [i]: !prev[i] }));
                    }}
                    className={`w-full flex items-start gap-3 text-left p-3.5 rounded-xl border transition-colors ${
                      ticked
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-slate-600 dark:text-slate-300'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-emerald-400'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                        ticked
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {ticked ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                    </span>
                    <span className={`text-sm sm:text-base leading-relaxed ${ticked ? 'line-through opacity-80' : ''}`}>
                      {step}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Common Mistakes */}
          <section className={`space-y-3 ${stage !== 'practice' ? 'hidden' : ''}`}>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
                {t.commonMistakes}
              </h2>
            </div>
            <ul className="space-y-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
              {feature.mistakes.map((m, i) => (
                <li
                  key={i}
                  className="text-sm sm:text-base text-slate-700 dark:text-slate-300 pl-4 relative before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-amber-500 before:absolute before:left-0 before:top-2.5 leading-relaxed"
                >
                  {m}
                </li>
              ))}
            </ul>
          </section>

          {/* Inline Knowledge Check */}
          {knowledgeQuestion && (
            <section className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 ${stage !== 'quiz' ? 'hidden' : ''}`}>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <HelpCircle className={`w-4 h-4 ${theme.textAccentClass}`} />
                Quick knowledge check ({mod.shortTitle})
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                {knowledgeQuestion.question}
              </p>
              <div className="space-y-2">
                {knowledgeQuestion.options.map((opt, idx) => {
                  const revealed = pickedOption !== null;
                  const isRight = idx === knowledgeQuestion.correctIndex;
                  const isPicked = pickedOption === idx;
                  let cls = 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                  if (revealed) {
                    if (isRight) {
                      cls = 'border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                    } else if (isPicked) {
                      cls = 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
                    } else {
                      cls = 'border-slate-200/70 dark:border-slate-800 opacity-60 text-slate-500';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={revealed}
                      onClick={() => {
                        setPickedOption(idx);
                        playSound(idx === knowledgeQuestion.correctIndex ? 'success' : 'error');
                      }}
                      className={`w-full flex items-center justify-between gap-3 text-left px-4 py-2.5 rounded-xl border text-sm transition-colors ${cls}`}
                    >
                      <span>{opt}</span>
                      {revealed && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      {revealed && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
              {pickedOption !== null && (
                <div className="pt-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-2">
                  <p>{knowledgeQuestion.explanation}</p>
                  <button
                    type="button"
                    onClick={() =>
                      openChatWithPrompt(`Give me another quick scenario question about "${feature.title}".`)
                    }
                    className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    Ask AI for another practice question →
                  </button>
                </div>
              )}
            </section>
          )}
          {/* Final Module Quiz Prompt */}
          {moduleQuiz && (
            <section className={`rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 dark:from-emerald-950/70 dark:to-slate-900 text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-slate-700/60 ${stage !== 'quiz' ? 'hidden' : ''}`}>
              <div className="flex items-start gap-3">
                <Trophy className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-amber-300">Final Practice Quiz</p>
                  <p className="font-display text-base font-bold mt-0.5">{moduleQuiz.title}</p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {moduleQuiz.questions.length} scenario questions · {moduleQuiz.durationMinutes} min · earn XP on completion
                  </p>
                </div>
              </div>
              <Link
                to={`/quizzes?start=${moduleQuiz.id}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 shrink-0 transition-colors"
              >
                Start Final Quiz
                <ArrowRight className="w-4 h-4" />
              </Link>
            </section>
          )}

          {/* Stage Prev / Next Bar */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => {
                playSound('click');
                setStage(stage === 'quiz' ? 'practice' : stage === 'practice' ? 'learn' : 'start');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Previous Stage
            </button>
            {stage !== 'quiz' ? (
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setStage(stage === 'learn' ? 'practice' : 'quiz');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer ps-btn-press"
              >
                Next Stage <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleToggleComplete}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer ps-btn-press"
              >
                <CheckCircle2 className="w-4 h-4" />
                {isCompleted ? 'Completed (+50 XP)' : 'Mark Lesson Complete (+50 XP)'}
              </button>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Personal Lesson Notes */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <StickyNote className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                {t.myLessonNotes}
              </h3>
              <span className="text-[11px] font-mono text-slate-400">
                {noteDraft.length}/4000
              </span>
            </div>
            <textarea
              rows={4}
              maxLength={4000}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Write down key takeaways, ₹ numbers, or questions to revisit..."
              className="w-full resize-y rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600"
            />
            <button
              type="button"
              onClick={handleSaveNote}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 transition-colors"
            >
              {noteSavedToast ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
              {noteSavedToast ? t.noteSaved : t.saveNote}
            </button>
          </div>

          <div className="bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/60 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200">
                {t.safetyWarning}
              </h3>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {feature.safetyTip}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
              {t.keyTakeaways}
            </h3>
            <ul className="space-y-2.5">
              {feature.keyTakeaways.map((kt, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300 leading-snug">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{kt}</span>
                </li>
              ))}
            </ul>
          </div>

          {feature.references.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
                Official references
              </h3>
              <ul className="space-y-2.5">
                {feature.references.map((ref) => (
                  <li key={ref.url + ref.label}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start justify-between gap-2 text-sm text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      <span>
                        {ref.label}
                        <span className="block text-xs text-slate-500 dark:text-slate-400 no-underline">
                          {ref.authority}
                        </span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-1 opacity-70" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {relatedCalc && (
            <Link
              to={`/calculators/${relatedCalc.id}`}
              className={`block rounded-2xl bg-gradient-to-br ${theme.gradientClass} text-white p-5 shadow-md hover:opacity-95 transition-opacity`}
            >
              <p className="text-xs font-medium text-white/85 mb-1">
                Practice with real numbers
              </p>
              <p className="text-sm font-bold flex items-center justify-between gap-2">
                {relatedCalc.title}
                <ArrowRight className="w-4 h-4 shrink-0" />
              </p>
            </Link>
          )}
        </aside>
      </div>

      {/* Related Lessons */}
      {relatedLessons.length > 0 && (
        <section className="py-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {t.relatedLessons}
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {relatedLessons.map((rel) => (
              <Link
                key={rel.id}
                to={`/feature/${rel.id}`}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 rounded-2xl p-4 transition-colors"
              >
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  #{rel.number} · {rel.level} · {rel.readMinutes} min
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1 line-clamp-2">
                  {rel.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Prev / Next lesson navigation */}
      <nav
        aria-label="Lesson navigation"
        className="pt-8 mt-4 border-t border-slate-200 dark:border-slate-800 grid sm:grid-cols-2 gap-4"
      >
        {prev ? (
          <Link
            to={`/feature/${prev.id}`}
            className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-slate-500 dark:text-slate-400 mt-1 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">Previous · Lesson {prev.number}</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                {prev.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            to={`/feature/${next.id}`}
            className="flex items-start justify-end gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 transition-colors text-right"
          >
            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">Next · Lesson {next.number}</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                {next.title}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-500 dark:text-slate-400 mt-1 shrink-0" />
          </Link>
        ) : (
          <Link
            to="/assessment"
            className="flex items-center justify-end gap-2 p-4 rounded-xl border border-emerald-600/60 dark:border-emerald-500/60 text-emerald-800 dark:text-emerald-300 font-semibold text-sm hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
          >
            Take the 50-Question Assessment
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </nav>
    </article>
  );
}
