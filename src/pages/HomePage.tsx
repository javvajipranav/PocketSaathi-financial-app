import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bookmark,
  Clock,
  Flag,
  Flame,
  Gamepad2,
  MapPin,
  MessageSquare,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MODULES } from '../data/modules';
import { FEATURES, getFeatureById } from '../data/features';
import { computeBadges } from '../utils/badges';
import { computeXpSummary } from '../utils/gamification';
import { buildPersonalizedRoadmap } from '../utils/roadmap';
import { AnimatedBackdrop } from '../components/AnimatedBackdrop';
import { LayerWorldMap } from '../components/LayerWorldMap';
import { JourneySetupModal } from '../components/JourneySetupModal';
import { RobotMascot } from '../components/RobotMascot';
import { ModuleIllustration } from '../components/Illustrations';
import { ProgressRing } from '../components/BrandMark';
import { Icon4D, type Icon4DVariant } from '../components/Icon4D';
import { playSound } from '../utils/sound';
import { useTranslatedList } from '../lib/translator';

const WORLD_PORTALS: Array<{
  to: string;
  title: string;
  subtitle: string;
  variant: Icon4DVariant;
  gradient: string;
}> = [
  {
    to: '/games',
    title: '16-Game Arcade',
    subtitle: '4 live action + 12 strategy',
    variant: 'games',
    gradient: 'from-fuchsia-600 via-purple-600 to-amber-500',
  },
  {
    to: '/city',
    title: 'Financial City',
    subtitle: '6 interactive districts',
    variant: 'city',
    gradient: 'from-emerald-600 to-teal-500',
  },
  {
    to: '/calculators',
    title: '16 Calculators',
    subtitle: 'SIP, EMI, FD, Tax & more',
    variant: 'calculators',
    gradient: 'from-sky-600 to-indigo-600',
  },
  {
    to: '/simulator',
    title: 'Money Life Sim',
    subtitle: '6-month survival runs',
    variant: 'simulator',
    gradient: 'from-teal-600 to-emerald-600',
  },
  {
    to: '/scam-detective',
    title: 'Scam Detective',
    subtitle: 'Stop UPI & OTP fraud',
    variant: 'shield',
    gradient: 'from-rose-600 to-orange-500',
  },
  {
    to: '/arena',
    title: 'Challenge Arena',
    subtitle: 'Daily & timed battles',
    variant: 'trophy',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    to: '/report',
    title: 'Monthly Report',
    subtitle: 'Charts & activity log',
    variant: 'report',
    gradient: 'from-slate-700 to-slate-900',
  },
  {
    to: '/certificates',
    title: 'Certificates',
    subtitle: 'Download PNG credentials',
    variant: 'certificate',
    gradient: 'from-amber-600 to-yellow-500',
  },
];

export function HomePage() {
  const { state, displayName, openChatWithPrompt, contentSettings } = useApp();
  const [routeModalOpen, setRouteModalOpen] = useState(false);
  const [mascotWave, setMascotWave] = useState(false);

  const hiddenLessonSet = useMemo(
    () => new Set(contentSettings.unpublishedLessonIds ?? []),
    [contentSettings.unpublishedLessonIds]
  );
  const completedSet = useMemo(() => new Set(state.completedFeatures), [state.completedFeatures]);
  const completedCount = state.completedFeatures.length;
  const pctComplete = Math.round((completedCount / FEATURES.length) * 100);

  const xp = useMemo(() => computeXpSummary(state), [state]);
  const roadmap = useMemo(
    () => buildPersonalizedRoadmap(state.onboardingProfile, state.assessmentResult, state.completedFeatures),
    [state.onboardingProfile, state.assessmentResult, state.completedFeatures]
  );
  const badges = useMemo(() => computeBadges(state), [state]);
  const unlockedBadges = badges.filter((b) => b.unlocked).length;

  const startMod = MODULES.find((m) => m.id === (state.journeyConfig?.startModuleId ?? 'banking-basics')) ?? MODULES[0];
  const targetMod = MODULES.find((m) => m.id === (state.journeyConfig?.targetModuleId ?? 'business-retirement')) ?? MODULES[9];

  const continueLesson = useMemo(() => {
    if (state.lastVisitedFeatureId && !completedSet.has(state.lastVisitedFeatureId)) {
      const visited = getFeatureById(state.lastVisitedFeatureId);
      if (visited && !hiddenLessonSet.has(visited.id)) return visited;
    }
    return (
      getFeatureById(roadmap.dailyRecommendation.lessonId) ??
      FEATURES.find((f) => !completedSet.has(f.id)) ??
      FEATURES[0]
    );
  }, [state.lastVisitedFeatureId, completedSet, hiddenLessonSet, roadmap.dailyRecommendation.lessonId]);

  const continueModule = MODULES.find((m) => m.id === continueLesson.moduleId) ?? MODULES[0];

  const recentLessons = useMemo(() => {
    return (state.recentFeatureIds ?? [])
      .map((id) => getFeatureById(id))
      .filter((f): f is NonNullable<typeof f> => Boolean(f))
      .slice(0, 4);
  }, [state.recentFeatureIds]);

  const savedLessons = useMemo(() => {
    return state.bookmarkedFeatures
      .map((id) => getFeatureById(id))
      .filter((f): f is NonNullable<typeof f> => Boolean(f))
      .slice(0, 4);
  }, [state.bookmarkedFeatures]);

  const { items: tx } = useTranslatedList(
    [
      'Your Financial Learning World',
      'Continue Learning',
      'Change Route',
      'Play 12 Games',
      'Explore Labs & Interactive Tools',
      'Ask PocketSaathi AI',
      'Recently Visited & Saved',
    ],
    state.language
  );

  return (
    <div className="space-y-12 pb-16">
      <JourneySetupModal open={routeModalOpen} onClose={() => setRouteModalOpen(false)} />

      {/* 1. FULL-BLEED ANIMATED FINANCIAL LEARNING WORLD HERO */}
      <section className="relative overflow-hidden text-white">
        <AnimatedBackdrop theme="welcome" particles />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left: Greeting + Route HUD + Continue Focus */}
            <div className="lg:col-span-7 space-y-5">
              {/* Compact Gamification HUD */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 backdrop-blur border border-white/20 text-emerald-200">
                  <Zap className="w-3.5 h-3.5 text-amber-300" />
                  {xp.totalXp.toLocaleString('en-IN')} XP · Lv {xp.levelNumber}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/35 text-amber-200">
                  <Flame className="w-3.5 h-3.5 text-amber-300" />
                  {state.streakCount}d streak
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sky-200">
                  <Award className="w-3.5 h-3.5 text-sky-300" />
                  {unlockedBadges}/{badges.length} badges
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-semibold text-emerald-300">
                  Namaste, {displayName} · {tx[0] || 'Your Financial Learning World'}
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                  {completedCount === 0
                    ? 'Master Money One Layer at a Time.'
                    : `Keep Climbing, ${displayName}!`}
                </h1>
                <p className="text-sm sm:text-base text-slate-200/90 max-w-xl leading-relaxed">
                  {roadmap.summaryLine}
                </p>
              </div>

              {/* Active Start → Destination Route Strip */}
              <div className="flex flex-wrap items-center gap-2.5 bg-black/25 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                  <MapPin className="w-3.5 h-3.5" />
                  L{startMod.number}: {startMod.shortTitle}
                </span>
                <span className="text-white/40">••••▸</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                  <Flag className="w-3.5 h-3.5" />
                  L{targetMod.number}: {targetMod.shortTitle}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setRouteModalOpen(true);
                  }}
                  className="ml-auto text-xs font-bold underline underline-offset-4 text-white hover:text-emerald-200 cursor-pointer"
                >
                  {tx[2] || 'Change Route'}
                </button>
              </div>

              {/* Primary Hero Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={`/feature/${continueLesson.id}`}
                  onClick={() => playSound('click')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-slate-950 font-extrabold text-sm shadow-xl transition-all ps-btn-press"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {tx[1] || 'Continue Learning'}
                </Link>
                <Link
                  to="/games"
                  onClick={() => playSound('click')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition-colors"
                >
                  <Gamepad2 className="w-4 h-4 text-amber-300" />
                  {tx[3] || 'Play 12 Games'}
                </Link>
                <Link
                  to="/learn"
                  onClick={() => playSound('click')}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-emerald-200 hover:text-white underline underline-offset-4"
                >
                  Open All Layers →
                </Link>
              </div>
            </div>

            {/* Right: Floating Mascot Companion & Next-Lesson Portal */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-5 shadow-2xl flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    playSound('robot');
                    setMascotWave(true);
                    window.setTimeout(() => setMascotWave(false), 1800);
                  }}
                  className="shrink-0 hover:scale-105 transition-transform cursor-pointer rounded-full"
                  aria-label="Greet PocketSaathi mascot"
                  title="Tap me!"
                >
                  <RobotMascot mood={mascotWave ? 'celebrate' : 'wave'} size={92} />
                </button>
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-emerald-300 inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> PocketSaathi Guide
                    </span>
                    <ProgressRing
                      percentage={pctComplete}
                      size={44}
                      strokeWidth={5}
                      color="#34d399"
                      trackColor="rgba(255,255,255,0.2)"
                      label={`${pctComplete}%`}
                      labelClassName="text-white text-[10px]"
                    />
                  </div>
                  <p className="text-xs text-white/90 leading-relaxed">
                    {completedCount === 0
                      ? 'Tap any Layer below to begin your personalized journey—or jump straight into the 12-game arcade!'
                      : `You’ve mastered ${completedCount} of 95 lessons. Next up is Layer ${continueModule.number}!`}
                  </p>
                </div>
              </div>

              {/* Next Recommended Lesson Glass Portal */}
              <Link
                to={`/feature/${continueLesson.id}`}
                onClick={() => playSound('click')}
                className="group bg-white/12 hover:bg-white/18 backdrop-blur-xl border border-white/20 rounded-3xl p-4 flex items-center gap-4 transition-all ps-card-lift"
              >
                <ModuleIllustration moduleId={continueModule.id} className="w-14 h-14 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-mono text-amber-300 font-bold uppercase tracking-wide">
                    Up Next · Layer {continueModule.number} · {continueLesson.readMinutes} min
                  </p>
                  <h2 className="font-display text-sm sm:text-base font-bold text-white truncate">
                    {continueLesson.title}
                  </h2>
                  <p className="text-xs text-white/75 line-clamp-1 mt-0.5">
                    {continueLesson.summary}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-emerald-300 shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 10-LAYER LEARNING WORLD (Replaces Long Vertical Lists!) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <LayerWorldMap onOpenRoutePlanner={() => setRouteModalOpen(true)} />
      </div>

      {/* 3. ILLUSTRATED INTERACTIVE PORTALS DOCK (Zero Plain White Cards!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              Practice Universe
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {tx[4] || 'Explore Labs & Interactive Tools'}
            </h2>
          </div>
          <Link
            to="/labs"
            className="text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            View all 11 labs →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 ps-4d-perspective">
          {WORLD_PORTALS.map((portal) => (
            <Link
              key={portal.to}
              to={portal.to}
              className={`group relative overflow-hidden rounded-3xl p-5 text-white bg-gradient-to-br ${portal.gradient} shadow-md hover:shadow-2xl transition-all ps-4d-card flex flex-col justify-between min-h-[148px]`}
            >
              <div className="flex items-start justify-between">
                <Icon4D variant={portal.variant} size={52} orbit soundOnHover />
                <ArrowRight className="w-4 h-4 opacity-75 group-hover:opacity-100 group-hover:translate-x-1 transition-all mt-1" />
              </div>
              <div className="mt-4">
                <h3 className="font-brand text-base font-extrabold leading-tight">
                  {portal.title}
                </h3>
                <p className="text-[11px] text-white/85 mt-0.5">{portal.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. RECENTLY VISITED, BOOKMARKS & AI MENTOR PORTAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              {tx[6] || 'Recently Visited & Saved'}
            </h2>
            <Link to="/learn" className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
              Browse 95 →
            </Link>
          </div>

          {recentLessons.length === 0 && savedLessons.length === 0 ? (
            <div className="py-6 text-sm text-slate-500 dark:text-slate-400">
              Lessons you open or bookmark appear here instantly for one-tap return. Pick any Layer above to begin!
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {Array.from(new Map([...recentLessons, ...savedLessons].map((f) => [f.id, f])).values())
                .slice(0, 4)
                .map((lesson) => {
                  const saved = state.bookmarkedFeatures.includes(lesson.id);
                  return (
                    <Link
                      key={lesson.id}
                      to={`/feature/${lesson.id}`}
                      onClick={() => playSound('click')}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-slate-800/80 hover:ring-2 hover:ring-emerald-500/50 transition-all"
                    >
                      <span className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        #{lesson.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {lesson.title}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {lesson.readMinutes}m · {lesson.level}
                        </p>
                      </div>
                      {saved && <Bookmark className="w-3.5 h-3.5 text-amber-500 fill-current shrink-0" />}
                    </Link>
                  );
                })}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 relative overflow-hidden rounded-3xl p-6 text-white flex flex-col justify-between gap-4 shadow-xl">
          <AnimatedBackdrop theme="investing-foundations" />
          <div className="relative z-10 flex items-center gap-4">
            <RobotMascot mood="happy" size={72} />
            <div className="space-y-1">
              <p className="text-[11px] font-bold text-emerald-200">Live Gemini AI Mentor</p>
              <h2 className="font-display text-xl font-extrabold">
                Stuck on a money concept?
              </h2>
              <p className="text-xs text-white/85">
                Ask in English, Hindi, Tamil, or Telugu — with voice read-aloud!
              </p>
            </div>
          </div>
          <div className="relative z-10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                playSound('robot');
                openChatWithPrompt(`Based on my level (${roadmap.knowledgeLevel}) and ${completedCount}/95 lessons completed, recommend the best next step for me today.`);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-50 cursor-pointer ps-btn-press"
            >
              <MessageSquare className="w-4 h-4 text-emerald-700" />
              {tx[5] || 'Ask PocketSaathi AI'}
            </button>
            <Link
              to="/mentor"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs sm:text-sm"
            >
              Study Diagnosis →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
