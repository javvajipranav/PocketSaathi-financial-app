import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Check, Flame, RotateCcw, ShieldCheck, Target, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { computeBadges } from '../utils/badges';
import { computeXpSummary } from '../utils/gamification';
import { buildPersonalizedRoadmap } from '../utils/roadmap';
import { RobotMascot } from '../components/RobotMascot';
import { playSound } from '../utils/sound';

const STAGE_LABEL: Record<string, string> = {
  student: 'Student',
  'early-career': 'Early Career / Intern',
  salaried: 'Salaried Employee',
  freelancer: 'Freelancer',
  business: 'Business Owner',
  family: 'Household / Family',
  exploring: 'Exploring / Unemployed',
};

const GOAL_LABEL: Record<string, string> = {
  'save-smarter': 'Save Smarter & Buffer',
  'upi-safety': 'UPI & Scam Safety',
  'budget-control': 'Control Monthly Budget',
  'credit-loans': 'Credit Score & Loans',
  'start-investing': 'Start Investing & SIPs',
  'insurance-cover': 'Family Insurance',
  'tax-clarity': 'Income Tax Clarity',
  'future-freedom': 'Long-Term Freedom',
};

export function ProfilePage() {
  const { state, displayName, user, t, setUserName, restartOnboarding } = useApp();
  const [nameInput, setNameInput] = useState(state.userName || displayName);
  const [saved, setSaved] = useState(false);

  const xp = computeXpSummary(state);
  const badges = computeBadges(state);
  const roadmap = buildPersonalizedRoadmap(
    state.onboardingProfile,
    state.assessmentResult,
    state.completedFeatures
  );
  const unlockedBadges = badges.filter((b) => b.unlocked);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    setUserName(nameInput);
    playSound('success');
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <RobotMascot mood="happy" size={72} />
          <div>
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              {t.navProfile} · {xp.levelTitle}
            </p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              {t.profileTitle}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              {t.profileSubtitle}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            playSound('click');
            restartOnboarding();
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 self-start"
        >
          <RotateCcw className="w-4 h-4" />
          {t.profileRetakeOnboarding}
        </button>
      </header>

      {/* Account + Display Name */}
      <section className="grid md:grid-cols-12 gap-6">
        <form
          onSubmit={handleSaveName}
          className="md:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <User className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            Display Name &amp; Account
          </div>
          <div className="space-y-2">
            <label htmlFor="ps-profile-name" className="text-xs text-slate-500 dark:text-slate-400 block">
              How PocketSaathi addresses you
            </label>
            <div className="flex gap-2">
              <input
                id="ps-profile-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value.slice(0, 40))}
                className="flex-1 px-3 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white"
              >
                {saved ? <Check className="w-4 h-4" /> : null}
                {saved ? t.noteSaved : t.save}
              </button>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {user
                ? `Signed in with Google (${user.email ?? user.displayName}). Progress syncs to Firebase.`
                : 'Exploring as a guest. Progress is stored safely on this device.'}
            </span>
          </div>
        </form>

        {/* Key Stats */}
        <div className="md:col-span-6 grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">{t.dashLevel}</p>
            <p className="font-display text-lg font-bold text-emerald-700 dark:text-emerald-400 mt-1">
              {roadmap.knowledgeLevel}
            </p>
            <p className="font-mono text-xs text-slate-500 mt-1 tabular-nums">{xp.totalXp} XP total</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-500" /> Streak
            </p>
            <p className="font-mono text-2xl font-bold tabular-nums mt-1">{state.streakCount}</p>
            <p className="text-xs text-slate-500">{t.dayStreak}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Lessons Completed</p>
            <p className="font-mono text-2xl font-bold tabular-nums mt-1">{state.completedFeatures.length}/95</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <p className="text-xs text-slate-500 dark:text-slate-400">Daily Target</p>
            <p className="font-mono text-2xl font-bold tabular-nums mt-1">
              {state.onboardingProfile?.dailyMinutes ?? 10}m
            </p>
          </div>
        </div>
      </section>

      {/* Personal Financial Profile Summary */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold flex items-center gap-2">
          <Target className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
          Personal Onboarding Profile
        </h2>
        {state.onboardingProfile ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-slate-500">Age Group</p>
              <p className="font-semibold text-sm mt-0.5">{state.onboardingProfile.ageGroup}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-slate-500">Life Stage</p>
              <p className="font-semibold text-sm mt-0.5">
                {STAGE_LABEL[state.onboardingProfile.lifeStage] ?? state.onboardingProfile.lifeStage}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-slate-500">Saving Habit</p>
              <p className="font-semibold text-sm mt-0.5 capitalize">
                {state.onboardingProfile.savesRegularly ?? 'Not shared'}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-slate-500">Daily Learning</p>
              <p className="font-semibold text-sm mt-0.5">
                {state.onboardingProfile.dailyMinutes ?? 10} minutes / day
              </p>
            </div>
            <div className="sm:col-span-2 lg:col-span-4 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-slate-500 mb-1.5">Selected Goals</p>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {state.onboardingProfile.goals.map((g) => GOAL_LABEL[g] ?? g).join(' · ')}
              </p>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="text-slate-600 dark:text-slate-300">
              Complete your quick onboarding profile to unlock personalized stage &amp; goal recommendations.
            </span>
            <button
              type="button"
              onClick={restartOnboarding}
              className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold"
            >
              Start Onboarding
            </button>
          </div>
        )}
      </section>

      {/* Badges */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            {t.dashAchievements} ({unlockedBadges.length}/{badges.length})
          </h2>
          <Link to="/dashboard" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
            View Full Dashboard →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-3.5 rounded-xl border text-xs ${
                b.unlocked
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/35'
                  : 'border-slate-200 dark:border-slate-800 opacity-65'
              }`}
            >
              <p className="font-bold text-slate-900 dark:text-slate-100">{b.title}</p>
              <p className="text-slate-500 dark:text-slate-400 mt-0.5">{b.description}</p>
              <p className="font-mono text-[11px] mt-1.5 text-emerald-700 dark:text-emerald-400">{b.progressText}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
