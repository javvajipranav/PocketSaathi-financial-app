import type {
  AssessmentResult,
  FinancialGoal,
  ModuleInfo,
  OnboardingProfile,
  SkillLevel,
} from '../types';
import { MODULES } from '../data/modules';
import { FEATURES } from '../data/features';
import { QUIZ_PACKS } from '../data/quizzes';

export interface JourneyStage {
  stageNumber: number;
  title: string;
  subtitle: string;
  moduleIds: string[];
  priorityScore: number; // lower = recommended earlier
  focusReason: string;
  completionPct: number;
  completedLessons: number;
  totalLessons: number;
  recommendedModuleId: string;
  status: 'completed' | 'active' | 'upcoming';
}

export interface PersonalizedRoadmap {
  knowledgeLevel: SkillLevel | 'Ready to Start';
  summaryLine: string;
  strongAreas: ModuleInfo[];
  weakAreas: ModuleInfo[];
  recommendedStartingModules: ModuleInfo[];
  stages: JourneyStage[];
  weeklyGoalText: string;
  dailyRecommendation: {
    lessonId: string;
    lessonTitle: string;
    lessonNumber: number;
    moduleTitle: string;
    readMinutes: number;
    reason: string;
  };
  recommendedQuizzes: Array<{
    id: string;
    title: string;
    moduleId?: string;
    reason: string;
  }>;
  milestones: Array<{
    label: string;
    targetText: string;
    achieved: boolean;
  }>;
}

const GOAL_TO_MODULES: Record<FinancialGoal, string[]> = {
  'save-smarter': ['saving-budgeting', 'banking-basics'],
  'upi-safety': ['digital-payments', 'fraud-safety'],
  'budget-control': ['saving-budgeting', 'business-retirement'],
  'credit-loans': ['loans-credit', 'banking-basics'],
  'start-investing': ['investing-foundations', 'mutual-funds-markets'],
  'insurance-cover': ['insurance-protection', 'business-retirement'],
  'tax-clarity': ['taxes-compliance', 'investing-foundations'],
  'future-freedom': ['business-retirement', 'investing-foundations', 'mutual-funds-markets'],
};

const BASE_STAGES: Array<{
  stageNumber: number;
  title: string;
  subtitle: string;
  moduleIds: string[];
  defaultReason: string;
}> = [
  {
    stageNumber: 1,
    title: 'Understand Money',
    subtitle: 'Bank accounts, passbooks, KYC, interest basics, and deposit safety.',
    moduleIds: ['banking-basics'],
    defaultReason: 'Strong banking habits make every later money step safer.',
  },
  {
    stageNumber: 2,
    title: 'Manage Money',
    subtitle: 'Monthly budgets, emergency reserves, and healthy borrowing.',
    moduleIds: ['saving-budgeting', 'loans-credit'],
    defaultReason: 'Control monthly cash flow before locking money into long-term goals.',
  },
  {
    stageNumber: 3,
    title: 'Digital Financial Skills',
    subtitle: 'UPI, QR payments, NEFT/IMPS/RTGS, AutoPay mandates, and disputes.',
    moduleIds: ['digital-payments'],
    defaultReason: 'Fast, mistake-free everyday payments save time and fees.',
  },
  {
    stageNumber: 4,
    title: 'Protect Your Money',
    subtitle: 'Scam defense, 1930 cyber safety, term life, and health insurance.',
    moduleIds: ['fraud-safety', 'insurance-protection'],
    defaultReason: 'A single scam or medical shock can wipe out years of saving.',
  },
  {
    stageNumber: 5,
    title: 'Grow Your Money',
    subtitle: 'Compounding, PPF, mutual funds, SIPs, index funds, and tax rules.',
    moduleIds: ['investing-foundations', 'mutual-funds-markets', 'taxes-compliance'],
    defaultReason: 'Beat inflation steadily while keeping taxes clean and legal.',
  },
  {
    stageNumber: 6,
    title: 'Become Financially Independent',
    subtitle: 'Small-business cash flow, NPS/EPF retirement, wills, and milestones.',
    moduleIds: ['business-retirement'],
    defaultReason: 'Turn good habits into long-term calm and family readiness.',
  },
];

export function buildPersonalizedRoadmap(
  profile: OnboardingProfile | null,
  assessmentResult: AssessmentResult | null,
  completedFeatures: string[]
): PersonalizedRoadmap {
  const completedSet = new Set(completedFeatures);
  const accuracyByModule = new Map<string, number>();

  // Combine full 50-Q assessment (preferred) or onboarding adaptive check
  if (assessmentResult && assessmentResult.moduleScores.length > 0) {
    for (const ms of assessmentResult.moduleScores) {
      accuracyByModule.set(ms.moduleId, ms.percentage);
    }
  } else if (profile?.adaptiveModuleScores?.length) {
    for (const item of profile.adaptiveModuleScores) {
      if (item.total > 0) {
        accuracyByModule.set(item.moduleId, Math.round((item.correct / item.total) * 100));
      }
    }
  }

  const goalBoost = new Set<string>();
  for (const g of profile?.goals ?? []) {
    for (const modId of GOAL_TO_MODULES[g] ?? []) {
      goalBoost.add(modId);
    }
  }

  const scoreForLevel =
    assessmentResult?.overallScore ?? profile?.adaptiveScore ?? null;

  let knowledgeLevel: PersonalizedRoadmap['knowledgeLevel'] = 'Ready to Start';
  if (scoreForLevel !== null) {
    if (scoreForLevel >= 78) knowledgeLevel = 'Advanced';
    else if (scoreForLevel >= 48) knowledgeLevel = 'Intermediate';
    else knowledgeLevel = 'Beginner';
  } else if (profile?.experience === 'confident') {
    knowledgeLevel = 'Advanced';
  } else if (profile?.experience === 'comfortable') {
    knowledgeLevel = 'Intermediate';
  } else if (profile?.experience === 'brand-new' || profile?.experience === 'basics') {
    knowledgeLevel = 'Beginner';
  }

  // Classify strong vs weak areas honestly from actual scores
  const strongAreas: ModuleInfo[] = [];
  const weakAreas: ModuleInfo[] = [];

  for (const mod of MODULES) {
    const pct = accuracyByModule.get(mod.id);
    if (pct === undefined) continue;
    if (pct >= 75) strongAreas.push(mod);
    else if (pct < 60) weakAreas.push(mod);
  }

  // Compute recommended starting module priority
  const rankedModules = [...MODULES]
    .map((mod) => {
      const acc = accuracyByModule.get(mod.id);
      let priority = mod.number * 2; // gentle natural order
      if (acc !== undefined && acc === 0) priority -= 14;
      else if (acc !== undefined && acc < 60) priority -= 10;
      else if (acc !== undefined && acc >= 80) priority += 8;
      if (goalBoost.has(mod.id)) priority -= 7;
      // Life stage hints
      if (profile?.lifeStage === 'student' && (mod.id === 'banking-basics' || mod.id === 'digital-payments')) {
        priority -= 4;
      }
      if (profile?.lifeStage === 'salaried' && (mod.id === 'taxes-compliance' || mod.id === 'mutual-funds-markets')) {
        priority -= 5;
      }
      if (profile?.lifeStage === 'business' && (mod.id === 'business-retirement' || mod.id === 'taxes-compliance')) {
        priority -= 6;
      }
      if (profile?.lifeStage === 'freelancer' && (mod.id === 'taxes-compliance' || mod.id === 'saving-budgeting' || mod.id === 'business-retirement')) {
        priority -= 5;
      }
      if (profile?.lifeStage === 'family' && (mod.id === 'insurance-protection' || mod.id === 'saving-budgeting')) {
        priority -= 5;
      }
      if (profile?.biggestChallenge === 'fraud-fear' && mod.id === 'fraud-safety') priority -= 6;
      if (profile?.biggestChallenge === 'debt-emi' && mod.id === 'loans-credit') priority -= 6;
      if (profile?.biggestChallenge === 'tax-planning' && mod.id === 'taxes-compliance') priority -= 6;
      if (profile?.biggestChallenge === 'investing-confusion' && (mod.id === 'investing-foundations' || mod.id === 'mutual-funds-markets')) priority -= 5;
      if ((profile?.biggestChallenge === 'overspending' || profile?.biggestChallenge === 'no-savings') && mod.id === 'saving-budgeting') priority -= 6;
      return { mod, priority };
    })
    .sort((a, b) => a.priority - b.priority);

  const recommendedStartingModules = rankedModules.slice(0, 3).map((x) => x.mod);

  // Build and personalize the 6 Journey Stages sequence
  const stagesRaw: JourneyStage[] = BASE_STAGES.map((stage) => {
    const stageLessons = FEATURES.filter((f) => stage.moduleIds.includes(f.moduleId));
    const completedLessons = stageLessons.filter((f) => completedSet.has(f.id)).length;
    const totalLessons = stageLessons.length;
    const completionPct =
      totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

    const moduleWeak = stage.moduleIds.some((id) => {
      const acc = accuracyByModule.get(id);
      return acc !== undefined && acc < 60;
    });
    const moduleGoalMatch = stage.moduleIds.some((id) => goalBoost.has(id));
    const moduleStrong = stage.moduleIds.every((id) => {
      const acc = accuracyByModule.get(id);
      return acc !== undefined && acc >= 80;
    });

    let priorityScore = stage.stageNumber * 10;
    let focusReason = stage.defaultReason;

    if (moduleWeak) {
      priorityScore -= 28;
      focusReason = 'Prioritized first because your check highlighted growth opportunities here.';
    } else if (moduleGoalMatch) {
      priorityScore -= 16;
      focusReason = 'Moved up to match the personal financial goals you selected.';
    } else if (moduleStrong) {
      priorityScore += 18;
      focusReason = 'You already show strong instincts here—revisit anytime for a quick refresh.';
    }

    const recommendedModuleId =
      stage.moduleIds.find((id) => {
        const ls = FEATURES.filter((f) => f.moduleId === id);
        return ls.some((l) => !completedSet.has(l.id));
      }) ?? stage.moduleIds[0];

    const status: JourneyStage['status'] =
      completionPct === 100 && totalLessons > 0 ? 'completed' : 'upcoming';

    return {
      stageNumber: stage.stageNumber,
      title: stage.title,
      subtitle: stage.subtitle,
      moduleIds: stage.moduleIds,
      priorityScore,
      focusReason,
      completionPct,
      completedLessons,
      totalLessons,
      recommendedModuleId,
      status,
    };
  });

  // Sort by personalized priority while preserving Stage 1-6 labels clearly
  const orderedStages = [...stagesRaw].sort((a, b) => a.priorityScore - b.priorityScore);
  const firstOpen = orderedStages.find((s) => s.status !== 'completed');
  if (firstOpen) {
    firstOpen.status = 'active';
  }

  // Pick daily recommendation lesson from top priority incomplete module
  const topModule =
    rankedModules.find(({ mod }) =>
      FEATURES.some((f) => f.moduleId === mod.id && !completedSet.has(f.id))
    )?.mod ?? MODULES[0];
  const dailyLesson =
    FEATURES.find((f) => f.moduleId === topModule.id && !completedSet.has(f.id)) ?? FEATURES[0];

  const dailyMins = profile?.dailyMinutes ?? 10;
  const lessonsPerWeek = dailyMins >= 30 ? 7 : dailyMins >= 20 ? 5 : dailyMins >= 10 ? 4 : 3;
  const weeklyGoalText =
    knowledgeLevel === 'Advanced'
      ? `${dailyMins} min/day: Complete ${lessonsPerWeek} focused lessons, 1 tax or mutual fund quiz, and compare a calculator scenario.`
      : knowledgeLevel === 'Intermediate'
        ? `${dailyMins} min/day: Complete ${lessonsPerWeek} lessons across your priority stage and run 1 Money Life Simulator scenario.`
        : `${dailyMins} min/day: Complete ${lessonsPerWeek} bite-sized lessons and finish 1 beginner scenario quiz.`;

  // Quiz recommendations matched to weak/starting modules
  const recommendedQuizzes = recommendedStartingModules
    .map((mod) => {
      const pack = QUIZ_PACKS.find((q) => q.moduleId === mod.id);
      if (!pack) return null;
      const acc = accuracyByModule.get(mod.id);
      return {
        id: pack.id,
        title: pack.title,
        moduleId: mod.id,
        reason:
          acc !== undefined && acc < 60
            ? `Targeted practice to strengthen ${mod.shortTitle}`
            : `Great next check for your ${mod.shortTitle} track`,
      };
    })
    .filter((q): q is NonNullable<typeof q> => q !== null);

  const summaryLine =
    scoreForLevel !== null
      ? `Based on your ${scoreForLevel}% check and selected goals, we prioritized ${recommendedStartingModules
          .slice(0, 2)
          .map((m) => m.shortTitle)
          .join(' & ')} first.`
      : profile?.goals?.length
        ? `Your roadmap is tailored to your goals with ${recommendedStartingModules
            .slice(0, 2)
            .map((m) => m.shortTitle)
            .join(' & ')} up front.`
        : 'Follow the balanced 6-stage path below, or take the quick assessment anytime to personalize the order.';

  return {
    knowledgeLevel,
    summaryLine,
    strongAreas: strongAreas.slice(0, 3),
    weakAreas: weakAreas.slice(0, 3),
    recommendedStartingModules,
    stages: orderedStages,
    weeklyGoalText,
    dailyRecommendation: {
      lessonId: dailyLesson.id,
      lessonTitle: dailyLesson.title,
      lessonNumber: dailyLesson.number,
      moduleTitle: topModule.shortTitle,
      readMinutes: dailyLesson.readMinutes,
      reason:
        accuracyByModule.get(topModule.id) !== undefined &&
        (accuracyByModule.get(topModule.id) ?? 100) < 60
          ? `Recommended to close a knowledge gap in ${topModule.shortTitle}`
          : goalBoost.has(topModule.id)
            ? `Matches your goal inside ${topModule.shortTitle}`
            : `Next step in your personalized ${topModule.shortTitle} track`,
    },
    recommendedQuizzes,
    milestones: [
      {
        label: 'Personal Baseline Set',
        targetText: 'Finish onboarding or assessment',
        achieved: Boolean(profile?.completedAssessment || assessmentResult),
      },
      {
        label: 'First Stage Momentum',
        targetText: 'Complete 5 lessons',
        achieved: completedFeatures.length >= 5,
      },
      {
        label: 'Practical Safety Check',
        targetText: 'Finish 2 quizzes or simulator',
        achieved: completedFeatures.length >= 10,
      },
      {
        label: 'Full Curriculum Explorer',
        targetText: 'Complete 48+ lessons',
        achieved: completedFeatures.length >= 48,
      },
    ],
  };
}
