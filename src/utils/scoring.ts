import type { AssessmentResult, ModuleScore, QuizQuestion } from '../types';
import { MODULES } from '../data/modules';

export function getScoreBand(percentage: number): ModuleScore['band'] {
  if (percentage < 40) return 'Beginner';
  if (percentage < 60) return 'Developing';
  if (percentage < 80) return 'Good Progress';
  return 'Strong Understanding';
}

export function getBandColorClasses(band: ModuleScore['band']): string {
  switch (band) {
    case 'Strong Understanding':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'Good Progress':
      return 'text-sky-700 dark:text-sky-400';
    case 'Developing':
      return 'text-amber-700 dark:text-amber-400';
    default:
      return 'text-rose-700 dark:text-rose-400';
  }
}

export function calculateAssessmentResult(
  questions: QuizQuestion[],
  answers: Record<string, number | null>,
  mode: 'full' | 'quick'
): AssessmentResult {
  const byModule: Record<string, { correct: number; answered: number; total: number }> = {};

  for (const mod of MODULES) {
    byModule[mod.id] = { correct: 0, answered: 0, total: 0 };
  }

  let totalCorrect = 0;
  let totalSkipped = 0;

  for (const q of questions) {
    const bucket = byModule[q.moduleId] ?? { correct: 0, answered: 0, total: 0 };
    bucket.total += 1;
    const ans = answers[q.id];
    if (ans === null || ans === undefined) {
      totalSkipped += 1;
    } else {
      bucket.answered += 1;
      if (ans === q.correctIndex) {
        bucket.correct += 1;
        totalCorrect += 1;
      }
    }
    byModule[q.moduleId] = bucket;
  }

  const moduleScores: ModuleScore[] = MODULES.filter((m) => (byModule[m.id]?.total ?? 0) > 0).map(
    (m) => {
      const b = byModule[m.id];
      const pct = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
      return {
        moduleId: m.id,
        moduleTitle: m.title,
        correct: b.correct,
        answered: b.answered,
        total: b.total,
        percentage: pct,
        band: getScoreBand(pct),
      };
    }
  );

  const overallScore =
    questions.length > 0 ? Math.round((totalCorrect / questions.length) * 100) : 0;

  return {
    date: new Date().toISOString(),
    mode,
    answers,
    overallScore,
    totalCorrect,
    totalQuestions: questions.length,
    totalSkipped,
    moduleScores,
  };
}
