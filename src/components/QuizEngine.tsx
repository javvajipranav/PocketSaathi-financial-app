import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight, SkipForward, RotateCcw, Clock } from 'lucide-react';
import type { QuizQuestion } from '../types';
import { getModuleById } from '../data/modules';
import { useApp } from '../context/AppContext';
import { getModuleTheme } from '../utils/moduleThemes';
import { playSound } from '../utils/sound';
import { useTranslatedList } from '../lib/translator';

interface QuizEngineProps {
  title: string;
  questions: QuizQuestion[];
  onComplete: (answers: Record<string, number | null>, timeTakenSeconds: number) => void;
  onExit?: () => void;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function QuizEngine({ title, questions, onComplete, onExit }: QuizEngineProps) {
  const { state, openChatWithPrompt } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const current = questions[currentIndex];
  const mod = getModuleById(current.moduleId);
  const theme = getModuleTheme(current.moduleId);
  const progress = Math.round(((currentIndex + (revealed ? 1 : 0)) / questions.length) * 100);

  const qTexts = [current.question, current.explanation, ...current.options];
  const { items: qTranslated } = useTranslatedList(qTexts, state.language);

  const handleSelect = (idx: number) => {
    if (revealed) return;
    setSelectedOption(idx);
    setRevealed(true);
    setAnswers((prev) => ({ ...prev, [current.id]: idx }));
    playSound(idx === current.correctIndex ? 'success' : 'error');
  };

  const handleSkip = () => {
    const nextAnswers = { ...answers, [current.id]: null };
    setAnswers(nextAnswers);
    if (currentIndex + 1 >= questions.length) {
      onComplete(nextAnswers, elapsed);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setRevealed(false);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      onComplete(answers, elapsed);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setRevealed(false);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers({});
    setSelectedOption(null);
    setRevealed(false);
    setElapsed(0);
  };

  const isCorrect = revealed && selectedOption === current.correctIndex;
  const answeredCorrect = questions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {title} · {mod?.title ?? 'General'} · {current.level}
          </p>
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
            Question {currentIndex + 1} of {questions.length} · {answeredCorrect} correct so far
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-medium">
          <span className="inline-flex items-center gap-1 font-mono text-slate-600 dark:text-slate-300 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            {formatTimer(elapsed)}
          </span>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart
          </button>
          {onExit && (
            <button
              type="button"
              onClick={onExit}
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
            >
              Exit
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
        <div
          className={`h-full bg-gradient-to-r ${theme.gradientClass} transition-transform duration-300 origin-left`}
          style={{ transform: `scaleX(${Math.max(0.03, progress / 100)})` }}
        />
      </div>

      {/* Compact status dot strip */}
      <div className="flex flex-wrap gap-1 mb-6" aria-label="Question progress overview">
        {questions.slice(0, 50).map((q, idx) => {
          const ans = answers[q.id];
          let color = 'bg-slate-200 dark:bg-slate-700';
          if (idx === currentIndex) color = 'bg-slate-900 dark:bg-white scale-125';
          else if (ans === null) color = 'bg-amber-400';
          else if (ans === q.correctIndex) color = 'bg-emerald-500';
          else if (typeof ans === 'number') color = 'bg-rose-500';
          return (
            <span
              key={q.id}
              className={`h-1.5 w-3 rounded-full transition-transform ${color}`}
              title={`Question ${idx + 1}`}
            />
          );
        })}
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm ps-animate-in">
        {current.scenario && (
          <p className={`text-sm ${theme.softBgClass} text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 rounded-xl px-4 py-3 mb-5 leading-relaxed`}>
            {current.scenario}
          </p>
        )}

        <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug mb-6">
          {qTranslated[0] || current.question}
        </h3>

        <div className="space-y-3">
          {current.options.map((opt, idx) => {
            const isPicked = selectedOption === idx;
            const isRightAnswer = idx === current.correctIndex;

            let optionClasses =
              'border-slate-200 dark:border-slate-700 hover:border-emerald-600/70 dark:hover:border-emerald-500/60 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200';
            if (revealed) {
              if (isRightAnswer) {
                optionClasses =
                  'border-emerald-600 dark:border-emerald-400 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
              } else if (isPicked && !isRightAnswer) {
                optionClasses =
                  'border-rose-500 dark:border-rose-400 bg-rose-50/80 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
              } else {
                optionClasses =
                  'border-slate-200/70 dark:border-slate-800 opacity-60 text-slate-600 dark:text-slate-400';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={revealed}
                onClick={() => handleSelect(idx)}
                className={`w-full flex items-start justify-between gap-3 text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base transition-all ${optionClasses}`}
              >
                <span className="leading-relaxed">
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 mr-2.5">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  {qTranslated[idx + 2] || opt}
                </span>
                {revealed && isRightAnswer && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                )}
                {revealed && isPicked && !isRightAnswer && (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {revealed && (
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <span className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                    Correct answer
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <span className="text-sm font-bold text-rose-700 dark:text-rose-300">
                    Not quite — here is the explanation
                  </span>
                </>
              )}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {qTranslated[1] || current.explanation}
            </p>
            <button
              type="button"
              onClick={() =>
                openChatWithPrompt(
                  `Explain this quiz question simply with an everyday Indian example: "${current.question}"`
                )
              }
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Ask PocketSaathi AI Assistant to explain further →
            </button>
          </div>
        )}

        <div className="mt-7 flex items-center justify-between gap-4">
          {!revealed ? (
            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <SkipForward className="w-4 h-4" />
              Skip
            </button>
          ) : (
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {progress}% complete
            </span>
          )}

          {revealed && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              {currentIndex + 1 >= questions.length ? 'View Results' : 'Next Question'}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
