import type { AssessmentResult, FeatureLesson, QuizPack } from '../types';
import { FEATURES } from '../data/features';
import { QUIZ_PACKS } from '../data/quizzes';

export interface RecommendationBundle {
  weakModules: { moduleId: string; moduleTitle: string; percentage: number }[];
  strongModules: { moduleId: string; moduleTitle: string; percentage: number }[];
  recommendedLessons: FeatureLesson[];
  recommendedQuizzes: QuizPack[];
  nextStarterLessons: FeatureLesson[];
}

export function buildRecommendations(
  assessment: AssessmentResult | null,
  completedFeatures: string[]
): RecommendationBundle {
  const completedSet = new Set(completedFeatures);

  if (!assessment) {
    const starterIds = [
      'types-of-bank-accounts',
      'what-is-upi',
      '50-30-20-budget-rule',
      'building-emergency-fund',
      'otp-pin-cvv-golden-rule',
      'credit-score-explained',
    ];
    const starters = starterIds
      .map((id) => FEATURES.find((f) => f.id === id))
      .filter((f): f is FeatureLesson => Boolean(f));

    return {
      weakModules: [],
      strongModules: [],
      recommendedLessons: starters,
      recommendedQuizzes: QUIZ_PACKS.slice(0, 3),
      nextStarterLessons: starters.filter((f) => !completedSet.has(f.id)).slice(0, 4),
    };
  }

  const sorted = [...assessment.moduleScores].sort((a, b) => a.percentage - b.percentage);
  const weakModules = sorted
    .filter((m) => m.percentage < 70)
    .slice(0, 4)
    .map(({ moduleId, moduleTitle, percentage }) => ({ moduleId, moduleTitle, percentage }));

  const strongModules = [...assessment.moduleScores]
    .filter((m) => m.percentage >= 80)
    .sort((a, b) => b.percentage - a.percentage)
    .map(({ moduleId, moduleTitle, percentage }) => ({ moduleId, moduleTitle, percentage }));

  const targetIds =
    weakModules.length > 0
      ? weakModules.map((m) => m.moduleId)
      : sorted.slice(0, 2).map((m) => m.moduleId);

  const recommendedLessons: FeatureLesson[] = [];
  for (const modId of targetIds) {
    const pending = FEATURES.filter((f) => f.moduleId === modId && !completedSet.has(f.id)).slice(0, 2);
    recommendedLessons.push(...pending);
  }

  // Fallback if user completed all lessons in weak modules
  if (recommendedLessons.length === 0) {
    recommendedLessons.push(
      ...FEATURES.filter((f) => !completedSet.has(f.id)).slice(0, 6)
    );
  }

  const recommendedQuizzes = QUIZ_PACKS.filter(
    (q) => q.moduleId && targetIds.includes(q.moduleId)
  ).slice(0, 3);

  if (recommendedQuizzes.length === 0) {
    const challenge = QUIZ_PACKS.find((q) => q.id === 'quiz-mastery-challenge');
    if (challenge) recommendedQuizzes.push(challenge);
  }

  return {
    weakModules,
    strongModules,
    recommendedLessons: recommendedLessons.slice(0, 6),
    recommendedQuizzes,
    nextStarterLessons: recommendedLessons.slice(0, 4),
  };
}
