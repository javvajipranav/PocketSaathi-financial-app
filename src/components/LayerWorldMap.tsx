import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Flag,
  Lock,
  MapPin,
  Sparkles,
  Trophy,
  Unlock,
} from 'lucide-react';
import { MODULES } from '../data/modules';
import { FEATURES } from '../data/features';
import { QUIZ_PACKS } from '../data/quizzes';
import { useApp } from '../context/AppContext';
import { getModuleTheme } from '../utils/moduleThemes';
import { ModuleIllustration } from './Illustrations';
import { AnimatedBackdrop, type BackdropTheme } from './AnimatedBackdrop';
import { ProgressRing } from './BrandMark';
import { Icon4D, type Icon4DVariant } from './Icon4D';
import { triggerIconPortal } from './IconPortalOverlay';
import { playSound } from '../utils/sound';
import { useTranslatedList } from '../lib/translator';

export function getModuleIcon4D(moduleId: string): Icon4DVariant {
  switch (moduleId) {
    case 'banking-basics':
      return 'bank';
    case 'digital-payments':
      return 'wallet';
    case 'saving-budgeting':
      return 'wallet';
    case 'loans-credit':
      return 'calculators';
    case 'insurance-protection':
    case 'fraud-safety':
      return 'shield';
    case 'investing-foundations':
      return 'rocket';
    case 'mutual-funds-markets':
      return 'report';
    case 'taxes-compliance':
      return 'certificate';
    case 'business-retirement':
      return 'trophy';
    default:
      return 'crest';
  }
}

interface LayerWorldMapProps {
  onOpenRoutePlanner: () => void;
}

export function LayerWorldMap({ onOpenRoutePlanner }: LayerWorldMapProps) {
  const { state, contentSettings, setJourneyConfig } = useApp();
  const navigate = useNavigate();

  const hiddenModuleSet = useMemo(
    () => new Set(contentSettings.unpublishedModuleIds ?? []),
    [contentSettings.unpublishedModuleIds]
  );
  const completedSet = useMemo(() => new Set(state.completedFeatures), [state.completedFeatures]);

  const visibleModules = useMemo(
    () => MODULES.filter((m) => !hiddenModuleSet.has(m.id)),
    [hiddenModuleSet]
  );

  const startId = state.journeyConfig?.startModuleId ?? 'banking-basics';
  const targetId = state.journeyConfig?.targetModuleId ?? 'business-retirement';
  const unlockAll = state.journeyConfig?.unlockAll ?? true;
  const startIdx = Math.max(0, MODULES.findIndex((m) => m.id === startId));
  const targetIdx = Math.max(startIdx, MODULES.findIndex((m) => m.id === targetId));

  const [selectedId, setSelectedId] = useState<string>(() => {
    const firstIncomplete = visibleModules.find((m, idx) => {
      if (idx < startIdx) return false;
      const lessons = FEATURES.filter((f) => f.moduleId === m.id);
      return lessons.some((l) => !completedSet.has(l.id));
    });
    return firstIncomplete?.id ?? startId;
  });

  const { items: tx } = useTranslatedList(
    [
      'Your 10-Layer Learning World',
      'Select any layer destination to inspect its chapters, progress, and unlock status—no endless scrolling.',
      'Customize Route',
      'Enter Layer',
      'Take Layer Quiz',
      'Unlock All Layers',
      'Completed',
      'In Progress',
      'Available',
      'Locked',
      'Destination',
      ...visibleModules.map((m) => m.title),
    ],
    state.language
  );

  const layerStates = useMemo(() => {
    return visibleModules.map((mod) => {
      const globalIdx = MODULES.findIndex((m) => m.id === mod.id);
      const lessons = FEATURES.filter((f) => f.moduleId === mod.id);
      const done = lessons.filter((l) => completedSet.has(l.id)).length;
      const total = lessons.length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;

      const prevMod = globalIdx > 0 ? MODULES[globalIdx - 1] : null;
      const prevDone = prevMod
        ? FEATURES.filter((f) => f.moduleId === prevMod.id).some((f) => completedSet.has(f.id)) ||
          FEATURES.filter((f) => f.moduleId === prevMod.id).length === 0
        : true;

      const inRoute = globalIdx >= startIdx && globalIdx <= targetIdx;
      const isStart = mod.id === startId;
      const isTarget = mod.id === targetId;

      let status: 'completed' | 'in-progress' | 'available' | 'locked' = 'available';
      if (total > 0 && done >= total) {
        status = 'completed';
      } else if (done > 0) {
        status = 'in-progress';
      } else if (!unlockAll && globalIdx > startIdx && !prevDone) {
        status = 'locked';
      }

      return { mod, globalIdx, done, total, pct, inRoute, isStart, isTarget, status };
    });
  }, [visibleModules, completedSet, startIdx, targetIdx, startId, targetId, unlockAll]);

  const activeLayer =
    layerStates.find((l) => l.mod.id === selectedId) ?? layerStates[0];
  const activeTheme = getModuleTheme(activeLayer.mod.id);
  const activeQuiz = QUIZ_PACKS.find((q) => q.moduleId === activeLayer.mod.id);
  const activeLessons = FEATURES.filter((f) => f.moduleId === activeLayer.mod.id);

  const handleUnlockEarly = () => {
    setJourneyConfig({
      startModuleId: startId,
      targetModuleId: targetId,
      goalLabel: state.journeyConfig?.goalLabel ?? 'Custom route',
      dailyMinutes: state.journeyConfig?.dailyMinutes ?? 10,
      unlockAll: true,
      updatedAt: new Date().toISOString(),
    });
    playSound('achievement');
  };

  return (
    <section className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            {state.journeyConfig?.goalLabel ?? 'All 10 Destinations'}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {tx[0] || 'Your 10-Layer Learning World'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            {tx[1] ||
              'Select any layer destination to inspect its chapters, progress, and unlock status—no endless scrolling.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            playSound('click');
            onOpenRoutePlanner();
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer ps-btn-press shrink-0"
        >
          <MapPin className="w-4 h-4 text-emerald-400 dark:text-white" />
          {tx[2] || 'Customize Route'}
        </button>
      </div>

      {/* Main Split World View: Interactive Map Nodes + Focused Destination Panel */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive 10-Layer Destination Board */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-2 gap-3.5">
          {layerStates.map((item, idx) => {
            const theme = getModuleTheme(item.mod.id);
            const selected = item.mod.id === activeLayer.mod.id;
            const statusText =
              item.status === 'completed'
                ? tx[6] || 'Completed'
                : item.status === 'in-progress'
                  ? tx[7] || 'In Progress'
                  : item.status === 'locked'
                    ? tx[9] || 'Locked'
                    : tx[8] || 'Available';

            return (
              <button
                key={item.mod.id}
                type="button"
                onMouseEnter={() => setSelectedId(item.mod.id)}
                onFocus={() => setSelectedId(item.mod.id)}
                onClick={() => {
                  setSelectedId(item.mod.id);
                  if (item.status === 'locked') {
                    playSound('error');
                    return;
                  }
                  triggerIconPortal(
                    getModuleIcon4D(item.mod.id),
                    `Layer ${item.mod.number}: ${item.mod.shortTitle}`,
                    'portalOpen'
                  );
                  navigate(`/modules/${item.mod.id}`);
                }}
                className={`group relative text-left rounded-3xl p-4 sm:p-5 border-2 transition-all cursor-pointer overflow-hidden ps-4d-card ${
                  selected
                    ? 'border-emerald-500 shadow-xl ring-4 ring-emerald-500/15 scale-[1.01]'
                    : item.inRoute
                      ? 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                      : 'border-slate-200/70 dark:border-slate-800 opacity-85 hover:opacity-100'
                } ${
                  item.status === 'locked'
                    ? 'bg-slate-100 dark:bg-slate-900/70'
                    : 'bg-white dark:bg-slate-900'
                }`}
              >
                {/* Top gradient accent strip */}
                <div
                  className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${theme.gradientClass} ${
                    item.inRoute ? 'opacity-100' : 'opacity-40'
                  }`}
                />

                <div className="flex items-start justify-between gap-2 pt-1">
                  <div className="relative">
                    <ModuleIllustration
                      moduleId={item.mod.id}
                      className={`w-12 h-12 sm:w-14 sm:h-14 transition-transform group-hover:scale-105 ${
                        item.status === 'locked' ? 'grayscale opacity-60' : ''
                      }`}
                    />
                    <span
                      className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold text-white shadow-sm ${
                        item.status === 'completed'
                          ? 'bg-emerald-600'
                          : item.status === 'locked'
                            ? 'bg-slate-500'
                            : 'bg-slate-900 dark:bg-emerald-500'
                      }`}
                    >
                      {item.status === 'completed' ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : item.status === 'locked' ? (
                        <Lock className="w-3 h-3" />
                      ) : (
                        item.mod.number
                      )}
                    </span>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.status === 'completed'
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                          : item.status === 'in-progress'
                            ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                            : item.status === 'locked'
                              ? 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                              : 'bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300'
                      }`}
                    >
                      {statusText}
                    </span>
                    {item.isStart && (
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-0.5">
                        <MapPin className="w-2.5 h-2.5" /> Start
                      </span>
                    )}
                    {item.isTarget && (
                      <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 inline-flex items-center gap-0.5">
                        <Flag className="w-2.5 h-2.5" /> {tx[10] || 'Destination'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-3 space-y-1">
                  <p className="text-[10px] font-mono text-slate-400">
                    Layer {item.mod.number} · {item.total} lessons
                  </p>
                  <h3 className="font-display text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug line-clamp-1">
                    {tx[11 + idx] || item.mod.shortTitle}
                  </h3>
                </div>

                {/* Progress micro-bar */}
                <div className="mt-3 space-y-1">
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${theme.gradientClass} ps-concept-bar`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 tabular-nums">
                    <span>{item.done}/{item.total} · {item.pct}%</span>
                    <span className="font-sans font-bold text-emerald-700 dark:text-emerald-400">
                      {item.status === 'locked' ? 'Locked' : 'Open →'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Dedicated Sticky Destination Preview Panel */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl overflow-hidden shadow-2xl border border-white/15 text-white">
          <div className="relative p-6 sm:p-7 space-y-5">
            <AnimatedBackdrop theme={(activeLayer.mod.id as BackdropTheme) || 'welcome'} />

            <div className="relative z-10 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <Icon4D
                    variant={getModuleIcon4D(activeLayer.mod.id)}
                    size={64}
                    orbit
                    soundOnHover
                  />
                  <div>
                    <p className="text-[11px] font-mono text-amber-200 font-semibold">
                      Layer {activeLayer.mod.number} of 10 · {activeTheme.milestoneName}
                    </p>
                    <h3 className="font-display text-2xl font-extrabold leading-tight">
                      {activeLayer.mod.title}
                    </h3>
                  </div>
                </div>
                <ProgressRing
                  percentage={activeLayer.pct}
                  size={60}
                  strokeWidth={6}
                  color="#6ee7b7"
                  trackColor="rgba(255,255,255,0.2)"
                  label={`${activeLayer.pct}%`}
                  labelClassName="text-white text-xs"
                />
              </div>

              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                {activeLayer.mod.description}
              </p>

              {/* Key Outcomes */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                  Inside This Layer
                </p>
                <ul className="space-y-1.5 text-xs text-white/90">
                  {activeLayer.mod.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Preview of Chapters (not a huge list!) */}
              <div className="bg-black/25 backdrop-blur-sm border border-white/15 rounded-2xl p-4 space-y-2">
                <p className="text-[11px] font-semibold text-white/80">
                  {activeLayer.total} lessons grouped into {Math.ceil(activeLayer.total / 4)} bite-sized chapters
                </p>
                <div className="grid grid-cols-1 gap-1.5 text-xs">
                  {activeLessons.slice(0, 3).map((l) => (
                    <Link
                      key={l.id}
                      to={`/feature/${l.id}`}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <span className="truncate font-medium">
                        {l.number}. {l.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 text-emerald-300" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA Actions */}
              {activeLayer.status === 'locked' ? (
                <div className="space-y-2.5">
                  <p className="text-xs text-amber-200 flex items-center gap-2">
                    <Lock className="w-4 h-4 shrink-0" />
                    Guided mode: complete at least 1 lesson in Layer {activeLayer.mod.number - 1} to unlock, or open all layers now.
                  </p>
                  <button
                    type="button"
                    onClick={handleUnlockEarly}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer ps-btn-press"
                  >
                    <Unlock className="w-4 h-4" />
                    {tx[5] || 'Unlock All Layers'}
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    to={`/modules/${activeLayer.mod.id}`}
                    onClick={() => playSound('click')}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 hover:bg-emerald-50 font-bold text-sm shadow-lg transition-all ps-btn-press"
                  >
                    {tx[3] || 'Enter Layer'} {activeLayer.mod.number}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {activeQuiz && (
                    <Link
                      to={`/quizzes?start=${activeQuiz.id}`}
                      onClick={() => playSound('click')}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs sm:text-sm transition-colors"
                    >
                      <Trophy className="w-4 h-4 text-amber-300" />
                      {tx[4] || 'Take Layer Quiz'}
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
