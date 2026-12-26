import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  Info,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { FINANCIAL_GAMES, type FinancialGameSpec } from '../data/financialGames';
import { useApp } from '../context/AppContext';
import { AnimatedBackdrop } from '../components/AnimatedBackdrop';
import { RobotMascot } from '../components/RobotMascot';
import { CelebrationBurst } from '../components/CelebrationBurst';
import {
  ARCADE_GAMES,
  ArcadeIcon,
  BudgetBalanceGame,
  CoinCatcherGame,
  RupeeRocketGame,
  ScamShieldGame,
  type ArcadeGameId,
} from '../components/ArcadeMiniGames';
import { DynamicIcon } from '../utils/icons';
import { playSound } from '../utils/sound';

export function FinancialGamesPage() {
  const { state, recordGameResult } = useApp();
  const [modeTab, setModeTab] = useState<'arcade' | 'strategy'>('arcade');
  const [activeArcadeId, setActiveArcadeId] = useState<ArcadeGameId | null>(null);
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const activeArcade = useMemo(
    () => ARCADE_GAMES.find((g) => g.id === activeArcadeId),
    [activeArcadeId]
  );

  const activeGame: FinancialGameSpec | undefined = useMemo(
    () => FINANCIAL_GAMES.find((g) => g.id === activeGameId),
    [activeGameId]
  );

  const totalPlayedGames = Object.keys(state.gameScores ?? {}).length;
  const totalBestScore = Object.values(state.gameScores ?? {}).reduce((s, g) => s + g.bestScore, 0);

  const startGame = (id: string) => {
    playSound('click');
    setActiveGameId(id);
    setRoundIdx(0);
    setPickedIdx(null);
    setScore(0);
    setFinished(false);
    setCelebrate(false);
  };

  const exitGame = () => {
    playSound('click');
    setActiveGameId(null);
    setFinished(false);
    setPickedIdx(null);
  };

  const handlePick = (choiceIdx: number) => {
    if (!activeGame || pickedIdx !== null) return;
    const round = activeGame.rounds[roundIdx];
    const choice = round.choices[choiceIdx];
    setPickedIdx(choiceIdx);
    setScore((prev) => prev + choice.points);
    if (choice.isBest) {
      playSound('coin');
    } else {
      playSound('error');
    }
  };

  const handleNextRound = () => {
    if (!activeGame) return;
    if (roundIdx + 1 >= activeGame.rounds.length) {
      setFinished(true);
      setCelebrate(true);
      recordGameResult(activeGame.id, score, activeGame.rounds.length);
      playSound('levelUp');
    } else {
      playSound('click');
      setRoundIdx((i) => i + 1);
      setPickedIdx(null);
    }
  };

  if (activeArcade) {
    const rec = state.gameScores?.[activeArcade.id];
    const handleComplete = (finalScore: number, levelReached: number) => {
      recordGameResult(activeArcade.id, finalScore, levelReached);
      setCelebrate(true);
    };

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
        <CelebrationBurst active={celebrate} onDone={() => setCelebrate(false)} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playSound('click');
              setActiveArcadeId(null);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Arcade Hub
          </button>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800">
            Live Action Game · Controls: {activeArcade.controls}
          </span>
        </div>

        <div className="space-y-1">
          <h1 className="font-brand text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <span className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeArcade.accent} text-white flex items-center justify-center shadow-md`}>
              <ArcadeIcon icon={activeArcade.icon} className="w-5 h-5" />
            </span>
            {activeArcade.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {activeArcade.tagline}
          </p>
        </div>

        {activeArcade.id === 'arcade-coin-catcher' && (
          <CoinCatcherGame onComplete={handleComplete} bestScore={rec?.bestScore} />
        )}
        {activeArcade.id === 'arcade-rupee-rocket' && (
          <RupeeRocketGame onComplete={handleComplete} bestScore={rec?.bestScore} />
        )}
        {activeArcade.id === 'arcade-scam-shield' && (
          <ScamShieldGame onComplete={handleComplete} bestScore={rec?.bestScore} />
        )}
        {activeArcade.id === 'arcade-budget-balance' && (
          <BudgetBalanceGame onComplete={handleComplete} bestScore={rec?.bestScore} />
        )}
      </div>
    );
  }

  if (activeGame) {
    const maxScore = activeGame.rounds.reduce(
      (sum, r) => sum + Math.max(...r.choices.map((c) => c.points)),
      0
    );
    const round = activeGame.rounds[roundIdx];
    const chosenChoice = pickedIdx !== null ? round?.choices[pickedIdx] : null;
    const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <CelebrationBurst active={celebrate} onDone={() => setCelebrate(false)} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={exitGame}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All 12 Games
          </button>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-800">
            Educational Simulation · Fictional Money Only
          </span>
        </div>

        <section className="relative rounded-3xl overflow-hidden text-white p-6 sm:p-8 shadow-xl">
          <AnimatedBackdrop theme="games" />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-amber-300 inline-flex items-center gap-1.5">
                <Gamepad2 className="w-3.5 h-3.5" />
                Game #{activeGame.number} of 12 · Reward up to +{activeGame.rewardXp} XP
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
                {activeGame.title}
              </h1>
              <p className="text-xs sm:text-sm text-white/85 max-w-xl">
                {activeGame.instructions}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <RobotMascot
                mood={
                  finished
                    ? pct >= 70
                      ? 'celebrate'
                      : 'happy'
                    : chosenChoice
                      ? chosenChoice.isBest
                        ? 'happy'
                        : 'alert'
                      : 'thinking'
                }
                size={76}
              />
              <div className="bg-black/25 backdrop-blur rounded-2xl px-4 py-2.5 text-center border border-white/15">
                <p className="text-[11px] text-white/70">Score</p>
                <p className="font-mono text-xl font-extrabold tabular-nums">{score}</p>
              </div>
            </div>
          </div>
        </section>

        {!finished && round ? (
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-emerald-700 dark:text-emerald-400">
                Level {round.level} of {activeGame.rounds.length}
              </span>
              {round.contextAmount && (
                <span className="font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold">
                  {round.contextAmount}
                </span>
              )}
            </div>

            <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 ps-concept-bar"
                style={{ width: `${Math.round(((roundIdx + (pickedIdx !== null ? 1 : 0)) / activeGame.rounds.length) * 100)}%` }}
              />
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {round.prompt}
            </h2>

            <div className="grid gap-3">
              {round.choices.map((c, idx) => {
                const picked = pickedIdx === idx;
                let style =
                  'border-slate-200 dark:border-slate-700 hover:border-emerald-500 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/25';
                if (pickedIdx !== null) {
                  if (c.isBest) {
                    style =
                      'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                  } else if (picked) {
                    style =
                      'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 ps-shake';
                  } else {
                    style = 'border-slate-200 dark:border-slate-800 opacity-55';
                  }
                }
                return (
                  <button
                    key={c.label}
                    type="button"
                    disabled={pickedIdx !== null}
                    onClick={() => handlePick(idx)}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-3 cursor-pointer disabled:cursor-default ps-btn-press ${style}`}
                  >
                    {pickedIdx !== null && c.isBest && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {pickedIdx !== null && picked && !c.isBest && (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="font-bold text-sm sm:text-base">{c.label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {c.detail}
                      </p>
                    </div>
                    {pickedIdx !== null && (
                      <span className="font-mono text-xs font-bold shrink-0">
                        +{c.points} pts
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {chosenChoice && (
              <div className="space-y-4 pt-2 ps-pop-in">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    {chosenChoice.feedback}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {chosenChoice.explanation}
                  </p>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextRound}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold cursor-pointer ps-btn-press"
                  >
                    {roundIdx + 1 >= activeGame.rounds.length ? 'Finish & Collect Reward' : 'Next Level'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </section>
        ) : (
          <section className="bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 rounded-3xl p-8 text-center space-y-5 shadow-md ps-pop-in">
            <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
            <div className="space-y-1.5">
              <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
                {pct >= 80 ? 'Financial Master!' : pct >= 50 ? 'Strong Progress!' : 'Great First Run!'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                You scored <strong>{score} / {maxScore}</strong> ({pct}%) in{' '}
                <strong>{activeGame.title}</strong>. Score saved to your local progress and XP!
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => startGame(activeGame.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Replay Game
              </button>
              {activeGame.companionRoute && (
                <Link
                  to={activeGame.companionRoute}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-emerald-500 text-sm font-semibold"
                >
                  {activeGame.companionLabel} →
                </Link>
              )}
              <button
                type="button"
                onClick={exitGame}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
              >
                Choose Another Game
              </button>
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <section className="relative rounded-3xl overflow-hidden text-white p-6 sm:p-10 shadow-xl">
        <AnimatedBackdrop theme="games" particles />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold text-amber-300 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              PocketSaathi Arcade · 4 Live Action Games + 12 Strategy Games
            </p>
            <h1 className="font-brand text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Learn Indian Money Habits by Playing
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Play real-time animated arcade games with sound, combos &amp; physics—or dive into 12 classic fictional ₹ strategy simulations with instant XP rewards.
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs font-mono">
              <span className="px-3 py-1.5 rounded-xl bg-white/15 border border-white/20">
                {totalPlayedGames} / 16 games played
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white/15 border border-white/20">
                {totalBestScore} cumulative best pts
              </span>
            </div>
          </div>
          <RobotMascot mood="celebrate" size={112} />
        </div>
      </section>

      {/* 2-Tab Hub Switcher */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => {
            playSound('click');
            setModeTab('arcade');
          }}
          className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ps-btn-press ${
            modeTab === 'arcade'
              ? 'bg-emerald-700 text-white shadow-lg'
              : 'bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
          }`}
        >
          Live Animated Arcade (4 Games)
        </button>
        <button
          type="button"
          onClick={() => {
            playSound('click');
            setModeTab('strategy');
          }}
          className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ps-btn-press ${
            modeTab === 'strategy'
              ? 'bg-emerald-700 text-white shadow-lg'
              : 'bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
          }`}
        >
          Strategy Scenarios (12 Classic Games)
        </button>
      </div>

      {modeTab === 'arcade' ? (
        <section className="grid sm:grid-cols-2 gap-5 ps-4d-perspective">
          {ARCADE_GAMES.map((game) => {
            const record = state.gameScores?.[game.id];
            return (
              <article
                key={game.id}
                className="group relative overflow-hidden bg-slate-950 text-white border border-white/15 hover:border-emerald-400/70 rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xl ps-4d-card"
              >
                <div
                  aria-hidden="true"
                  className={`absolute -top-12 -right-12 w-44 h-44 rounded-full bg-gradient-to-br ${game.accent} opacity-35 blur-2xl group-hover:opacity-55 transition-opacity`}
                />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`ps-4d-float-z w-14 h-14 rounded-2xl bg-gradient-to-br ${game.accent} text-white flex items-center justify-center shadow-xl`}
                    >
                      <ArcadeIcon icon={game.icon} className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-mono text-amber-300 bg-white/10 px-2.5 py-1 rounded-full border border-white/15">
                      {record ? `Best: ${record.bestScore} pts` : `+${game.rewardXp} XP`}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="font-brand text-xl sm:text-2xl font-extrabold">
                      {game.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {game.tagline}
                    </p>
                  </div>
                  <p className="text-[11px] font-mono text-emerald-300">
                    Controls: {game.controls}
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      playSound('levelUp');
                      setActiveArcadeId(game.id);
                    }}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r ${game.accent} text-white text-xs font-extrabold shadow-lg cursor-pointer ps-btn-press`}
                  >
                    <Gamepad2 className="w-4 h-4" />
                    {record ? 'Play Again' : 'Play Live Game'}
                  </button>
                  <span className="text-[11px] font-mono text-white/60">60fps Animated</span>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <>
          <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Educational Simulation Notice:</strong> All budgets, investments, loans, and emergencies inside these 12 games use fictional money to teach principles safely. They are not real financial products or investment advice.
            </span>
          </div>

          <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 ps-4d-perspective">
        {FINANCIAL_GAMES.map((game) => {
          const record = state.gameScores?.[game.id];
          return (
            <article
              key={game.id}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 rounded-3xl p-6 flex flex-col justify-between gap-5 ps-card-lift hover:shadow-lg"
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${game.accent} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}
                  >
                    <DynamicIcon name={game.icon} className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {record ? `Best: ${record.bestScore} pts` : `#${String(game.number).padStart(2, '0')} · 3 Levels`}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {game.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {game.tagline}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => startGame(game.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors cursor-pointer ps-btn-press"
                >
                  <Gamepad2 className="w-3.5 h-3.5" />
                  {record ? 'Replay' : 'Play Now'}
                </button>
                {game.companionRoute && (
                  <Link
                    to={game.companionRoute}
                    className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                  >
                    Deep Lab →
                  </Link>
                )}
              </div>
            </article>
          );
        })}
          </section>
        </>
      )}
    </div>
  );
}
