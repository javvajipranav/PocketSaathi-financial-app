import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, MessageSquare, Sparkles, Target } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { buildPersonalizedRoadmap } from '../utils/roadmap';
import { computeXpSummary } from '../utils/gamification';
import { RobotMascot } from '../components/RobotMascot';
import { playSound } from '../utils/sound';

export function AiMentorPage() {
  const { state, displayName, openChatWithPrompt } = useApp();
  const xp = useMemo(() => computeXpSummary(state), [state]);
  const roadmap = useMemo(
    () => buildPersonalizedRoadmap(state.onboardingProfile, state.assessmentResult, state.completedFeatures),
    [state.onboardingProfile, state.assessmentResult, state.completedFeatures]
  );

  const avgQuizScore =
    state.quizAttempts.length > 0
      ? Math.round(state.quizAttempts.reduce((s, q) => s + q.score, 0) / state.quizAttempts.length)
      : null;

  const mentorPrompts = [
    `Analyze my weak areas (${roadmap.weakAreas.map((w) => w.shortTitle).join(', ') || 'getting started'}) and suggest a simple 7-day learning plan.`,
    `I'm at Level ${xp.levelNumber} (${xp.levelTitle}) with ${state.completedFeatures.length}/95 lessons done. What should I master next?`,
    `Explain one practical Indian ₹ tip for my goal right now.`,
    `Quiz me with 1 beginner-friendly scenario question based on my profile.`,
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <section className="ps-hero-mesh text-white rounded-3xl p-6 sm:p-10 flex flex-col sm:flex-row items-center gap-6 shadow-xl">
        <RobotMascot mood="happy" size={96} />
        <div className="space-y-2.5 flex-1">
          <p className="text-xs font-semibold text-emerald-300 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            AI Personal Mentor · Adaptive Coaching
          </p>
          <h1 className="font-display text-3xl font-extrabold">
            Namaste {displayName}, here is your study diagnosis
          </h1>
          <p className="text-sm text-slate-200 leading-relaxed">
            Level {xp.levelNumber} ({xp.levelTitle}) · {state.completedFeatures.length}/95 lessons ·{' '}
            {avgQuizScore !== null ? `${avgQuizScore}% avg quiz score` : 'Take a quiz to unlock score coaching'}
          </p>
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold inline-flex items-center gap-2">
            <Target className="w-5 h-5 text-amber-500" /> Focus Areas Detected
          </h2>
          {roadmap.weakAreas.length > 0 ? (
            <ul className="space-y-2 text-sm">
              {roadmap.weakAreas.map((w) => (
                <li key={w.id}>
                  <Link
                    to={`/modules/${w.id}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 font-medium hover:border-amber-400 transition-colors"
                  >
                    <span>{w.title}</span>
                    <ArrowRight className="w-4 h-4 text-amber-600 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-500">
              Complete the quick check or a quiz so PocketSaathi can pinpoint your exact weak areas.
            </p>
          )}
          <div className="pt-2">
            <Link to="/assessment" className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
              Update knowledge diagnosis →
            </Link>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold inline-flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600" /> Recommended Next Modules
          </h2>
          <div className="space-y-2.5">
            {roadmap.recommendedStartingModules.slice(0, 3).map((m) => (
              <Link
                key={m.id}
                to={`/modules/${m.id}`}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-emerald-50 dark:hover:bg-emerald-950/35 transition-colors"
              >
                <div>
                  <p className="text-sm font-bold">{m.shortTitle}</p>
                  <p className="text-xs text-slate-500">Module {m.number} · {m.featureCount} lessons</p>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-600" />
              </Link>
            ))}
          </div>
        </section>
      </div>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold inline-flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-emerald-600" /> Ask Your Live AI Mentor
        </h2>
        <p className="text-xs text-slate-500">
          Each button opens PocketSaathi AI with your live learning context and supports voice input + text-to-speech playback.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {mentorPrompts.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                playSound('click');
                openChatWithPrompt(p);
              }}
              className="text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 text-sm font-medium transition-all"
            >
              {p}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
