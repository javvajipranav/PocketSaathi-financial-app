import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calculator,
  CheckCircle2,
  Compass,
  Gamepad2,
  Globe,
  GraduationCap,
  LogIn,
  ShieldCheck,
  Target,
  UserCheck,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RobotMascot } from './RobotMascot';
import { Icon4D } from './Icon4D';
import { triggerIconPortal } from './IconPortalOverlay';
import { AnimatedBackdrop } from './AnimatedBackdrop';
import { ModuleIllustration } from './Illustrations';
import { CelebrationBurst } from './CelebrationBurst';
import { I18N, LANGUAGE_LABELS } from '../data/i18n';
import {
  ADAPTIVE_TOPIC_ORDER,
  computeNextAdaptiveLevel,
  pickAdaptiveQuestion,
} from '../data/adaptiveAssessment';
import { buildPersonalizedRoadmap } from '../utils/roadmap';
import { playSound } from '../utils/sound';
import type {
  AgeGroup,
  DailyLearningMinutes,
  ExperienceLevel,
  FinancialChallenge,
  FinancialGoal,
  IncomeRange,
  Language,
  LifeStage,
  LoanResponsibility,
  OnboardingDraft,
  OnboardingProfile,
  SavingHabit,
} from '../types';

const AGE_GROUPS: Array<{ id: AgeGroup; label: string; hint: string }> = [
  { id: '13-17', label: '13–17', hint: 'School & pocket money' },
  { id: '18-22', label: '18–22', hint: 'College & first UPI' },
  { id: '23-30', label: '23–30', hint: 'First job & early goals' },
  { id: '31-45', label: '31–45', hint: 'Family, loans & growth' },
  { id: '46+', label: '46+', hint: 'Protection & retirement' },
];

const LIFE_STAGES: Array<{ id: LifeStage; label: string; desc: string }> = [
  { id: 'student', label: 'Student', desc: 'Allowances, fees & first account' },
  { id: 'early-career', label: 'Early Career / Intern', desc: 'Stipends or first salary' },
  { id: 'salaried', label: 'Salaried Employee', desc: 'Payslips, tax & SIPs' },
  { id: 'freelancer', label: 'Freelancer', desc: 'Variable income & invoicing' },
  { id: 'business', label: 'Business Owner', desc: 'Cash flow, credit & GST' },
  { id: 'family', label: 'Household / Family', desc: 'Budgets, insurance & goals' },
  { id: 'exploring', label: 'Exploring / Unemployed', desc: 'Building confidence calmly' },
];

const INCOME_RANGES: Array<{ id: IncomeRange; label: string }> = [
  { id: 'prefer-not', label: 'Prefer not to say' },
  { id: 'under-10k', label: 'Under ₹10,000 / mo' },
  { id: '10k-25k', label: '₹10,000 – ₹25,000 / mo' },
  { id: '25k-60k', label: '₹25,000 – ₹60,000 / mo' },
  { id: '60k-1.2l', label: '₹60,000 – ₹1.2L / mo' },
  { id: 'above-1.2l', label: 'Above ₹1.2L / mo' },
];

const EXPERIENCES: Array<{ id: ExperienceLevel; label: string; desc: string }> = [
  { id: 'brand-new', label: 'Beginner', desc: 'Start from the very basics' },
  { id: 'basics', label: 'Know the Basics', desc: 'Use UPI/banking, want habits' },
  { id: 'comfortable', label: 'Intermediate', desc: 'Ready for investing & tax' },
  { id: 'confident', label: 'Advanced', desc: 'Sharpen credit & markets' },
];

const SAVING_HABITS: Array<{ id: SavingHabit; label: string }> = [
  { id: 'regular', label: 'Yes, every month' },
  { id: 'sometimes', label: 'Sometimes' },
  { id: 'rarely', label: 'Rarely' },
  { id: 'not-yet', label: 'Not yet' },
];

const LOAN_OPTIONS: Array<{ id: LoanResponsibility; label: string }> = [
  { id: 'prefer-not', label: 'Prefer not to say' },
  { id: 'none', label: 'No loans right now' },
  { id: 'education', label: 'Education loan' },
  { id: 'vehicle-personal', label: 'Vehicle or personal loan' },
  { id: 'home', label: 'Home loan' },
  { id: 'family-support', label: 'Supporting family expenses' },
];

const CHALLENGES: Array<{ id: FinancialChallenge; label: string }> = [
  { id: 'overspending', label: 'Controlling impulse spending' },
  { id: 'no-savings', label: 'Struggling to save consistently' },
  { id: 'investing-confusion', label: 'Confusion about investing & SIPs' },
  { id: 'debt-emi', label: 'Managing EMIs or credit cards' },
  { id: 'fraud-fear', label: 'Fear of UPI & online scams' },
  { id: 'tax-planning', label: 'Understanding income tax rules' },
];

const DAILY_MINUTES: Array<{ id: DailyLearningMinutes; label: string; hint: string }> = [
  { id: 5, label: '5 min / day', hint: 'Quick habit' },
  { id: 10, label: '10 min / day', hint: 'Recommended' },
  { id: 20, label: '20 min / day', hint: 'Steady growth' },
  { id: 30, label: '30 min / day', hint: 'Deep mastery' },
];

const GOAL_OPTIONS: Array<{ id: FinancialGoal; label: string; moduleId: string }> = [
  { id: 'save-smarter', label: 'Save Smarter & Buffer', moduleId: 'saving-budgeting' },
  { id: 'upi-safety', label: 'Master UPI & Scam Safety', moduleId: 'fraud-safety' },
  { id: 'budget-control', label: 'Control Monthly Budget', moduleId: 'saving-budgeting' },
  { id: 'credit-loans', label: 'Credit Score & Loans', moduleId: 'loans-credit' },
  { id: 'start-investing', label: 'Start Investing & SIPs', moduleId: 'mutual-funds-markets' },
  { id: 'insurance-cover', label: 'Protect with Insurance', moduleId: 'insurance-protection' },
  { id: 'tax-clarity', label: 'Clarity on Income Tax', moduleId: 'taxes-compliance' },
  { id: 'future-freedom', label: 'Long-Term Freedom', moduleId: 'business-retirement' },
];

export function WelcomeScreen() {
  const {
    state,
    completeWelcome,
    saveOnboardingDraft,
    completeOnboarding,
    signInWithGoogle,
    setAuthModalOpen,
    stayLoggedIn,
    setStayLoggedIn,
    setSoundEnabled,
    toggleSound,
    setLanguage,
    authError,
    authNotice,
  } = useApp();

  const initialDraft: OnboardingDraft = {
    step: state.onboardingDraft?.step ?? 1,
    name: state.onboardingDraft?.name ?? state.userName ?? '',
    language: state.onboardingDraft?.language ?? state.language ?? 'en',
    ageGroup: state.onboardingDraft?.ageGroup ?? '',
    lifeStage: state.onboardingDraft?.lifeStage ?? '',
    experience: state.onboardingDraft?.experience ?? '',
    monthlyIncomeRange: state.onboardingDraft?.monthlyIncomeRange ?? '',
    savesRegularly: state.onboardingDraft?.savesRegularly ?? '',
    loanResponsibility: state.onboardingDraft?.loanResponsibility ?? '',
    biggestChallenge: state.onboardingDraft?.biggestChallenge ?? '',
    dailyMinutes: state.onboardingDraft?.dailyMinutes ?? 10,
    goals: state.onboardingDraft?.goals ?? [],
    answers: state.onboardingDraft?.answers ?? [],
  };

  const [draft, setDraft] = useState<OnboardingDraft>(initialDraft);
  const [entryPhase, setEntryPhase] = useState<'brand' | 'language' | 'access' | 'onboarding'>(
    state.onboardingDraft && state.onboardingDraft.step > 1 ? 'onboarding' : 'brand'
  );
  const [soundMutedByUser, setSoundMutedByUser] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [celebrate, setCelebrate] = useState(false);

  const tLocal = I18N[draft.language] ?? I18N.en;

  const playStepSound = (effect: 'click' | 'coin' | 'success' | 'levelUp' | 'robot' | 'achievement' | 'notify') => {
    if (!soundMutedByUser) {
      playSound(effect, !state.soundEnabled);
    }
  };

  const persistDraft = (next: OnboardingDraft) => {
    setDraft(next);
    saveOnboardingDraft(next);
  };

  const handleEnterFromBrand = () => {
    if (!soundMutedByUser && !state.soundEnabled) {
      setSoundEnabled(true);
    }
    triggerIconPortal('crest', 'PocketSaathi', 'portalOpen');
    setCelebrate(true);
    window.setTimeout(() => setCelebrate(false), 900);
    setEntryPhase('language');
  };

  const handleLanguagePick = (lang: Language) => {
    playStepSound('coin');
    setLanguage(lang);
    persistDraft({ ...draft, language: lang });
  };

  const handleSoundToggle = () => {
    if (state.soundEnabled) {
      setSoundMutedByUser(true);
      toggleSound();
    } else {
      setSoundMutedByUser(false);
      toggleSound();
      playSound('notify', true);
    }
  };

  const questionIndex = draft.answers.length;
  const currentTopicKey = ADAPTIVE_TOPIC_ORDER[Math.min(questionIndex, ADAPTIVE_TOPIC_ORDER.length - 1)];
  const runningCorrect = draft.answers.filter((a) => a.correct).length;
  const currentAdaptiveLevel = computeNextAdaptiveLevel(
    draft.experience || 'brand-new',
    runningCorrect,
    questionIndex
  );

  const currentQuestion = useMemo(
    () => pickAdaptiveQuestion(currentTopicKey, currentAdaptiveLevel),
    [currentTopicKey, currentAdaptiveLevel]
  );

  const handleSkipAll = () => {
    playStepSound('achievement');
    completeWelcome(draft.name.trim() || 'Learner');
  };

  const handleToggleGoal = (goal: FinancialGoal) => {
    playSound('click');
    const exists = draft.goals.includes(goal);
    const nextGoals = exists
      ? draft.goals.filter((g) => g !== goal)
      : [...draft.goals, goal];
    persistDraft({ ...draft, goals: nextGoals });
  };

  const buildProfileFromDraft = (skippedAssessment: boolean): OnboardingProfile => {
    const map = new Map<string, { correct: number; total: number }>();
    for (const ans of draft.answers) {
      const prev = map.get(ans.moduleId) ?? { correct: 0, total: 0 };
      map.set(ans.moduleId, {
        correct: prev.correct + (ans.correct ? 1 : 0),
        total: prev.total + 1,
      });
    }
    const adaptiveModuleScores = Array.from(map.entries()).map(([moduleId, counts]) => ({
      moduleId,
      correct: counts.correct,
      total: counts.total,
    }));
    const correct = draft.answers.filter((a) => a.correct).length;
    const total = draft.answers.length;
    const adaptiveScore = !skippedAssessment && total > 0 ? Math.round((correct / total) * 100) : null;

    const baseProfile: OnboardingProfile = {
      ageGroup: (draft.ageGroup || '18-22') as AgeGroup,
      lifeStage: (draft.lifeStage || 'student') as LifeStage,
      experience: (draft.experience || 'brand-new') as ExperienceLevel,
      monthlyIncomeRange: (draft.monthlyIncomeRange || 'prefer-not') as IncomeRange,
      savesRegularly: (draft.savesRegularly || 'sometimes') as SavingHabit,
      loanResponsibility: (draft.loanResponsibility || 'prefer-not') as LoanResponsibility,
      biggestChallenge: (draft.biggestChallenge || 'no-savings') as FinancialChallenge,
      dailyMinutes: draft.dailyMinutes || 10,
      goals: draft.goals.length > 0 ? draft.goals : ['save-smarter', 'upi-safety'],
      completedAssessment: !skippedAssessment && total > 0,
      skippedAssessment,
      adaptiveScore,
      adaptiveCorrect: correct,
      adaptiveTotal: total,
      adaptiveModuleScores,
      recommendedOrder: [],
      completedAt: new Date().toISOString(),
    };

    const previewRoadmap = buildPersonalizedRoadmap(baseProfile, null, state.completedFeatures);
    baseProfile.recommendedOrder = previewRoadmap.stages.flatMap((s) => s.moduleIds);
    return baseProfile;
  };

  const handleConfirmAnswer = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === currentQuestion.correctIndex) {
      playSound('success');
    } else {
      playSound('error');
    }
  };

  const handleNextQuestion = () => {
    if (selectedOpt === null) return;
    const isCorrect = selectedOpt === currentQuestion.correctIndex;
    const nextAnswers = [
      ...draft.answers,
      {
        questionId: currentQuestion.id,
        topic: currentQuestion.topic,
        moduleId: currentQuestion.moduleId,
        level: currentQuestion.level,
        pickedIndex: selectedOpt,
        correct: isCorrect,
      },
    ];
    setSelectedOpt(null);

    if (nextAnswers.length >= ADAPTIVE_TOPIC_ORDER.length) {
      persistDraft({ ...draft, step: 6, answers: nextAnswers });
      setCelebrate(true);
      playSound('achievement');
    } else {
      persistDraft({ ...draft, step: 5, answers: nextAnswers });
    }
  };

  const handleFinish = (skippedAssessment = false) => {
    playSound('achievement');
    const profile = buildProfileFromDraft(skippedAssessment);
    completeOnboarding(draft.name.trim() || 'Learner', draft.language, profile);
  };

  const previewProfile = useMemo(
    () => buildProfileFromDraft(draft.answers.length === 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [draft, state.completedFeatures]
  );
  const previewRoadmap = useMemo(
    () => buildPersonalizedRoadmap(previewProfile, null, state.completedFeatures),
    [previewProfile, state.completedFeatures]
  );

  const stepLabels = ['Welcome', 'About You', 'Habits', 'Goals', 'Quick Check', 'Roadmap'];
  const progressPct = Math.round(((draft.step - 1) / (stepLabels.length - 1)) * 100);

  return (
    <div className="relative min-h-screen text-white flex flex-col overflow-hidden">
      <AnimatedBackdrop theme="welcome" particles />
      <CelebrationBurst active={celebrate} onDone={() => setCelebrate(false)} />

      {/* Top minimal chrome */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            if (!soundMutedByUser && !state.soundEnabled) setSoundEnabled(true);
            triggerIconPortal('crest', 'PocketSaathi', 'portalOpen');
          }}
          className="flex items-center gap-2.5 cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-300"
          aria-label="Open PocketSaathi icon"
        >
          <Icon4D variant="crest" size={38} orbit={false} soundOnHover />
          <span className="font-brand text-lg font-extrabold tracking-tight text-white">
            PocketSaathi
          </span>
        </button>

        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            onClick={handleSoundToggle}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/90 transition-colors cursor-pointer"
            aria-label={state.soundEnabled ? tLocal.soundOn : tLocal.soundOff}
          >
            {state.soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-300" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{state.soundEnabled ? tLocal.soundOn : tLocal.soundOff}</span>
          </button>

          {entryPhase !== 'brand' && (
            <button
              type="button"
              onClick={handleSkipAll}
              className="text-white/75 hover:text-white underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              {tLocal.skip}
            </button>
          )}
        </div>
      </div>

      {/* Entry stepper indicators (Brand → Language → Access) */}
      {entryPhase !== 'onboarding' && (
        <div className="relative z-10 flex items-center justify-center gap-2 pt-1 pb-2 text-[11px] font-medium text-white/70">
          {([
            ['brand', '01 Welcome'],
            ['language', '02 Language'],
            ['access', '03 Sign In / Guest'],
          ] as const).map(([phaseId, label], idx) => {
            const active = entryPhase === phaseId;
            const passed =
              (entryPhase === 'language' && idx === 0) ||
              (entryPhase === 'access' && idx < 2);
            return (
              <div key={phaseId} className="flex items-center gap-2">
                {idx > 0 && <span className="text-white/30">→</span>}
                <span
                  className={
                    active
                      ? 'text-emerald-300 font-bold'
                      : passed
                        ? 'text-white/85'
                        : 'text-white/45'
                  }
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Progress bar (shown inside onboarding steps 2-6) */}
      {entryPhase === 'onboarding' && draft.step > 1 && (
        <div className="relative z-10 max-w-3xl w-full mx-auto px-4 sm:px-6 pt-2">
          <div className="flex items-center justify-between text-[11px] text-white/70 mb-1.5">
            <span>Step {draft.step} of {stepLabels.length} · {stepLabels[draft.step - 1]}</span>
            <span className="font-mono tabular-nums">{progressPct}%</span>
          </div>
          <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-8 ps-4d-perspective">
        {/* PHASE 1: CINEMATIC 4D WEBSITE NAME IN SCULPTED FONT */}
        {entryPhase === 'brand' && (
          <div className="max-w-4xl w-full text-center space-y-8 ps-animate-in">
            <div className="relative inline-flex items-center justify-center gap-5 sm:gap-7 mx-auto">
              <div className="absolute inset-0 rounded-full bg-emerald-400/25 blur-3xl ps-pulse-ring" />
              <button
                type="button"
                onClick={() => {
                  if (!soundMutedByUser && !state.soundEnabled) setSoundEnabled(true);
                  triggerIconPortal('crest', 'PocketSaathi', 'portalOpen');
                }}
                className="relative ps-4d-float-z cursor-pointer rounded-[28%] focus-visible:ring-2 focus-visible:ring-emerald-300"
                aria-label="Open PocketSaathi 4D Crest"
              >
                <Icon4D variant="crest" size={96} orbit soundOnHover />
              </button>
              <div className="relative ps-4d-float-z" style={{ animationDelay: '-1.5s' }}>
                <button
                  type="button"
                  onClick={() => {
                    if (!soundMutedByUser && !state.soundEnabled) setSoundEnabled(true);
                    playStepSound('robot');
                    setCelebrate(true);
                    window.setTimeout(() => setCelebrate(false), 900);
                  }}
                  className="rounded-full hover:scale-105 transition-transform cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-300"
                  aria-label="Say hello to PocketSaathi mascot"
                >
                  <RobotMascot mood={celebrate ? 'celebrate' : 'wave'} size={136} />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h1
                className="ps-brand-title-4d font-extrabold tracking-tight leading-[0.98]"
                style={{ fontSize: 'clamp(3.1rem, 9.5vw, 6.4rem)' }}
              >
                PocketSaathi
              </h1>
              <p className="font-display text-lg sm:text-2xl font-semibold text-emerald-100/95 tracking-wide">
                Understand Money · Build Wealth · Stay Safe
              </p>
              <p className="text-sm sm:text-base text-slate-300/90 max-w-xl mx-auto leading-relaxed">
                India&apos;s interactive 4D financial learning world — 10 layers, 95 lessons, 16 calculators, animated arcade games, and real-life simulations.
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleEnterFromBrand}
                className="group inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-300 hover:from-emerald-300 hover:to-sky-200 text-slate-950 font-brand font-extrabold text-lg shadow-[0_18px_50px_rgba(16,185,129,0.4)] transition-all duration-200 hover:scale-[1.04] active:scale-[0.98] cursor-pointer"
              >
                <span>Begin Journey</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="text-xs text-white/60 inline-flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-emerald-300" />
                Sound feedback turns on as you begin
              </p>
            </div>
          </div>
        )}

        {/* PHASE 2: INTERACTIVE LANGUAGE SELECTION */}
        {entryPhase === 'language' && (
          <div className="max-w-3xl w-full space-y-7 text-center ps-pop-in">
            <div className="flex flex-col items-center gap-3">
              <RobotMascot mood="happy" size={88} />
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-emerald-300 inline-flex items-center gap-1.5">
                  <Globe className="w-4 h-4" />
                  Step 2 of 3
                </p>
                <h2 className="font-brand text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Choose Your Language
                </h2>
                <p className="text-sm text-slate-300/90 max-w-md mx-auto">
                  Every lesson, calculator, and guide adapts to your language instantly.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 ps-4d-perspective">
              {(
                [
                  { id: 'en', name: 'English', greeting: 'Welcome!', sub: 'Simple, everyday Indian English' },
                  { id: 'hi', name: 'हिन्दी (Hindi)', greeting: 'नमस्ते!', sub: 'आसान हिंदी में वित्तीय ज्ञान' },
                  { id: 'ta', name: 'தமிழ் (Tamil)', greeting: 'வணக்கம்!', sub: 'எளிய தமிழில் பண மேலாண்மை' },
                  { id: 'te', name: 'తెలుగు (Telugu)', greeting: 'స్వాగతం!', sub: 'సులభమైన తెలుగులో ఆర్థిక విద్య' },
                ] as const
              ).map((item) => {
                const active = draft.language === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLanguagePick(item.id)}
                    className={`p-6 rounded-3xl border-2 text-left transition-all ps-4d-card cursor-pointer ${
                      active
                        ? 'bg-emerald-500/20 border-emerald-300 shadow-[0_14px_38px_rgba(16,185,129,0.28)]'
                        : 'bg-white/8 border-white/15 hover:border-emerald-300/60 hover:bg-white/12'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-brand text-2xl font-extrabold text-white">
                        {item.greeting}
                      </span>
                      {active && <CheckCircle2 className="w-6 h-6 text-emerald-300 shrink-0" />}
                    </div>
                    <p className="font-display text-base font-bold text-emerald-200 mt-1.5">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-300/85 mt-1">{item.sub}</p>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  playStepSound('click');
                  setEntryPhase('brand');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm text-white/80 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> {tLocal.back}
              </button>
              <button
                type="button"
                onClick={() => {
                  playStepSound('success');
                  setEntryPhase('access');
                }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-slate-950 font-brand font-extrabold text-sm sm:text-base shadow-lg cursor-pointer ps-btn-press"
              >
                <span>{tLocal.continueBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* PHASE 3: LOGIN OR GUEST */}
        {entryPhase === 'access' && (
          <div className="max-w-4xl w-full space-y-6 ps-pop-in">
            <div className="text-center space-y-2">
              <p className="text-xs font-semibold text-emerald-300">Step 3 of 3</p>
              <h2 className="font-brand text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                How Would You Like to Start?
              </h2>
              <p className="text-sm text-slate-300/90 max-w-lg mx-auto">
                Sign in to sync across devices, or explore freely right away as a guest.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 ps-4d-perspective">
              {/* Guest card */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-7 space-y-5 ps-4d-card flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-400/20 border border-emerald-300/30 flex items-center justify-center">
                      <UserCheck className="w-6 h-6 text-emerald-300" />
                    </div>
                    <div>
                      <h3 className="font-brand text-xl font-extrabold text-white">Continue as Guest</h3>
                      <p className="text-xs text-emerald-100/80">Instant access · Saved on this device</p>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="ps-guest-name" className="text-xs font-semibold text-white/85 block">
                      What should we call you?
                    </label>
                    <input
                      id="ps-guest-name"
                      type="text"
                      value={draft.name}
                      onChange={(e) => persistDraft({ ...draft, name: e.target.value.slice(0, 40) })}
                      placeholder="e.g., Aarav, Priya, Karthik..."
                      className="w-full px-4 py-3 rounded-xl bg-white/12 border border-white/25 text-white placeholder:text-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleSkipAll}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-slate-950 font-brand font-extrabold text-sm shadow-lg cursor-pointer ps-btn-press"
                  >
                    <span>Enter Learning World</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playStepSound('click');
                      persistDraft({ ...draft, step: 2 });
                      setEntryPhase('onboarding');
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/25 hover:bg-white/10 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Personalize My Roadmap (2 min)
                  </button>
                </div>
              </div>

              {/* Account Sign-in card */}
              <div className="bg-slate-950/45 backdrop-blur-md border border-sky-300/25 rounded-3xl p-6 sm:p-7 space-y-5 ps-4d-card flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-sky-400/20 border border-sky-300/30 flex items-center justify-center">
                      <LogIn className="w-6 h-6 text-sky-300" />
                    </div>
                    <div>
                      <h3 className="font-brand text-xl font-extrabold text-white">Sign In &amp; Sync</h3>
                      <p className="text-xs text-sky-100/80">Keep progress, XP &amp; chats across devices</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                    Use one-click Google Sign-In (or Email/Password) to save your 10-layer progress, quiz scores, bookmarks, and notes securely in the cloud.
                  </p>
                  {authError && (
                    <p className="text-xs text-rose-300 bg-rose-950/40 border border-rose-500/30 rounded-xl p-2.5">
                      {authError}
                    </p>
                  )}
                  {!authError && authNotice && (
                    <p className="text-xs text-amber-200 bg-amber-950/40 border border-amber-400/30 rounded-xl p-2.5">
                      {authNotice}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5">
                  <label className="flex items-center gap-2.5 text-xs text-slate-200 cursor-pointer select-none px-1">
                    <input
                      type="checkbox"
                      checked={stayLoggedIn}
                      onChange={(e) => setStayLoggedIn(e.target.checked)}
                      className="rounded border-white/40 bg-white/10 text-emerald-400 focus:ring-emerald-400"
                    />
                    <span>Stay logged in on this device</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const p = signInWithGoogle();
                      playStepSound('click');
                      void p.then((ok) => {
                        if (ok) playStepSound('achievement');
                        else playStepSound('notify');
                      });
                    }}
                    className="w-full flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-slate-950 font-bold text-sm shadow-lg transition-colors cursor-pointer ps-btn-press"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    <span>Continue with Google</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playStepSound('click');
                      setAuthModalOpen(true);
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-white/25 hover:bg-white/10 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Sign In with Email &amp; Password
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => {
                  playStepSound('click');
                  setEntryPhase('language');
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/75 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Change Language ({LANGUAGE_LABELS[draft.language]})
              </button>
            </div>
          </div>
        )}

        {/* PHASE 4: EXISTING FULL ADAPTIVE ONBOARDING (Steps 1–6 preserved!) */}
        {entryPhase === 'onboarding' && draft.step === 1 && (
          <div className="max-w-6xl w-full space-y-10 ps-animate-in">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs sm:text-sm font-semibold text-emerald-300">
                  {tLocal.heroEyebrow}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-white">
                  {tLocal.heroHeadline}
                </h1>
                <p className="text-base sm:text-lg text-slate-200/90 max-w-xl leading-relaxed">
                  {tLocal.heroSubtitle}
                </p>

                {/* Name + Primary actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2 max-w-xl">
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) => persistDraft({ ...draft, name: e.target.value.slice(0, 40) })}
                    placeholder="What should we call you?"
                    aria-label="Your name"
                    className="flex-1 px-4 py-3.5 rounded-xl bg-white/12 border border-white/25 text-white placeholder:text-white/55 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      playSound('success');
                      persistDraft({ ...draft, step: 2 });
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-slate-950 font-bold text-sm shadow-lg transition-all hover:scale-[1.02] whitespace-nowrap"
                  >
                    {tLocal.getStartedBtn}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm">
                  <button
                    type="button"
                    onClick={handleSkipAll}
                    className="px-4 py-2 rounded-xl border border-white/25 hover:bg-white/10 text-white font-semibold transition-colors"
                  >
                    {tLocal.exploreBtn} Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    className="text-emerald-200 hover:text-white underline underline-offset-4 font-medium"
                  >
                    Sign in with Google to sync
                  </button>
                </div>
                {authError && (
                  <p className="text-xs text-rose-300">{authError}</p>
                )}
                {!authError && authNotice && (
                  <p className="text-xs text-amber-200">{authNotice}</p>
                )}
              </div>

              {/* Right: Animated Mascot & Live Fintech Showcase */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-7 w-full max-w-sm text-center shadow-2xl space-y-4">
                  <button
                    type="button"
                    onClick={() => {
                      playSound('robot');
                      setCelebrate(true);
                    }}
                    className="flex justify-center mx-auto rounded-full hover:scale-105 transition-transform cursor-pointer focus-visible:ring-2 focus-visible:ring-emerald-300"
                    aria-label="Say hello to PocketSaathi mascot"
                    title="Tap to say hi!"
                  >
                    <RobotMascot mood={celebrate ? 'celebrate' : 'wave'} size={146} />
                  </button>
                  <div>
                    <p className="font-display text-lg font-bold text-white">
                      Hi{draft.name.trim() ? `, ${draft.name.trim()}` : ''}! I’m your PocketSaathi
                    </p>
                    <p className="text-xs text-emerald-100/85 mt-1 leading-relaxed">
                      Answer a few quick questions to unlock your personalized learning roadmap in English, हिन्दी, தமிழ், or తెలుగు.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/15 text-[11px]">
                    <div className="bg-white/10 rounded-xl p-2">
                      <p className="font-mono font-bold text-emerald-300 text-sm">10</p>
                      <p className="text-white/75">Modules</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-2">
                      <p className="font-mono font-bold text-sky-300 text-sm">16</p>
                      <p className="text-white/75">Tools</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-2">
                      <p className="font-mono font-bold text-amber-300 text-sm">4</p>
                      <p className="text-white/75">Languages</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Animated Preview Strip: Learning, Calculators, Simulator */}
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-white/8 hover:bg-white/12 border border-white/15 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1">
                <GraduationCap className="w-6 h-6 text-emerald-300 mb-2.5" />
                <h2 className="font-display text-sm font-bold text-white">10 Modules · 95 Lessons</h2>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  UPI safety, banking, credit scores, mutual funds, insurance, taxes & fraud defense with real ₹ examples.
                </p>
              </div>
              <div className="bg-white/8 hover:bg-white/12 border border-white/15 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1">
                <Calculator className="w-6 h-6 text-sky-300 mb-2.5" />
                <h2 className="font-display text-sm font-bold text-white">16 Dedicated Calculators</h2>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  SIP, FD, RD, PPF, Loan Eligibility, EMI, Retirement, Income Tax, Inflation & Budget planners with live charts.
                </p>
              </div>
              <div className="bg-white/8 hover:bg-white/12 border border-white/15 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-1">
                <Gamepad2 className="w-6 h-6 text-amber-300 mb-2.5" />
                <h2 className="font-display text-sm font-bold text-white">Money Life Simulator</h2>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Experience first salary, vehicle, education loan, emergencies, house, marriage & retirement decisions risk-free.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: AGE, STAGE, KNOWLEDGE (Q1, Q2, Q4) */}
        {entryPhase === 'onboarding' && draft.step === 2 && (
          <div className="max-w-3xl w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 ps-pop-in">
            <div className="flex items-center gap-4">
              <RobotMascot mood="happy" size={68} />
              <div>
                <h2 className="font-display text-2xl font-bold">Tell us a little about you</h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Helps us choose examples and modules suited to your life stage.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold">1. What is your age group?</p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {AGE_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => { playSound('click'); persistDraft({ ...draft, ageGroup: g.id }); }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      draft.ageGroup === g.id
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 ring-2 ring-emerald-500/30'
                        : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                    }`}
                  >
                    <p className="font-display font-bold text-sm">{g.label}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{g.hint}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold">2. Which stage best describes you?</p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {LIFE_STAGES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => { playSound('click'); persistDraft({ ...draft, lifeStage: s.id }); }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      draft.lifeStage === s.id
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 ring-2 ring-emerald-500/30'
                        : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                    }`}
                  >
                    <p className="font-semibold text-sm">{s.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{s.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold">3. Current financial knowledge level?</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {EXPERIENCES.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => { playSound('click'); persistDraft({ ...draft, experience: e.id }); }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      draft.experience === e.id
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 ring-2 ring-emerald-500/30'
                        : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                    }`}
                  >
                    <p className="font-semibold text-xs sm:text-sm">{e.label}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{e.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
              <button type="button" onClick={() => persistDraft({ ...draft, step: 1 })} className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900">
                <ArrowLeft className="w-4 h-4" /> {tLocal.back}
              </button>
              <button
                type="button"
                onClick={() => { playSound('click'); persistDraft({ ...draft, step: 3 }); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold"
              >
                {tLocal.continueBtn} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: HABITS, OPTIONAL FINANCIAL INFO, CHALLENGE & TIME (Q3, Q5, Q6, Q8, Q9) */}
        {entryPhase === 'onboarding' && draft.step === 3 && (
          <div className="max-w-3xl w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 ps-pop-in">
            <div>
              <h2 className="font-display text-2xl font-bold">Your habits &amp; learning pace</h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 flex items-start gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Income and loan questions are completely <strong>optional</strong>. We use them only on your device to personalize examples and roadmap priorities — never sold or shared.</span>
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-semibold">4. Monthly income or allowance? <span className="font-normal text-slate-400">({tLocal.optional})</span></p>
                <select
                  value={draft.monthlyIncomeRange}
                  onChange={(e) => persistDraft({ ...draft, monthlyIncomeRange: e.target.value as IncomeRange })}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Select range (optional)</option>
                  {INCOME_RANGES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-semibold">5. Loans or responsibilities? <span className="font-normal text-slate-400">({tLocal.optional})</span></p>
                <select
                  value={draft.loanResponsibility}
                  onChange={(e) => persistDraft({ ...draft, loanResponsibility: e.target.value as LoanResponsibility })}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="">Select option (optional)</option>
                  {LOAN_OPTIONS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold">6. Do you save money regularly?</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SAVING_HABITS.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => { playSound('click'); persistDraft({ ...draft, savesRegularly: h.id }); }}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      draft.savesRegularly === h.id
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold">7. What is your biggest financial challenge right now?</p>
              <div className="grid sm:grid-cols-2 gap-2">
                {CHALLENGES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => { playSound('click'); persistDraft({ ...draft, biggestChallenge: c.id }); }}
                    className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                      draft.biggestChallenge === c.id
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold">8. How much time can you spend learning daily?</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {DAILY_MINUTES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => { playSound('click'); persistDraft({ ...draft, dailyMinutes: m.id }); }}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      draft.dailyMinutes === m.id
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40'
                        : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                    }`}
                  >
                    <p className="font-mono font-bold text-xs">{m.label}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{m.hint}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
              <button type="button" onClick={() => persistDraft({ ...draft, step: 2 })} className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900">
                <ArrowLeft className="w-4 h-4" /> {tLocal.back}
              </button>
              <button
                type="button"
                onClick={() => { playSound('click'); persistDraft({ ...draft, step: 4 }); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold"
              >
                {tLocal.continueBtn} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: FINANCIAL GOALS (Q7) */}
        {entryPhase === 'onboarding' && draft.step === 4 && (
          <div className="max-w-3xl w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 ps-pop-in">
            <div className="flex items-center gap-3">
              <Target className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
              <div>
                <h2 className="font-display text-2xl font-bold">9. Pick your financial goals</h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Select one or more goals to prioritize inside your personal roadmap.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {GOAL_OPTIONS.map((g) => {
                const selected = draft.goals.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => handleToggleGoal(g.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      selected
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/45 ring-2 ring-emerald-500/30'
                        : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                    }`}
                  >
                    <ModuleIllustration moduleId={g.moduleId} className="w-10 h-10 mb-2" />
                    <p className="text-xs font-semibold leading-snug">{g.label}</p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button type="button" onClick={() => persistDraft({ ...draft, step: 3 })} className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                <ArrowLeft className="w-4 h-4" /> {tLocal.back}
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => { playSound('click'); persistDraft({ ...draft, step: 6 }); }}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Skip quiz &amp; view roadmap
                </button>
                <button
                  type="button"
                  onClick={() => { playSound('click'); persistDraft({ ...draft, step: 5 }); }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold"
                >
                  Start Quick Check <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: ADAPTIVE 10-QUESTION FINANCIAL CHECK */}
        {entryPhase === 'onboarding' && draft.step === 5 && (
          <div className="max-w-3xl w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5 ps-pop-in">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <RobotMascot
                  mood={
                    selectedOpt === null
                      ? 'thinking'
                      : selectedOpt === currentQuestion.correctIndex
                        ? 'celebrate'
                        : 'alert'
                  }
                  size={60}
                />
                <div>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Question {questionIndex + 1} of {ADAPTIVE_TOPIC_ORDER.length} · {currentQuestion.topic} · {currentQuestion.level}
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold leading-snug mt-0.5">
                    {currentQuestion.question}
                  </h2>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const picked = selectedOpt === idx;
                const isRight = idx === currentQuestion.correctIndex;
                let cls = 'border-slate-200 dark:border-slate-700 hover:border-emerald-400';
                if (selectedOpt !== null) {
                  if (isRight) cls = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
                  else if (picked) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                  else cls = 'border-slate-200 dark:border-slate-800 opacity-60';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={selectedOpt !== null}
                    onClick={() => handleConfirmAnswer(idx)}
                    className={`w-full p-3.5 rounded-xl border text-left text-sm flex items-center justify-between gap-3 transition-all ${cls}`}
                  >
                    <span>{opt}</span>
                    {selectedOpt !== null && isRight && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                    {selectedOpt !== null && picked && !isRight && <XCircle className="w-5 h-5 text-rose-500 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed ps-pop-in">
                <strong>Friendly explanation:</strong> {currentQuestion.explanation}
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => { playSound('click'); persistDraft({ ...draft, step: 6 }); }}
                className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              >
                Skip remaining
              </button>
              <button
                type="button"
                disabled={selectedOpt === null}
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-sm font-semibold"
              >
                {questionIndex + 1 >= ADAPTIVE_TOPIC_ORDER.length ? 'Reveal My Roadmap' : 'Next Question'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: PERSONALIZED ROADMAP REVEAL */}
        {entryPhase === 'onboarding' && draft.step === 6 && (
          <div className="max-w-4xl w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 ps-pop-in">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <RobotMascot mood="celebrate" size={88} />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  Your Personal Roadmap Is Ready, {draft.name.trim() || 'Learner'}!
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                  Level: {previewRoadmap.knowledgeLevel}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {previewRoadmap.summaryLine}
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800">
                <p className="font-semibold text-emerald-800 dark:text-emerald-300">Daily Target</p>
                <p className="font-mono text-base font-bold mt-0.5">{draft.dailyMinutes} min/day</p>
              </div>
              <div className="p-3.5 rounded-xl bg-sky-50 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-800">
                <p className="font-semibold text-sky-800 dark:text-sky-300">Check Score</p>
                <p className="font-mono text-base font-bold mt-0.5">
                  {draft.answers.length > 0 ? `${Math.round((runningCorrect / draft.answers.length) * 100)}% (${runningCorrect}/${draft.answers.length})` : 'Skipped'}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800">
                <p className="font-semibold text-amber-800 dark:text-amber-300">Start With</p>
                <p className="font-semibold text-sm mt-0.5 truncate">
                  {previewRoadmap.recommendedStartingModules[0]?.shortTitle ?? 'Banking Basics'}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-emerald-600" />
                Recommended 6-Stage Order
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {previewRoadmap.stages.map((st, idx) => (
                  <div key={st.stageNumber} className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40">
                    <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                      #{idx + 1} · {st.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">{st.focusReason}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300">
              <strong>Weekly goal:</strong> {previewRoadmap.weeklyGoalText}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button type="button" onClick={() => persistDraft({ ...draft, step: 2 })} className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
                Adjust answers
              </button>
              <button
                type="button"
                onClick={() => handleFinish(draft.answers.length === 0)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-600 hover:from-emerald-800 hover:to-teal-700 text-white text-sm font-bold shadow-lg"
              >
                Enter My Dashboard
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
