import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Flame, Play, Trophy, XCircle, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ASSESSMENT_QUESTIONS } from '../data/assessment';
import { MODULES } from '../data/modules';
import { RobotMascot } from '../components/RobotMascot';
import { CelebrationBurst } from '../components/CelebrationBurst';
import { playSound } from '../utils/sound';
import type { ArenaResult } from '../types';

type ArenaMode = 'daily' | 'timed' | 'scenario' | 'topic';

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  let s = seed;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function ChallengeArenaPage() {
  const { state, addArenaResult } = useApp();
  const [mode, setMode] = useState<ArenaMode | null>(null);
  const [topicId, setTopicId] = useState(MODULES[0].id);
  const [questions, setQuestions] = useState<typeof ASSESSMENT_QUESTIONS>([]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [finished, setFinished] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const daySeed = useMemo(() => {
    const d = new Date();
    return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  }, []);

  useEffect(() => {
    if (!mode || mode !== 'timed' || finished) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, finished]);

  const startArena = (nextMode: ArenaMode) => {
    playSound('click');
    let pool = ASSESSMENT_QUESTIONS;
    if (nextMode === 'daily') {
      pool = seededShuffle(ASSESSMENT_QUESTIONS, daySeed).slice(0, 5);
    } else if (nextMode === 'timed') {
      pool = seededShuffle(ASSESSMENT_QUESTIONS, Date.now() % 100000).slice(0, 10);
      setTimeLeft(60);
    } else if (nextMode === 'scenario') {
      const scenarioOnly = ASSESSMENT_QUESTIONS.filter((q) => Boolean(q.scenario));
      pool = seededShuffle(scenarioOnly.length >= 5 ? scenarioOnly : ASSESSMENT_QUESTIONS, Date.now() % 100000).slice(0, 5);
    } else {
      const filtered = ASSESSMENT_QUESTIONS.filter((q) => q.moduleId === topicId);
      pool = filtered.slice(0, 5);
    }
    setQuestions(pool);
    setQIdx(0);
    setPicked(null);
    setCorrect(0);
    setFinished(false);
    setMode(nextMode);
  };

  const finishArena = (finalCorrect: number, total: number, currentMode: ArenaMode) => {
    setFinished(true);
    const score = total > 0 ? Math.round((finalCorrect / total) * 100) : 0;
    const xpEarned = 25 + finalCorrect * 15 + (score >= 80 ? 30 : 0);
    const titleMap: Record<ArenaMode, string> = {
      daily: 'Daily 5-Q Challenge',
      timed: '60-Second Speed Blitz',
      scenario: 'Scenario Showdown',
      topic: `Topic: ${MODULES.find((m) => m.id === topicId)?.shortTitle ?? 'Module'}`,
    };
    const res: ArenaResult = {
      id: `arena-${Date.now()}`,
      mode: currentMode,
      title: titleMap[currentMode],
      score,
      correct: finalCorrect,
      total,
      xpEarned,
      date: new Date().toISOString(),
    };
    addArenaResult(res);
    if (score >= 60) {
      playSound('achievement');
      setCelebrate(true);
      window.setTimeout(() => setCelebrate(false), 2600);
    } else {
      playSound('notify');
    }
  };

  const answer = (idx: number) => {
    if (picked !== null || !mode) return;
    setPicked(idx);
    const isRight = idx === questions[qIdx].correctIndex;
    const nextCorrect = isRight ? correct + 1 : correct;
    if (isRight) {
      playSound('success');
      setCorrect(nextCorrect);
    } else {
      playSound('error');
    }

    window.setTimeout(() => {
      if (qIdx + 1 >= questions.length) {
        finishArena(nextCorrect, questions.length, mode);
      } else {
        setQIdx((i) => i + 1);
        setPicked(null);
      }
    }, 950);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <CelebrationBurst active={celebrate} />

      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <RobotMascot mood={finished ? 'celebrate' : mode ? 'thinking' : 'happy'} size={66} />
          <div>
            <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              Financial Challenge Arena · {state.arenaResults.length} battles completed
            </p>
            <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              Test Your Speed &amp; Instincts
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Compete against yourself in daily challenges, timed sprints &amp; scenario duels.
            </p>
          </div>
        </div>
        <Link to="/labs" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline self-start">
          ← All Labs
        </Link>
      </header>

      {!mode && (
        <div className="grid sm:grid-cols-2 gap-5">
          {[
            { id: 'daily' as ArenaMode, title: 'Daily 5-Q Challenge', desc: 'Fresh set of 5 questions seeded to today’s date. Build your streak!', icon: Flame, color: 'from-amber-500 to-orange-500' },
            { id: 'timed' as ArenaMode, title: '60-Second Speed Blitz', desc: 'Answer as many of 10 quick questions as you can before the clock hits zero.', icon: Clock, color: 'from-rose-600 to-pink-500' },
            { id: 'scenario' as ArenaMode, title: 'Scenario Showdown', desc: 'Real-world Indian money dilemmas requiring smart judgment.', icon: Zap, color: 'from-indigo-600 to-purple-500' },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between gap-5 ps-card-lift">
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${c.color} text-white flex items-center justify-center shadow-md`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-xl font-bold">{c.title}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{c.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => startArena(c.id)}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold"
                >
                  <Play className="w-4 h-4 fill-current" /> Start Challenge
                </button>
              </div>
            );
          })}

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between gap-5 ps-card-lift">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md">
                <Trophy className="w-6 h-6" />
              </div>
              <h2 className="font-display text-xl font-bold">Topic-Wise Challenge</h2>
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                aria-label="Choose challenge topic"
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              >
                {MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    Module {m.number}: {m.shortTitle}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => startArena('topic')}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold"
            >
              <Play className="w-4 h-4 fill-current" /> Start Topic Duel
            </button>
          </div>
        </div>
      )}

      {mode && !finished && questions[qIdx] && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-lg ps-pop-in">
          <div className="flex items-center justify-between text-xs font-mono">
            <span>Question {qIdx + 1} / {questions.length} · Score: {correct}</span>
            {mode === 'timed' && (
              <span className={`font-bold ${timeLeft <= 15 ? 'text-rose-600 animate-pulse' : 'text-amber-600'}`}>
                ⏱ {timeLeft}s left
              </span>
            )}
          </div>
          <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all" style={{ width: `${((qIdx + 1) / questions.length) * 100}%` }} />
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold leading-snug">{questions[qIdx].question}</h2>
          <div className="space-y-2.5">
            {questions[qIdx].options.map((opt, idx) => {
              const isPicked = picked === idx;
              const isRight = idx === questions[qIdx].correctIndex;
              let cls = 'border-slate-200 dark:border-slate-700 hover:border-emerald-500';
              if (picked !== null) {
                if (isRight) cls = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100';
                else if (isPicked) cls = 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 ps-shake';
                else cls = 'opacity-50 border-slate-200 dark:border-slate-800';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => answer(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between gap-2 transition-all ${cls}`}
                >
                  <span>{opt}</span>
                  {picked !== null && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                  {picked !== null && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {mode && finished && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center space-y-5 shadow-lg ps-pop-in">
          <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
          <h2 className="font-display text-3xl font-extrabold">Challenge Complete!</h2>
          <p className="text-lg font-mono font-bold text-emerald-700 dark:text-emerald-400">
            {correct} / {questions.length} correct ({questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0}%)
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startArena(mode)}
              className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold"
            >
              Play Again
            </button>
            <button
              type="button"
              onClick={() => { setMode(null); setFinished(false); }}
              className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold"
            >
              Choose Another Mode
            </button>
          </div>
        </section>
      )}

      {state.arenaResults.length > 0 && !mode && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-3">
          <h3 className="font-display text-base font-bold">Recent Arena History</h3>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
            {state.arenaResults.slice(0, 6).map((r) => (
              <li key={r.id} className="py-2.5 flex items-center justify-between gap-3">
                <span className="font-medium">{r.title}</span>
                <span className="font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                  {r.score}% · +{r.xpEarned} XP
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
