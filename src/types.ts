export type Language = 'en' | 'hi' | 'ta' | 'te';
export type Theme = 'light' | 'dark';
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface OfficialReference {
  label: string;
  authority: string;
  url: string;
}

export interface ModuleInfo {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  featureCount: number;
  audience: string;
  outcomes: string[];
  references: OfficialReference[];
}

export interface FeatureLesson {
  id: string;
  number: number;
  moduleId: string;
  title: string;
  summary: string;
  category: string;
  level: SkillLevel;
  readMinutes: number;
  icon: string;
  overview: string;
  whyItMatters: string;
  example: string;
  steps: string[];
  formula?: string;
  mistakes: string[];
  safetyTip: string;
  keyTakeaways: string[];
  references: OfficialReference[];
  relatedCalculatorId?: CalculatorId;
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  level: SkillLevel;
  scenario?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizPack {
  id: string;
  title: string;
  description: string;
  moduleId?: string;
  level: SkillLevel;
  durationMinutes: number;
  questions: QuizQuestion[];
}

export type CalculatorId =
  | 'budget'
  | 'savings-goal'
  | 'simple-interest'
  | 'compound-interest'
  | 'sip'
  | 'emi'
  | 'loan-eligibility'
  | 'fd'
  | 'rd'
  | 'ppf'
  | 'retirement'
  | 'tax'
  | 'inflation'
  | 'currency'
  | 'salary'
  | 'net-worth';

export interface CalculatorMeta {
  id: CalculatorId;
  title: string;
  shortTitle: string;
  description: string;
  formulaLabel: string;
  formulaNote: string;
  category: 'Planning' | 'Growth' | 'Deposits & Retirement' | 'Loans & Tax';
  icon: string;
}

export interface SimulatorChoice {
  label: string;
  description: string;
  cost: number;
  emergencyImpact: number;
  happinessImpact: number;
  lesson: string;
}

export interface SimulatorEvent {
  id: string;
  month: number;
  title: string;
  description: string;
  choices: SimulatorChoice[];
}

export interface SimulatorProfile {
  id: 'student' | 'professional' | 'family' | 'business';
  title: string;
  subtitle: string;
  monthlyIncome: number;
  startingEmergency: number;
  savingsGoal: number;
  defaultAllocations: {
    essentials: number;
    lifestyle: number;
    savings: number;
    emergency: number;
    debtOrInvest: number;
  };
  events: SimulatorEvent[];
}

export interface SimulatorRun {
  id: string;
  profileId: SimulatorProfile['id'];
  profileTitle: string;
  monthsPlayed: number;
  finalBalance: number;
  finalEmergency: number;
  savingsRate: number;
  goalReached: boolean;
  date: string;
}

export interface FaqItem {
  id: string;
  question: string;
  keywords: string[];
  category: string;
  answer: string;
  tip?: string;
  relatedModuleId?: string;
  relatedFeatureId?: string;
  relatedCalculatorId?: CalculatorId;
}

export interface ModuleScore {
  moduleId: string;
  moduleTitle: string;
  correct: number;
  answered: number;
  total: number;
  percentage: number;
  band: 'Beginner' | 'Developing' | 'Good Progress' | 'Strong Understanding';
}

export interface AssessmentResult {
  date: string;
  mode: 'full' | 'quick';
  answers: Record<string, number | null>;
  overallScore: number;
  totalCorrect: number;
  totalQuestions: number;
  totalSkipped: number;
  timeTakenSeconds?: number;
  moduleScores: ModuleScore[];
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  level: SkillLevel;
  score: number;
  correct: number;
  total: number;
  timeTakenSeconds?: number;
  wrongQuestionIds?: string[];
  date: string;
}

export interface SavedCalculation {
  id: string;
  calculatorId: CalculatorId;
  calculatorTitle: string;
  label: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  summary: string;
  date: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progressText: string;
}

export interface FeedbackItem {
  id: string;
  category: 'feedback' | 'bug' | 'suggestion' | 'contact';
  name: string;
  subject: string;
  message: string;
  status: 'new' | 'reviewed' | 'resolved';
  source: 'cloud' | 'server';
  date: string;
}

export interface LeaderboardEntry {
  userId: string;
  displayName: string;
  overallScore: number;
  completedCount: number;
  streakCount: number;
  updatedAt: string;
}

export interface CustomFaqEntry {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ContentSettings {
  unpublishedLessonIds: string[];
  unpublishedModuleIds: string[];
  customFaqs: CustomFaqEntry[];
  updatedAt?: string;
}

export type AgeGroup = '13-17' | '18-22' | '23-30' | '31-45' | '46+';
export type LifeStage =
  | 'student'
  | 'early-career'
  | 'salaried'
  | 'freelancer'
  | 'family'
  | 'business'
  | 'exploring';
export type ExperienceLevel = 'brand-new' | 'basics' | 'comfortable' | 'confident';
export type IncomeRange =
  | 'prefer-not'
  | 'under-10k'
  | '10k-25k'
  | '25k-60k'
  | '60k-1.2l'
  | 'above-1.2l';
export type SavingHabit = 'regular' | 'sometimes' | 'rarely' | 'not-yet';
export type LoanResponsibility = 'prefer-not' | 'none' | 'education' | 'vehicle-personal' | 'home' | 'family-support';
export type FinancialChallenge =
  | 'overspending'
  | 'no-savings'
  | 'investing-confusion'
  | 'debt-emi'
  | 'fraud-fear'
  | 'tax-planning';
export type DailyLearningMinutes = 5 | 10 | 20 | 30;
export type FinancialGoal =
  | 'save-smarter'
  | 'upi-safety'
  | 'budget-control'
  | 'credit-loans'
  | 'start-investing'
  | 'insurance-cover'
  | 'tax-clarity'
  | 'future-freedom';

export interface AdaptiveModuleResult {
  moduleId: string;
  correct: number;
  total: number;
}

export interface OnboardingProfile {
  ageGroup: AgeGroup;
  lifeStage: LifeStage;
  experience: ExperienceLevel;
  goals: FinancialGoal[];
  monthlyIncomeRange?: IncomeRange;
  savesRegularly?: SavingHabit;
  loanResponsibility?: LoanResponsibility;
  biggestChallenge?: FinancialChallenge;
  dailyMinutes?: DailyLearningMinutes;
  completedAssessment: boolean;
  skippedAssessment: boolean;
  adaptiveScore: number | null;
  adaptiveCorrect: number;
  adaptiveTotal: number;
  adaptiveModuleScores: AdaptiveModuleResult[];
  recommendedOrder: string[];
  completedAt: string;
}

export interface OnboardingDraft {
  step: number;
  name: string;
  language: Language;
  ageGroup: AgeGroup | '';
  lifeStage: LifeStage | '';
  experience: ExperienceLevel | '';
  monthlyIncomeRange: IncomeRange | '';
  savesRegularly: SavingHabit | '';
  loanResponsibility: LoanResponsibility | '';
  biggestChallenge: FinancialChallenge | '';
  dailyMinutes: DailyLearningMinutes;
  goals: FinancialGoal[];
  answers: Array<{
    questionId: string;
    topic: string;
    moduleId: string;
    level: SkillLevel;
    pickedIndex: number;
    correct: boolean;
  }>;
}

export type FontScale = 'normal' | 'large' | 'xl';

export interface ArenaResult {
  id: string;
  mode: 'daily' | 'timed' | 'scenario' | 'topic';
  title: string;
  score: number;
  correct: number;
  total: number;
  xpEarned: number;
  date: string;
}

export interface BudgetSnapshot {
  id: string;
  label: string;
  income: number;
  needs: number;
  wants: number;
  savings: number;
  emergency: number;
  date: string;
}

export interface LifeGoalItem {
  id: string;
  title: string;
  category: 'emergency' | 'education' | 'gadget' | 'vehicle' | 'house' | 'marriage' | 'retirement' | 'custom';
  targetAmount: number;
  currentSaved: number;
  yearsAway: number;
  expectedReturnPct: number;
}

export interface GameProgressRecord {
  bestScore: number;
  plays: number;
  highestLevel: number;
  lastPlayed: string;
}

export interface JourneyConfig {
  startModuleId: string;
  targetModuleId: string;
  goalLabel: string;
  dailyMinutes: DailyLearningMinutes;
  unlockAll: boolean;
  updatedAt: string;
}

export interface AppState {
  theme: Theme;
  language: Language;
  soundEnabled: boolean;
  sfxEnabled: boolean;
  voiceEnabled: boolean;
  fontScale: FontScale;
  reducedMotion: boolean;
  highContrast: boolean;
  leaderboardOptIn: boolean;
  userName: string;
  hasCompletedWelcome: boolean;
  onboardingProfile: OnboardingProfile | null;
  onboardingDraft: OnboardingDraft | null;
  journeyConfig: JourneyConfig | null;
  streakCount: number;
  lastActiveDate: string;
  activeDates: string[];
  lastVisitedFeatureId: string | null;
  recentFeatureIds: string[];
  completedFeatures: string[];
  bookmarkedFeatures: string[];
  lessonNotes: Record<string, string>;
  assessmentResult: AssessmentResult | null;
  assessmentHistory: AssessmentResult[];
  quizAttempts: QuizAttempt[];
  simulatorRuns: SimulatorRun[];
  savedCalculations: SavedCalculation[];
  cityVisited: string[];
  scamCompleted: string[];
  arenaResults: ArenaResult[];
  budgetSnapshots: BudgetSnapshot[];
  plannerGoals: LifeGoalItem[];
  gameScores: Record<string, GameProgressRecord>;
}

export type ExpenseCategory =
  | 'food'
  | 'transport'
  | 'groceries'
  | 'bills'
  | 'shopping'
  | 'health'
  | 'education'
  | 'entertainment'
  | 'rent'
  | 'other';

export type PaymentMethod =
  | 'upi'
  | 'cash'
  | 'card'
  | 'bank_transfer'
  | 'wallet';

export interface ExpenseItem {
  id: string;
  name: string;
  amount: number;
  date: string; // YYYY-MM-DD
  category: ExpenseCategory;
  paymentMethod: PaymentMethod;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseBudgets {
  weekly: number;
  monthly: number;
}
