import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Gamepad2,
  Maximize2,
  MessageSquare,
  Minimize2,
  Sparkles,
  Trophy,
  Unlock,
} from 'lucide-react';
import { getModuleById, MODULES } from '../data/modules';
import { getFeaturesByModule } from '../data/features';
import { QUIZ_PACKS } from '../data/quizzes';
import { useApp } from '../context/AppContext';
import { DynamicIcon } from '../utils/icons';
import { getModuleTheme } from '../utils/moduleThemes';
import { ProgressRing } from '../components/BrandMark';
import { ModuleIllustration } from '../components/Illustrations';
import { AnimatedBackdrop, type BackdropTheme } from '../components/AnimatedBackdrop';
import { RobotMascot } from '../components/RobotMascot';
import { CelebrationBurst } from '../components/CelebrationBurst';
import { Icon4D } from '../components/Icon4D';
import { getModuleIcon4D } from '../components/LayerWorldMap';
import { triggerIconPortal } from '../components/IconPortalOverlay';
import { playSound } from '../utils/sound';

const CHAPTER_SIZE = 4;

export function ModuleDetailPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const { state, openChatWithPrompt, contentSettings } = useApp();
  const [chapterIdx, setChapterIdx] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [fullscreen, setFullscreen] = useState(true);

  const mod = moduleId ? getModuleById(moduleId) : undefined;

  useEffect(() => {
    setChapterIdx(0);
    setFullscreen(true);
  }, [moduleId]);

  const features = useMemo(
    () =>
      mod
        ? getFeaturesByModule(mod.id).filter(
            (f) => !contentSettings.unpublishedLessonIds.includes(f.id)
          )
        : [],
    [mod, contentSettings.unpublishedLessonIds]
  );

  const completedSet = useMemo(() => new Set(state.completedFeatures), [state.completedFeatures]);
  const doneCount = features.filter((f) => completedSet.has(f.id)).length;
  const pct = features.length > 0 ? Math.round((doneCount / features.length) * 100) : 0;

  useEffect(() => {
    if (features.length > 0 && doneCount >= features.length) {
      setCelebrate(true);
    }
  }, [doneCount, features.length]);

  if (!mod || contentSettings.unpublishedModuleIds.includes(mod.id)) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold">
          {!mod ? 'Layer not found' : 'Layer temporarily unpublished'}
        </h1>
        <Link to="/learn" className="text-emerald-700 dark:text-emerald-400 font-medium underline">
          Back to World Map
        </Link>
      </div>
    );
  }

  const theme = getModuleTheme(mod.id);
  const moduleQuiz = QUIZ_PACKS.find((q) => q.moduleId === mod.id);
  const modIdx = MODULES.findIndex((m) => m.id === mod.id);
  const prevMod = modIdx > 0 ? MODULES[modIdx - 1] : null;
  const nextMod = modIdx < MODULES.length - 1 ? MODULES[modIdx + 1] : null;

  const chapters = [];
  for (let i = 0; i < features.length; i += CHAPTER_SIZE) {
    const slice = features.slice(i, i + CHAPTER_SIZE);
    const chDone = slice.filter((l) => completedSet.has(l.id)).length;
    chapters.push({
      index: chapters.length,
      title: `Chapter ${chapters.length + 1}`,
      lessons: slice,
      done: chDone,
      total: slice.length,
    });
  }

  const activeChapter = chapters[Math.min(chapterIdx, Math.max(0, chapters.length - 1))];

  const pageContent = (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-40 overflow-y-auto bg-slate-50 dark:bg-slate-950 space-y-8 pb-16 ps-animate-in'
          : 'min-h-[calc(100vh-4rem)] space-y-8 pb-16'
      }
    >
      <CelebrationBurst active={celebrate} onDone={() => setCelebrate(false)} />

      {/* Full-Bleed Animated Layer Cover Artwork */}
      <section className="relative overflow-hidden text-white">
        <AnimatedBackdrop theme={(mod.id as BackdropTheme) || 'welcome'} particles />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/learn"
              onClick={() => {
                setFullscreen(false);
                playSound('linkChime');
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-white bg-black/20 hover:bg-black/30 px-3.5 py-2 rounded-xl border border-white/15 backdrop-blur-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to 10-Layer World Map
            </Link>

            <button
              type="button"
              onClick={() => {
                playSound('click');
                setFullscreen((f) => !f);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white/90 hover:text-white bg-white/15 hover:bg-white/25 px-3.5 py-2 rounded-xl border border-white/20 backdrop-blur-sm cursor-pointer transition-colors"
            >
              {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              {fullscreen ? 'Show Site Header' : 'Full Screen'}
            </button>
          </div>

          <div className="grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 flex flex-col sm:flex-row sm:items-start gap-5">
              <div className="shrink-0">
                <Icon4D
                  variant={getModuleIcon4D(mod.id)}
                  size={88}
                  orbit
                  soundOnHover
                />
              </div>
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-200 font-bold">
                  <span>LAYER {String(mod.number).padStart(2, '0')} OF 10</span>
                  <span>·</span>
                  <span>{theme.milestoneName.toUpperCase()}</span>
                  <span>·</span>
                  <span>{features.length} LESSONS</span>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  {mod.title}
                </h1>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl">
                  {mod.description}
                </p>
              </div>
            </div>

            <div className="md:col-span-4 flex items-center justify-start md:justify-end gap-4">
              <div className="bg-black/25 backdrop-blur-md border border-white/15 rounded-3xl p-4 flex items-center gap-3">
                <ProgressRing
                  percentage={pct}
                  size={74}
                  strokeWidth={7}
                  color="#6ee7b7"
                  trackColor="rgba(255,255,255,0.22)"
                  label={`${pct}%`}
                  sublabel="layer"
                  labelClassName="text-white"
                  sublabelClassName="text-white/75"
                />
                <div className="space-y-1 text-xs">
                  <p className="font-bold text-white">{doneCount}/{features.length} Done</p>
                  <p className="text-white/75">{chapters.length} Chapters</p>
                  {pct === 100 && (
                    <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                      <Unlock className="w-3.5 h-3.5" /> Unlocked Next!
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            {mod.outcomes.map((o, i) => (
              <div
                key={i}
                className="text-xs sm:text-sm bg-black/20 backdrop-blur-sm border border-white/15 rounded-2xl p-3.5 flex items-start gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>{o}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {moduleQuiz && (
              <Link
                to={`/quizzes?start=${moduleQuiz.id}`}
                onClick={() => playSound('click')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-950 font-bold text-sm hover:bg-emerald-50 shadow-lg"
              >
                <Trophy className="w-4 h-4 text-amber-500" />
                Layer Quiz ({moduleQuiz.questions.length} Qs)
              </Link>
            )}
            <Link
              to="/games"
              onClick={() => playSound('click')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm"
            >
              <Gamepad2 className="w-4 h-4 text-amber-300" />
              Practice Games
            </Link>
            <button
              type="button"
              onClick={() =>
                openChatWithPrompt(`Give me a crisp beginner guide for Layer ${mod.number}: ${mod.title} with one Indian ₹ tip.`)
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              Ask AI Guide
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Chaptered Lesson View (Only 3–4 lessons visible per tab!) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {chapters.map((ch) => {
              const active = ch.index === activeChapter?.index;
              const chComplete = ch.done >= ch.total;
              return (
                <button
                  key={ch.title}
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setChapterIdx(ch.index);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border-2 transition-all cursor-pointer ps-btn-press ${
                    active
                      ? `bg-gradient-to-r ${theme.gradientClass} text-white border-transparent shadow-md`
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
                  }`}
                >
                  {chComplete && <CheckCircle2 className="w-4 h-4 text-emerald-300" />}
                  <span>{ch.title}</span>
                  <span className="font-mono text-[11px] opacity-80">
                    {ch.done}/{ch.total}
                  </span>
                </button>
              );
            })}
          </div>
          <RobotMascot mood={pct === 100 ? 'celebrate' : 'happy'} size={54} />
        </div>

        {activeChapter && (
          <div className="grid sm:grid-cols-2 gap-4 ps-animate-in">
            {activeChapter.lessons.map((feat) => {
              const done = completedSet.has(feat.id);
              return (
                <Link
                  key={feat.id}
                  to={`/feature/${feat.id}`}
                  onClick={() => playSound('click')}
                  className={`group rounded-3xl p-6 border-2 flex flex-col justify-between gap-4 ps-card-lift transition-all ${
                    done
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-400 dark:border-emerald-700'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-500'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center font-mono text-xs font-bold ${
                          done
                            ? `bg-gradient-to-br ${theme.gradientClass} text-white`
                            : `${theme.softBgClass} ${theme.textAccentClass}`
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-5 h-5" /> : <DynamicIcon name={feat.icon} className="w-5 h-5" />}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">
                        Lesson #{feat.number} · {feat.readMinutes}m · {feat.level}
                      </span>
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {feat.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {feat.summary}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span>{done ? 'Review Lesson (+50 XP earned)' : 'Enter Lesson Studio'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Chapter Prev / Next controls */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            disabled={chapterIdx <= 0}
            onClick={() => {
              playSound('click');
              setChapterIdx((i) => Math.max(0, i - 1));
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Previous Chapter
          </button>
          <button
            type="button"
            disabled={chapterIdx >= chapters.length - 1}
            onClick={() => {
              playSound('click');
              setChapterIdx((i) => Math.min(chapters.length - 1, i + 1));
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            Next Chapter <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Official References */}
        <section className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Official Authorities
          </h3>
          <div className="flex flex-wrap gap-4 text-xs sm:text-sm">
            {mod.references.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 hover:underline font-medium"
              >
                {ref.label}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </section>

        {/* Adjacent Layer Destination Portals */}
        <nav className="grid sm:grid-cols-2 gap-4 pt-4">
          {prevMod ? (
            <Link
              to={`/modules/${prevMod.id}`}
              onClick={() => triggerIconPortal(getModuleIcon4D(prevMod.id), `Layer ${prevMod.number}: ${prevMod.shortTitle}`, 'portalOpen')}
              className="flex items-center gap-3 p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 hover:ring-2 hover:ring-emerald-500/40 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-slate-500 shrink-0" />
              <ModuleIllustration moduleId={prevMod.id} className="w-10 h-10 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] font-mono text-slate-500">Previous Layer {prevMod.number}</p>
                <p className="font-display text-sm font-bold truncate">{prevMod.title}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextMod && (
            <Link
              to={`/modules/${nextMod.id}`}
              onClick={() => triggerIconPortal(getModuleIcon4D(nextMod.id), `Layer ${nextMod.number}: ${nextMod.shortTitle}`, 'portalOpen')}
              className="flex items-center justify-end gap-3 p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 hover:ring-2 hover:ring-emerald-500/40 transition-all text-right"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-mono text-emerald-600 font-bold">
                  {pct === 100 ? 'Unlocked Next Layer' : 'Next Layer'} {nextMod.number}
                </p>
                <p className="font-display text-sm font-bold truncate">{nextMod.title}</p>
              </div>
              <ModuleIllustration moduleId={nextMod.id} className="w-10 h-10 shrink-0" />
              <ArrowRight className="w-5 h-5 text-emerald-600 shrink-0" />
            </Link>
          )}
        </nav>
      </div>
    </div>
  );

  if (fullscreen && typeof document !== 'undefined') {
    return createPortal(pageContent, document.body);
  }
  return pageContent;
}
