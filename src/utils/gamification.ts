import type { AppState } from '../types';
import { MODULES } from '../data/modules';
import { FEATURES } from '../data/features';

export interface XpSummary {
  totalXp: number;
  levelNumber: number;
  levelTitle: string;
  levelDescription: string;
  nextLevelXp: number;
  levelProgressPct: number;
  xpToNextLevel: number;
  breakdown: {
    lessons: number;
    quizzes: number;
    assessments: number;
    simulator: number;
    notes: number;
    streak: number;
    modulesCompleted: number;
  };
  completedModuleIds: string[];
  weeklyGoalLessons: number;
  weeklyActiveDays: number;
  weeklyChallenge: {
    title: string;
    description: string;
    progress: number;
    target: number;
    completed: boolean;
    rewardXp: number;
    actionTo: string;
    actionLabel: string;
  };
}

const LEVELS = [
  { level: 1, minXp: 0, title: 'Curious Starter', desc: 'Taking the first confident steps with everyday money.' },
  { level: 2, minXp: 250, title: 'Smart Saver', desc: 'Building daily habits across banking and budgeting.' },
  { level: 3, minXp: 650, title: 'Digital Defender', desc: 'Navigating UPI, cards, and online safety smartly.' },
  { level: 4, minXp: 1200, title: 'Credit & Risk Pilot', desc: 'Balancing loans, insurance protection, and taxes.' },
  { level: 5, minXp: 2000, title: 'Wealth Grower', desc: 'Applying compounding, SIPs, and long-term planning.' },
  { level: 6, minXp: 3200, title: 'Financially Independent', desc: 'Mastering the full 10-module Indian money toolkit.' },
];

function getWeekStartISO(): string {
  const today = new Date();
  const day = today.getDay();
  const diffToMon = day === 0 ? -6 : 1 - day;
  const monday = new Date(today);
  monday.setDate(today.getDate() + diffToMon);
  return `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, '0')}-${String(
    monday.getDate()
  ).padStart(2, '0')}`;
}

export function computeXpSummary(state: AppState): XpSummary {
  const completedSet = new Set(state.completedFeatures);
  const completedModuleIds = MODULES.filter((mod) => {
    const modLessons = FEATURES.filter((f) => f.moduleId === mod.id);
    return modLessons.length > 0 && modLessons.every((f) => completedSet.has(f.id));
  }).map((m) => m.id);

  const lessonsXp = state.completedFeatures.length * 50;
  const quizzesXp = state.quizAttempts.reduce(
    (sum, q) => sum + 40 + (q.score >= 80 ? 25 : q.score >= 60 ? 10 : 0),
    0
  );
  const assessmentsXp =
    (state.onboardingProfile?.completedAssessment ? 80 : 0) +
    (state.assessmentResult ? 120 : 0);
  const simulatorXp = state.simulatorRuns.length * 100;
  const arenaXp = (state.arenaResults ?? []).reduce((sum, r) => sum + (r.xpEarned || 0), 0);
  const cityXp = (state.cityVisited ?? []).length * 40;
  const scamXp = (state.scamCompleted ?? []).length * 60;
  const gamesXp = Object.values(state.gameScores ?? {}).reduce(
    (sum, g) => sum + Math.min(200, Math.round(g.bestScore * 1.2)) + Math.min(5, g.plays) * 15,
    0
  );
  const notesXp = Object.keys(state.lessonNotes).length * 15;
  const streakXp = Math.min(state.streakCount, 30) * 10;
  const modulesCompletedXp = completedModuleIds.length * 150;

  const totalXp =
    lessonsXp +
    quizzesXp +
    assessmentsXp +
    simulatorXp +
    arenaXp +
    cityXp +
    scamXp +
    gamesXp +
    notesXp +
    streakXp +
    modulesCompletedXp;

  let current = LEVELS[0];
  let next = LEVELS[1];
  for (let i = 0; i < LEVELS.length; i++) {
    if (totalXp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] ?? LEVELS[i];
    }
  }

  const isMaxLevel = current.level === LEVELS[LEVELS.length - 1].level;
  const span = Math.max(1, next.minXp - current.minXp);
  const levelProgressPct = isMaxLevel
    ? 100
    : Math.min(100, Math.round(((totalXp - current.minXp) / span) * 100));
  const xpToNextLevel = isMaxLevel ? 0 : Math.max(0, next.minXp - totalXp);

  const weekStart = getWeekStartISO();
  const weeklyActiveDays = state.activeDates.filter((d) => d >= weekStart).length;
  const weeklyGoalLessons = Math.min(5, state.completedFeatures.length > 0 ? Math.min(5, state.completedFeatures.length) : 0);

  // Rotate weekly challenge honestly based on learner progress
  let weeklyChallenge: XpSummary['weeklyChallenge'];
  if (state.completedFeatures.length < 3) {
    weeklyChallenge = {
      title: 'Kickstart Your Streak',
      description: 'Finish 3 practical lessons this week to earn your Smart Saver momentum.',
      progress: Math.min(3, state.completedFeatures.length),
      target: 3,
      completed: state.completedFeatures.length >= 3,
      rewardXp: 150,
      actionTo: '/learn',
      actionLabel: 'Browse Lessons',
    };
  } else if (state.quizAttempts.length < 2) {
    weeklyChallenge = {
      title: 'Test Your Instincts',
      description: 'Complete 2 themed scenario quizzes and review any mistake explanations.',
      progress: Math.min(2, state.quizAttempts.length),
      target: 2,
      completed: state.quizAttempts.length >= 2,
      rewardXp: 130,
      actionTo: '/quizzes',
      actionLabel: 'Open Quizzes',
    };
  } else if (state.simulatorRuns.length < 1) {
    weeklyChallenge = {
      title: 'Run a 6-Month Money Life',
      description: 'Balance income, emergencies, and surprise expenses in the Money Life Simulator.',
      progress: Math.min(1, state.simulatorRuns.length),
      target: 1,
      completed: state.simulatorRuns.length >= 1,
      rewardXp: 100,
      actionTo: '/simulator',
      actionLabel: 'Play Simulator',
    };
  } else {
    weeklyChallenge = {
      title: 'Keep the 5-Day Rhythm',
      description: 'Show up and learn on 5 different days this week to strengthen your money habits.',
      progress: Math.min(5, weeklyActiveDays),
      target: 5,
      completed: weeklyActiveDays >= 5,
      rewardXp: 150,
      actionTo: '/learn',
      actionLabel: 'Continue Learning',
    };
  }

  return {
    totalXp,
    levelNumber: current.level,
    levelTitle: current.title,
    levelDescription: current.desc,
    nextLevelXp: next.minXp,
    levelProgressPct,
    xpToNextLevel,
    breakdown: {
      lessons: lessonsXp,
      quizzes: quizzesXp,
      assessments: assessmentsXp,
      simulator: simulatorXp,
      notes: notesXp,
      streak: streakXp,
      modulesCompleted: modulesCompletedXp,
    },
    completedModuleIds,
    weeklyGoalLessons,
    weeklyActiveDays,
    weeklyChallenge,
  };
}
