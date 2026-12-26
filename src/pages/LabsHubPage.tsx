import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Building2,
  CalendarClock,
  Gamepad2,
  ShieldAlert,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RobotMascot } from '../components/RobotMascot';
import { playSound } from '../utils/sound';
import { useTranslatedList } from '../lib/translator';

const LAB_ITEMS = [
  {
    to: '/games',
    title: '12-Game Financial Arcade',
    subtitle: 'Playable Learning Games',
    description: 'Play all 12 interactive money games — Budget, Savings, Scam, UPI, Portfolio, EMI, Insurance, Tax, Emergency, Retirement, Quiz Battle & Future Builder.',
    icon: Gamepad2,
    gradient: 'from-fuchsia-600 to-amber-500',
    badgeKey: 'games',
  },
  {
    to: '/city',
    title: 'Virtual Financial City',
    subtitle: 'Interactive District Explorer',
    description: 'Walk through 6 illustrated buildings — Bank, Insurance, Tax, Savings Vault, Markets & Cyber HQ — with real ₹ decisions.',
    icon: Building2,
    gradient: 'from-emerald-600 to-teal-500',
    badgeKey: 'city',
  },
  {
    to: '/scam-detective',
    title: 'Scam Detective',
    subtitle: 'Fraud Defense Cases',
    description: 'Inspect realistic UPI, OTP, phishing SMS, screen-share & fake investment traps. Spot the red flags before losing money.',
    icon: ShieldAlert,
    gradient: 'from-rose-600 to-orange-500',
    badgeKey: 'scam',
  },
  {
    to: '/arena',
    title: 'Financial Challenge Arena',
    subtitle: 'Daily & Timed Battles',
    description: 'Tackle the daily seeded quiz, 60-second speed blitz, scenario duels, and topic-wise streaks for bonus XP.',
    icon: Trophy,
    gradient: 'from-amber-500 to-orange-500',
    badgeKey: 'arena',
  },
  {
    to: '/budget-lab',
    title: 'Personal Budget Lab',
    subtitle: 'Hands-On Cashflow Sandbox',
    description: 'Balance fictional monthly income, needs, wants, savings & emergency buffers — then stress-test unexpected bills.',
    icon: Wallet,
    gradient: 'from-sky-600 to-indigo-500',
    badgeKey: 'budget',
  },
  {
    to: '/playground',
    title: 'Virtual Investment Playground',
    subtitle: 'Risk-Free ₹1,00,000 Simulator',
    description: 'Allocate fictional capital across equity index, debt, gold & cash. Test market crashes, bull runs & inflation safely.',
    icon: TrendingUp,
    gradient: 'from-indigo-600 to-purple-500',
    badgeKey: 'playground',
  },
  {
    to: '/planner',
    title: 'Future Life Planner',
    subtitle: 'Visual Goal Timeline',
    description: 'Map emergency funds, gadgets, college, vehicle, house, marriage & retirement milestones with monthly SIP targets.',
    icon: CalendarClock,
    gradient: 'from-teal-600 to-emerald-500',
    badgeKey: 'planner',
  },
  {
    to: '/mentor',
    title: 'AI Personal Mentor',
    subtitle: 'Robot Study Coach',
    description: 'Analyzes your quiz scores, weak modules & completed lessons to recommend exact next steps and voice Q&A.',
    icon: Bot,
    gradient: 'from-emerald-700 to-cyan-600',
    badgeKey: 'mentor',
  },
  {
    to: '/report',
    title: 'Monthly Learning Report',
    subtitle: 'Printable Progress Summary',
    description: 'Visual summary of your knowledge growth, quiz trends, active days, learning time & earned badges.',
    icon: BarChart3,
    gradient: 'from-slate-700 to-slate-900',
    badgeKey: 'report',
  },
  {
    to: '/certificates',
    title: 'Certificate Generator',
    subtitle: 'Downloadable PNG Certificates',
    description: 'Generate personalized, downloadable certificates as you complete modules, assessments, or scam detective cases.',
    icon: Award,
    gradient: 'from-amber-600 to-yellow-500',
    badgeKey: 'cert',
  },
  {
    to: '/leaderboard',
    title: 'Community Leaderboard',
    subtitle: 'Optional & Privacy-Safe',
    description: 'Opt in to compare learning streaks and scores with fellow learners using display names only — opt out anytime.',
    icon: Users,
    gradient: 'from-cyan-600 to-blue-600',
    badgeKey: 'board',
  },
];

export function LabsHubPage() {
  const { state, displayName } = useApp();
  const { items: translated } = useTranslatedList(
    [
      'Interactive Labs & Practice Arena',
      'Learn Indian personal finance by doing — explore simulated districts, catch fraudsters, test investments, and earn downloadable certificates.',
      ...LAB_ITEMS.map((l) => l.title),
    ],
    state.language
  );

  const getProgressTag = (key: string): string => {
    switch (key) {
      case 'games':
        return `${Object.keys(state.gameScores ?? {}).length}/12 games played`;
      case 'city':
        return `${state.cityVisited.length}/6 districts explored`;
      case 'scam':
        return `${state.scamCompleted.length}/6 cases solved`;
      case 'arena':
        return `${state.arenaResults.length} challenges played`;
      case 'budget':
        return `${state.budgetSnapshots.length} saved plans`;
      case 'planner':
        return `${state.plannerGoals.length} active goals`;
      default:
        return 'Open interactive lab';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <section className="ps-hero-mesh ps-hero-animated text-white rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-semibold text-emerald-300">
            PocketSaathi 2.0 · 11 Interactive Experiences
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {translated[0] || 'Interactive Labs & Practice Arena'}
          </h1>
          <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed">
            {translated[1] ||
              'Learn Indian personal finance by doing — explore simulated districts, catch fraudsters, test investments, and earn downloadable certificates.'}
          </p>
        </div>
        <div className="flex flex-col items-center gap-2 shrink-0">
          <RobotMascot mood="happy" size={88} />
          <p className="text-xs text-emerald-200 font-medium">Pick a lab, {displayName}!</p>
        </div>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {LAB_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => playSound('click')}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 rounded-3xl p-6 flex flex-col justify-between gap-5 ps-card-lift hover:shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {getProgressTag(item.badgeKey)}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {item.subtitle}
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    {translated[2 + idx] || item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                <span>Launch Experience</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
