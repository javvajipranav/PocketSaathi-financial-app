import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Landmark, PiggyBank, ShieldAlert, ShieldCheck, TrendingUp, ReceiptIndianRupee, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RobotMascot } from '../components/RobotMascot';
import { CelebrationBurst } from '../components/CelebrationBurst';
import { playSound } from '../utils/sound';

interface CityDistrict {
  id: string;
  name: string;
  short: string;
  icon: typeof Landmark;
  x: number;
  y: number;
  color: string;
  bgClass: string;
  prompt: string;
  scenario: string;
  options: Array<{
    label: string;
    outcome: string;
    good: boolean;
    delta: string;
  }>;
  lessonLink: string;
  lessonLabel: string;
}

const DISTRICTS: CityDistrict[] = [
  {
    id: 'savings-vault',
    name: 'Savings Vault',
    short: 'Vault',
    icon: PiggyBank,
    x: 120,
    y: 120,
    color: '#059669',
    bgClass: 'from-emerald-600 to-teal-500',
    prompt: 'Building Your Emergency Buffer',
    scenario: 'You just got a ₹20,000 bonus! Where should you place your first emergency buffer?',
    options: [
      {
        label: 'High-liquidity Savings / Sweep-in FD',
        outcome: 'Smart move! Emergency cash stays instantly accessible, safe, and earns modest interest without market risk.',
        good: true,
        delta: '+₹20,000 safe reserve',
      },
      {
        label: 'Lock everything in a risky crypto tip',
        outcome: 'Risky! If a medical bill hits next week, you could lose 40% right when you need cash most.',
        good: false,
        delta: 'High liquidity risk',
      },
    ],
    lessonLink: '/modules/saving-budgeting',
    lessonLabel: 'Saving & Budgeting Module',
  },
  {
    id: 'bank-branch',
    name: 'National Bank Branch',
    short: 'Bank',
    icon: Landmark,
    x: 330,
    y: 95,
    color: '#0284c7',
    bgClass: 'from-sky-600 to-blue-600',
    prompt: 'Opening & Protecting Your Account',
    scenario: 'The teller asks if you want to add a Nominee to your new savings account. What do you choose?',
    options: [
      {
        label: 'Add a trusted family member as Nominee now',
        outcome: 'Excellent! Adding a nominee ensures your family avoids tedious legal hurdles in an emergency.',
        good: true,
        delta: 'Account protected',
      },
      {
        label: 'Skip it — I can add it later someday',
        outcome: 'People often forget! Nomination takes 2 minutes and prevents years of unclaimed deposit trouble.',
        good: false,
        delta: 'Unclaimed risk',
      },
    ],
    lessonLink: '/modules/banking-basics',
    lessonLabel: 'Banking Basics Module',
  },
  {
    id: 'insurance-tower',
    name: 'Insurance Tower',
    short: 'Insurance',
    icon: ShieldCheck,
    x: 540,
    y: 120,
    color: '#7c3aed',
    bgClass: 'from-violet-600 to-indigo-600',
    prompt: 'Choosing Protection vs Mixing Returns',
    scenario: 'An agent pushes a policy saying "Life cover + guaranteed returns in one!" vs a pure Term Plan + separate mutual fund.',
    options: [
      {
        label: 'Separate pure Term Insurance + Index SIP',
        outcome: 'Great choice! Term cover gives high protection at low cost, keeping your investments flexible and transparent.',
        good: true,
        delta: 'Stronger family cover',
      },
      {
        label: 'Buy the bundled policy without comparing IRR',
        outcome: 'Bundled policies often give low coverage and 4–5% returns locked for 15–20 years.',
        good: false,
        delta: 'Under-insured risk',
      },
    ],
    lessonLink: '/modules/insurance-protection',
    lessonLabel: 'Insurance Module',
  },
  {
    id: 'tax-office',
    name: 'Tax Office',
    short: 'Tax Office',
    icon: ReceiptIndianRupee,
    x: 170,
    y: 255,
    color: '#d97706',
    bgClass: 'from-amber-500 to-orange-500',
    prompt: 'Comparing Old vs New Tax Regimes',
    scenario: 'Your annual income is ₹9,00,000 and you have almost zero deductions (no home loan, no large 80C).',
    options: [
      {
        label: 'Compare both regimes with actual numbers',
        outcome: 'Always run the math! With fewer deductions, the New Tax Regime frequently saves more tax legally.',
        good: true,
        delta: 'Smarter tax filing',
      },
      {
        label: 'Pick whatever your friend picked blindly',
        outcome: 'Tax savings depend on YOUR rent, home loan, and deductions — copying friends can cost thousands.',
        good: false,
        delta: 'Possible overpayment',
      },
    ],
    lessonLink: '/calculators/tax',
    lessonLabel: 'Open Tax Calculator',
  },
  {
    id: 'stock-exchange',
    name: 'Investment Exchange',
    short: 'Markets',
    icon: TrendingUp,
    x: 390,
    y: 250,
    color: '#4f46e5',
    bgClass: 'from-indigo-600 to-purple-600',
    prompt: 'Handling Market Drops Calmly',
    scenario: 'Your diversified Nifty 50 index SIP dips 12% during a temporary global slowdown. What is your plan?',
    options: [
      {
        label: 'Stay invested & keep SIP running (rupee-cost averaging)',
        outcome: 'Disciplined! Lower prices buy MORE units automatically, historically rewarding patient long-term investors.',
        good: true,
        delta: 'Compounding intact',
      },
      {
        label: 'Panic-sell everything immediately',
        outcome: 'Selling during temporary dips locks in paper losses and misses the recovery days.',
        good: false,
        delta: 'Loss locked in',
      },
    ],
    lessonLink: '/playground',
    lessonLabel: 'Open Investment Playground',
  },
  {
    id: 'cyber-hq',
    name: 'Cyber Safety HQ',
    short: 'Cyber HQ',
    icon: ShieldAlert,
    x: 590,
    y: 265,
    color: '#e11d48',
    bgClass: 'from-rose-600 to-red-500',
    prompt: 'Zero-Second Fraud Response',
    scenario: 'A caller claims your SIM will be blocked in 2 hours and asks for the 6-digit OTP to "verify KYC".',
    options: [
      {
        label: 'Hang up immediately & dial 1930 if money moves',
        outcome: 'Hero instinct! Banks and telecom firms NEVER ask for OTPs or UPI PINs over a phone call.',
        good: true,
        delta: 'Scam blocked',
      },
      {
        label: 'Read out the OTP quickly to keep the SIM active',
        outcome: 'Dangerous! That OTP could authorize a bank transfer or account takeover within seconds.',
        good: false,
        delta: 'Account compromised',
      },
    ],
    lessonLink: '/scam-detective',
    lessonLabel: 'Play Scam Detective',
  },
];

export function FinancialCityPage() {
  const { state, markCityBuilding } = useApp();
  const [activeId, setActiveId] = useState<string>(DISTRICTS[0].id);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const [celebrate, setCelebrate] = useState(false);

  const active = DISTRICTS.find((d) => d.id === activeId) ?? DISTRICTS[0];
  const visitedSet = new Set(state.cityVisited);

  const selectDistrict = (id: string) => {
    playSound('click');
    setActiveId(id);
    setPickedIdx(null);
  };

  const handleChoice = (idx: number) => {
    setPickedIdx(idx);
    const chosen = active.options[idx];
    if (chosen.good) {
      playSound('success');
      if (!visitedSet.has(active.id)) {
        markCityBuilding(active.id);
        setCelebrate(true);
        window.setTimeout(() => setCelebrate(false), 2400);
      }
    } else {
      playSound('error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <CelebrationBurst active={celebrate} />

      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <RobotMascot
            mood={pickedIdx === null ? 'wave' : active.options[pickedIdx].good ? 'celebrate' : 'alert'}
            size={68}
          />
          <div>
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Virtual Financial City · {state.cityVisited.length}/{DISTRICTS.length} districts mastered (+40 XP each)
            </p>
            <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              Explore PocketSaathi City
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Tap any illustrated building on the map to practice real banking, tax, insurance &amp; market decisions.
            </p>
          </div>
        </div>
        <Link to="/labs" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline self-start">
          ← All Labs
        </Link>
      </header>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Interactive City Map (SVG) */}
        <div className="lg:col-span-7 bg-gradient-to-b from-sky-100 via-emerald-50 to-teal-100 dark:from-slate-900 dark:via-emerald-950/35 dark:to-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-sm">
          <svg viewBox="0 0 700 360" className="w-full h-auto" role="img" aria-label="Interactive PocketSaathi Virtual Financial City map">
            {/* Soft sun & clouds */}
            <circle cx="620" cy="48" r="24" fill="#fbbf24" opacity="0.55" />
            <ellipse cx="140" cy="48" rx="44" ry="16" fill="white" opacity="0.55" />
            <ellipse cx="430" cy="40" rx="52" ry="14" fill="white" opacity="0.4" />

            {/* Roads connecting buildings */}
            <path d="M120 120 L330 95 L540 120 L590 265 L390 250 L170 255 Z" fill="none" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="14" strokeLinejoin="round" />
            <path d="M120 120 L330 95 L540 120 L590 265 L390 250 L170 255 Z" fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="2" strokeDasharray="10 10" />
            <path d="M330 95 L390 250" fill="none" stroke="#94a3b8" strokeOpacity="0.35" strokeWidth="10" />

            {/* Buildings */}
            {DISTRICTS.map((d) => {
              const isSelected = d.id === activeId;
              const isDone = visitedSet.has(d.id);
              return (
                <g
                  key={d.id}
                  transform={`translate(${d.x}, ${d.y})`}
                  onClick={() => selectDistrict(d.id)}
                  className="cursor-pointer group"
                  role="button"
                  tabIndex={0}
                  aria-label={`Visit ${d.name}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') selectDistrict(d.id);
                  }}
                >
                  {isSelected && (
                    <circle r="48" fill={d.color} opacity="0.22" className="animate-pulse" />
                  )}
                  <rect
                    x="-36"
                    y="-32"
                    width="72"
                    height="58"
                    rx="14"
                    fill={d.color}
                    stroke={isSelected ? '#ffffff' : 'rgba(255,255,255,0.4)'}
                    strokeWidth={isSelected ? '4' : '2'}
                  />
                  {/* Roof accent */}
                  <polygon points="-40,-28 0,-52 40,-28" fill={d.color} opacity="0.88" />
                  {/* Windows */}
                  <rect x="-20" y="-16" width="12" height="12" rx="3" fill="white" opacity="0.85" />
                  <rect x="8" y="-16" width="12" height="12" rx="3" fill="white" opacity="0.85" />
                  <rect x="-7" y="4" width="14" height="22" rx="3" fill="rgba(15,23,42,0.45)" />
                  {/* Done checkmark badge */}
                  {isDone && (
                    <g transform="translate(28, -32)">
                      <circle r="11" fill="#10b981" stroke="#fff" strokeWidth="2" />
                      <path d="M-4 0 L-1 3 L5 -4" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  )}
                  {/* Label pill */}
                  <rect x="-46" y="34" width="92" height="22" rx="11" fill="rgba(15,23,42,0.82)" />
                  <text
                    x="0"
                    y="49"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="system-ui, sans-serif"
                  >
                    {d.short}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Accessible district buttons strip */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-4">
            {DISTRICTS.map((d) => {
              const isDone = visitedSet.has(d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => selectDistrict(d.id)}
                  className={`px-2 py-2 rounded-xl text-[11px] font-semibold border transition-all flex items-center justify-center gap-1 ${
                    d.id === activeId
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : isDone
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                        : 'bg-white/90 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {isDone && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                  <span className="truncate">{d.short}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active District Decision Card */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-5 shadow-md ps-pop-in">
          <div className={`rounded-2xl bg-gradient-to-br ${active.bgClass} text-white p-5 space-y-1`}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-white/85">{active.prompt}</p>
              {visitedSet.has(active.id) && (
                <span className="text-[11px] font-bold inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                </span>
              )}
            </div>
            <h2 className="font-display text-xl font-extrabold">{active.name}</h2>
          </div>

          <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
            {active.scenario}
          </p>

          <div className="space-y-3">
            {active.options.map((opt, idx) => {
              const selected = pickedIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChoice(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all text-sm ${
                    selected
                      ? opt.good
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                        : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100 ps-shake'
                      : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <p className="font-semibold">{opt.label}</p>
                  {selected && (
                    <div className="mt-2 pt-2 border-t border-black/10 dark:border-white/10 space-y-1 text-xs">
                      <p className="font-mono font-bold">{opt.delta}</p>
                      <p className="leading-relaxed opacity-90">{opt.outcome}</p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
            <Link
              to={active.lessonLink}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              {active.lessonLabel}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => {
                const i = DISTRICTS.findIndex((d) => d.id === active.id);
                selectDistrict(DISTRICTS[(i + 1) % DISTRICTS.length].id);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold"
            >
              Next District →
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
