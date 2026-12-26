import type { AppState, BadgeItem } from '../types';
import { MODULES } from '../data/modules';
import { FEATURES } from '../data/features';

export function computeBadges(state: AppState): BadgeItem[] {
  const completedCount = state.completedFeatures.length;
  const completedSet = new Set(state.completedFeatures);
  const bookmarksCount = state.bookmarkedFeatures.length;
  const quizCount = state.quizAttempts.length;
  const simCount = state.simulatorRuns.length;
  const notesCount = Object.keys(state.lessonNotes ?? {}).length;
  const assessment = state.assessmentResult;
  const modulesCompleted = MODULES.filter((m) => {
    const ls = FEATURES.filter((f) => f.moduleId === m.id);
    return ls.length > 0 && ls.every((l) => completedSet.has(l.id));
  }).length;

  return [
    {
      id: 'first-lesson',
      title: 'First Step',
      description: 'Complete your first PocketSaathi lesson.',
      unlocked: completedCount >= 1,
      progressText: `${Math.min(completedCount, 1)}/1 lesson`,
    },
    {
      id: 'roadmap-ready',
      title: 'Pathfinder',
      description: 'Personalize your learning roadmap via onboarding.',
      unlocked: Boolean(state.onboardingProfile?.completedAssessment || assessment),
      progressText:
        state.onboardingProfile?.completedAssessment || assessment ? 'Personalized' : 'Take check',
    },
    {
      id: 'ten-lessons',
      title: 'Steady Learner',
      description: 'Complete 10 lessons across the curriculum.',
      unlocked: completedCount >= 10,
      progressText: `${Math.min(completedCount, 10)}/10 lessons`,
    },
    {
      id: 'module-champion',
      title: 'Module Finisher',
      description: 'Finish every lesson inside any 1 complete module.',
      unlocked: modulesCompleted >= 1,
      progressText: `${Math.min(modulesCompleted, 1)}/1 module`,
    },
    {
      id: 'assessment-taker',
      title: 'Self-Aware Saver',
      description: 'Complete the full financial knowledge assessment.',
      unlocked: assessment !== null,
      progressText: assessment ? `${assessment.overallScore}% score` : 'Not started',
    },
    {
      id: 'strong-score',
      title: 'Money Wise',
      description: 'Score 75%+ on the assessment or any quiz.',
      unlocked:
        (assessment?.overallScore ?? 0) >= 75 ||
        state.quizAttempts.some((q) => q.score >= 75),
      progressText:
        (assessment?.overallScore ?? 0) >= 75 || state.quizAttempts.some((q) => q.score >= 75)
          ? 'Achieved'
          : 'Aim for 75%+',
    },
    {
      id: 'quiz-explorer',
      title: 'Quiz Challenger',
      description: 'Finish 3 themed scenario quizzes.',
      unlocked: quizCount >= 3,
      progressText: `${Math.min(quizCount, 3)}/3 quizzes`,
    },
    {
      id: 'simulator-finisher',
      title: 'Cashflow Pilot',
      description: 'Complete a multi-month Money Life Simulator run.',
      unlocked: simCount >= 1,
      progressText: `${Math.min(simCount, 1)}/1 run`,
    },
    {
      id: 'note-keeper',
      title: 'Smart Note-Taker',
      description: 'Write personal study notes on 3 lessons.',
      unlocked: notesCount >= 3,
      progressText: `${Math.min(notesCount, 3)}/3 notes`,
    },
    {
      id: 'streak-three',
      title: 'Habit Keeper',
      description: 'Keep a 3-day learning streak going.',
      unlocked: state.streakCount >= 3,
      progressText: `${Math.min(state.streakCount, 3)}/3 days`,
    },
    {
      id: 'bookmark-curator',
      title: 'Study Curator',
      description: 'Bookmark 5 lessons for quick reference.',
      unlocked: bookmarksCount >= 5,
      progressText: `${Math.min(bookmarksCount, 5)}/5 saved`,
    },
    {
      id: 'halfway-hero',
      title: 'Halfway Mastery',
      description: 'Complete 48 of the 95 financial lessons.',
      unlocked: completedCount >= 48,
      progressText: `${Math.min(completedCount, 48)}/48 lessons`,
    },
  ];
}
