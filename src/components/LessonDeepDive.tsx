import { useMemo, useState } from 'react';
import {
  Brain,
  Clock,
  Landmark,
  Lightbulb,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { FeatureLesson, ModuleInfo } from '../types';
import { useApp } from '../context/AppContext';
import { useTranslatedList } from '../lib/translator';
import { playSound } from '../utils/sound';

interface DeepDiveContent {
  mentalModelTitle: string;
  mentalModelRule: string;
  regulatorName: string;
  regulatorRole: string;
  proStrategy: string;
  commonTrap: string;
  reflectionPrompt: string;
  reflectionInsight: string;
  timeline: Array<{ horizon: string; label: string; detail: string; pct: number }>;
}

function buildModuleDeepDive(feature: FeatureLesson, mod: ModuleInfo): DeepDiveContent {
  const refAuthority = feature.references[0]?.authority;

  switch (mod.id) {
    case 'saving-budgeting':
      return {
        mentalModelTitle: 'Pay Yourself First (Reverse Budgeting)',
        mentalModelRule:
          'Income − Savings = Spending. Automating even ₹1,000–₹3,000 on payday beats hoping money is left over on day 30.',
        regulatorName: refAuthority || 'RBI & DICGC Deposit Protection',
        regulatorRole:
          'Eligible savings and fixed deposits in scheduled banks are insured up to ₹5 lakh per depositor per bank by DICGC.',
        proStrategy:
          'Separate spending cash from your emergency fund in two accounts so daily UPI taps never drain your safety cushion.',
        commonTrap:
          'Treating "whatever remains at month-end" as savings—lifestyle inflation quietly absorbs surplus rupees every month.',
        reflectionPrompt:
          `If your monthly income suddenly dropped 30% tomorrow, how many weeks could "${feature.title}" keep essentials running smoothly?`,
        reflectionInsight:
          'A calm buffer turns emergencies into minor inconveniences—preventing high-interest credit card debt or forced borrowing.',
        timeline: [
          { horizon: 'Today', label: 'Track & Split', detail: 'Spot 1–2 leaky spends and set a fixed ₹ transfer rule.', pct: 22 },
          { horizon: '6 Months', label: 'First Cushion', detail: 'Automated saving builds a tangible ₹6k–₹30k buffer.', pct: 48 },
          { horizon: '2 Years', label: 'Full Safety Net', detail: '3–6 months of essentials sit safely outside daily UPI.', pct: 76 },
          { horizon: '5+ Years', label: 'Surplus Engine', detail: 'Habit frees cash every month to invest for real goals.', pct: 100 },
        ],
      };

    case 'banking-basics':
      return {
        mentalModelTitle: 'Float & Liquidity Ladder',
        mentalModelRule:
          'Match the account type to the time horizon: Savings for instant cash, Auto-sweep/FD for 3–12 months, RD/PPF for multi-year goals.',
        regulatorName: refAuthority || 'Reserve Bank of India (RBI)',
        regulatorRole:
          'RBI regulates KYC, zero-balance BSBDA rights, cheque clearing, deposit insurance (DICGC up to ₹5 lakh), and Integrated Ombudsman redressal.',
        proStrategy:
          'Always verify account balance alerts, keep a nominated beneficiary updated, and compare real post-tax FD yields before locking money.',
        commonTrap:
          'Leaving ₹2–3 lakh idle in a 2.7% savings account for years—inflation quietly erodes real purchasing power every single year.',
        reflectionPrompt:
          `Is your current bank setup making "${feature.title}" effortless—and have you added a nominee on every account?`,
        reflectionInsight:
          'A nominee costs ₹0 to add but saves families months of paperwork during unexpected emergencies.',
        timeline: [
          { horizon: 'Today', label: 'Verify Basics', detail: 'Confirm SMS alerts, KYC status, and nominee details.', pct: 25 },
          { horizon: '6 Months', label: 'Optimize Idle Cash', detail: 'Shift surplus funds into short FDs or sweep-in accounts.', pct: 52 },
          { horizon: '2 Years', label: 'Clean Banking History', detail: 'Steady cashflow boosts future loan eligibility & terms.', pct: 78 },
          { horizon: '5+ Years', label: 'Zero Fee Drift', detail: 'Avoid minimum-balance penalties and dormant accounts.', pct: 100 },
        ],
      };

    case 'digital-payments':
    case 'fraud-safety':
      return {
        mentalModelTitle: 'Zero-Trust Pause (10-Second Rule)',
        mentalModelRule:
          'UPI PIN is ONLY for sending money—never for receiving refunds, lotteries, or KYC updates. Pause 10 seconds whenever someone creates urgency.',
        regulatorName: refAuthority || 'NPCI, RBI & Cybercrime Helpline 1930',
        regulatorRole:
          'Report unauthorized digital transactions to your bank immediately and dial 1930 / cybercrime.gov.in to trigger rapid fund-freeze requests.',
        proStrategy:
          'Enable two-factor authentication, set daily UPI/card limits below your account balance, and verify merchant names before entering your PIN.',
        commonTrap:
          'Scanning an unknown QR code or clicking "Update KYC" SMS links during stressful moments like late-night calls.',
        reflectionPrompt:
          `If a caller claims to be your bank and cites "${feature.title}" urging action in 2 minutes, what exact first step protects you?`,
        reflectionInsight:
          'Hang up cleanly and call the official helpline number printed on the back of your card or official bank app—never the caller’s number.',
        timeline: [
          { horizon: 'Today', label: 'Harden Limits', detail: 'Cap UPI/international card limits and turn on alerts.', pct: 30 },
          { horizon: '6 Months', label: 'Pattern Memory', detail: 'Instantly recognize fake collect requests & phishing URLs.', pct: 58 },
          { horizon: '2 Years', label: 'Family Firewall', detail: 'Coach parents/seniors so the whole household stays safe.', pct: 82 },
          { horizon: '5+ Years', label: 'Zero Fraud Loss', detail: 'Digital speed without sacrificing hard-earned savings.', pct: 100 },
        ],
      };

    case 'credit-loans':
      return {
        mentalModelTitle: 'Good Debt vs. Expensive Debt Ratio',
        mentalModelRule:
          'Keep total EMIs comfortably under 30–35% of take-home income. Never pay only "Minimum Amount Due" on credit cards (36%–42% APR).',
        regulatorName: refAuthority || 'RBI Fair Practices Code & Credit Bureaus',
        regulatorRole:
          'You are entitled to one free annual credit report from RBI-licensed bureaus (CIBIL, Experian, Equifax, CRIF) to spot errors early.',
        proStrategy:
          'Compare reducing-balance APR, processing fees, and prepayment penalties—never judge a loan only by "low monthly EMI."',
        commonTrap:
          'Stacking small BNPL/instant-app EMIs that silently shrink your monthly cashflow and hurt credit score utilization.',
        reflectionPrompt:
          `Before committing to a loan linked to "${feature.title}", how much total interest will you pay compared to the principal?`,
        reflectionInsight:
          'Seeing the total ₹ interest cost often saves lakhs—either by boosting down payment or choosing a shorter tenure.',
        timeline: [
          { horizon: 'Today', label: 'Check Total Cost', detail: 'Read APR, tenure, and foreclosure clauses before signing.', pct: 24 },
          { horizon: '6 Months', label: 'Score Discipline', detail: 'On-time auto-pay & <30% card usage build credit trust.', pct: 52 },
          { horizon: '2 Years', label: 'Prepayment Power', detail: 'Even 1 extra EMI/year cuts years off long loans.', pct: 80 },
          { horizon: '5+ Years', label: 'Debt-Light Freedom', detail: 'Lower borrowing rates save lakhs on home or business goals.', pct: 100 },
        ],
      };

    case 'insurance-protection':
      return {
        mentalModelTitle: 'Protect First, Multiply Second',
        mentalModelRule:
          'Keep insurance and investing separate: pure term life protects dependents’ income, health insurance protects savings from hospital bills.',
        regulatorName: refAuthority || 'IRDAI (Insurance Regulatory Authority)',
        regulatorRole:
          'IRDAI mandates a free-look period, transparent claim settlement rules, and the Insurance Ombudsman for disputed claims.',
        proStrategy:
          'Disclose every pre-existing condition honestly in proposal forms—truthful disclosures prevent painful claim rejections years later.',
        commonTrap:
          'Buying high-commission bundled plans for "money back" while staying under-insured against a ₹10 lakh medical emergency.',
        reflectionPrompt:
          `Who in your family would be financially affected if "${feature.title}" weren’t in place during a major setback?`,
        reflectionInsight:
          'Insurance isn’t meant to earn returns—it transfers catastrophic risk away from your family’s savings.',
        timeline: [
          { horizon: 'Today', label: 'Spot Gaps', detail: 'Review existing family cover, waiting periods & sub-limits.', pct: 25 },
          { horizon: '6 Months', label: 'Active Shield', detail: 'Core health & life policies stay paid and nominee-verified.', pct: 55 },
          { horizon: '2 Years', label: 'Waiting Cleared', detail: 'No-claim bonus grows & policy continuity strengthens.', pct: 82 },
          { horizon: '5+ Years', label: 'Wealth Unbroken', detail: 'Medical or life shocks never wipe out long-term investments.', pct: 100 },
        ],
      };

    case 'taxation-india':
      return {
        mentalModelTitle: 'Post-Tax Return Is the Only Real Return',
        mentalModelRule:
          'Compare Old vs. New Tax Regime using your actual deductions every year, and remember TDS is just advance tax—not a final calculation.',
        regulatorName: refAuthority || 'CBDT / Income Tax Department',
        regulatorRole:
          'Always reconcile Form 26AS and AIS on incometax.gov.in before filing ITR so salary, interest, and dividends match official records.',
        proStrategy:
          'Plan tax-saving deductions across April–January instead of rushing into unsuitable products every March.',
        commonTrap:
          'Ignoring FD interest or bank interest in ITR because "TDS was already cut"—mismatches trigger automated tax notices.',
        reflectionPrompt:
          `How does "${feature.title}" change your actual take-home ₹ after taxes—not just the headline number?`,
        reflectionInsight:
          'Knowing your tax slab lets you pick smarter products and keep thousands more rupees every financial year.',
        timeline: [
          { horizon: 'Today', label: 'Know Your Slab', detail: 'Map taxable income, exemptions, and AIS/26AS records.', pct: 26 },
          { horizon: '6 Months', label: 'Spread Decisions', detail: 'Pace eligible savings steadily rather than March panic.', pct: 54 },
          { horizon: '2 Years', label: 'Zero Notice Risk', detail: 'Clean on-time filings build verifiable income proofs.', pct: 80 },
          { horizon: '5+ Years', label: 'Tax-Efficient Wealth', detail: 'Compound returns stay intact with smart holding periods.', pct: 100 },
        ],
      };

    case 'investing-foundations':
    case 'mutual-funds-markets':
    case 'business-retirement':
    default:
      return {
        mentalModelTitle: 'Time in the Market Beats Timing It',
        mentalModelRule:
          'Real Wealth = (Nominal Return − Inflation − Fees − Taxes). Staying disciplined through dips multiplies compounding far more than guessing peaks.',
        regulatorName: refAuthority || 'SEBI / PFRDA Regulated Ecosystem',
        regulatorRole:
          'SEBI regulates mutual funds, brokers, and stock exchanges; PFRDA regulates NPS. Always verify registration numbers before investing.',
        proStrategy:
          'Diversify across debt, equity, and liquid goals using low-cost, regulated vehicles—and match every investment to a clear timeline.',
        commonTrap:
          'Chasing viral "guaranteed 25% monthly return" tips on social media or panic-selling quality funds during normal market dips.',
        reflectionPrompt:
          `If markets dropped 20% next month, would your plan around "${feature.title}" make you stay calm, buy steadily, or panic?`,
        reflectionInsight:
          'Short-term goals belong in safe debt/FDs; long-term goals (7+ years) earn the patience to ride out volatility.',
        timeline: [
          { horizon: 'Today', label: 'Match Horizon', detail: 'Link each ₹ invested to a clear goal & risk comfort.', pct: 20 },
          { horizon: '6 Months', label: 'Beat Inertia', detail: 'Steady monthly SIPs remove emotional guesswork.', pct: 46 },
          { horizon: '2 Years', label: 'Ride Volatility', detail: 'Rupee-cost averaging works quietly through market swings.', pct: 74 },
          { horizon: '5+ Years', label: 'Exponential Curve', detail: 'Returns begin earning their own returns every year.', pct: 100 },
        ],
      };
  }
}

export function LessonDeepDive({ feature, mod }: { feature: FeatureLesson; mod: ModuleInfo }) {
  const { state, openChatWithPrompt } = useApp();
  const [activePhase, setActivePhase] = useState(0);
  const [showInsight, setShowInsight] = useState(false);

  const deep = useMemo(() => buildModuleDeepDive(feature, mod), [feature, mod]);

  const translatableStrings = useMemo(
    () => [
      'Deep Concept Mastery',
      '4D Time-Lapse: How This Unfolds Over Time',
      deep.mentalModelTitle,
      deep.mentalModelRule,
      deep.regulatorName,
      deep.regulatorRole,
      deep.proStrategy,
      deep.commonTrap,
      deep.reflectionPrompt,
      deep.reflectionInsight,
    ],
    [deep]
  );

  const { items: tr } = useTranslatedList(translatableStrings, state.language);
  const heading = tr[0] || 'Deep Concept Mastery';
  const timelineHeading = tr[1] || '4D Time-Lapse: How This Unfolds Over Time';
  const mentalTitle = tr[2] || deep.mentalModelTitle;
  const mentalRule = tr[3] || deep.mentalModelRule;
  const regName = tr[4] || deep.regulatorName;
  const regRole = tr[5] || deep.regulatorRole;
  const proText = tr[6] || deep.proStrategy;
  const trapText = tr[7] || deep.commonTrap;
  const promptText = tr[8] || deep.reflectionPrompt;
  const insightText = tr[9] || deep.reflectionInsight;

  const currentStep = deep.timeline[activePhase] || deep.timeline[0];

  return (
    <section className="space-y-4 ps-4d-perspective">
      <div className="flex items-center justify-between gap-2 pt-2">
        <h2 className="font-brand text-xl font-bold text-slate-900 dark:text-slate-100 inline-flex items-center gap-2">
          <Brain className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          {heading}
        </h2>
        <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
          {feature.level} · Layer {mod.number}
        </span>
      </div>

      {/* 1. Interactive 4D Time-Lapse */}
      <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4 ps-4d-card">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
          <Clock className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          {timelineHeading}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {deep.timeline.map((step, idx) => (
            <button
              key={step.horizon}
              type="button"
              onClick={() => {
                playSound('click');
                setActivePhase(idx);
              }}
              className={`rounded-xl p-2.5 text-left border transition-all cursor-pointer ${
                activePhase === idx
                  ? 'bg-emerald-700 border-emerald-700 text-white shadow-md scale-[1.02]'
                  : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-400'
              }`}
            >
              <p className={`text-[10px] font-mono font-bold ${activePhase === idx ? 'text-amber-200' : 'text-slate-400'}`}>
                {step.horizon}
              </p>
              <p className="text-xs font-bold mt-0.5 leading-snug">{step.label}</p>
            </button>
          ))}
        </div>
        <div className="space-y-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200/70 dark:border-slate-700/60">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-emerald-700 dark:text-emerald-400">
              {currentStep.horizon} · {currentStep.label}
            </span>
            <span className="text-slate-500 tabular-nums">{currentStep.pct}% impact</span>
          </div>
          <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-sky-500 to-amber-400 rounded-full ps-concept-bar"
              style={{ width: `${currentStep.pct}%` }}
            />
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed pt-1">
            {currentStep.detail}
          </p>
        </div>
      </div>

      {/* 2. Mental Model & Indian Regulatory Context */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50/60 dark:from-emerald-950/40 dark:to-slate-900 border border-emerald-200/80 dark:border-emerald-800/60 rounded-2xl p-5 space-y-2 ps-4d-card">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Core Mental Model
          </p>
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {mentalTitle}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {mentalRule}
          </p>
        </div>

        <div className="bg-gradient-to-br from-sky-50 to-indigo-50/60 dark:from-sky-950/40 dark:to-slate-900 border border-sky-200/80 dark:border-sky-800/60 rounded-2xl p-5 space-y-2 ps-4d-card">
          <p className="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 inline-flex items-center gap-1.5">
            <Landmark className="w-3.5 h-3.5" /> Indian Regulatory Context
          </p>
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {regName}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {regRole}
          </p>
        </div>
      </div>

      {/* 3. Pro Strategy vs Common Trap */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-white/95 dark:bg-slate-900/95 border border-emerald-200/80 dark:border-emerald-900/70 rounded-2xl p-4 space-y-1.5">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" /> Pro Strategy
          </p>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {proText}
          </p>
        </div>
        <div className="bg-white/95 dark:bg-slate-900/95 border border-rose-200/80 dark:border-rose-900/70 rounded-2xl p-4 space-y-1.5">
          <p className="text-xs font-bold text-rose-700 dark:text-rose-400 inline-flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" /> Common Trap
          </p>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {trapText}
          </p>
        </div>
      </div>

      {/* 4. Think Deeper Reflection Prompt */}
      <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-5 space-y-3">
        <div className="flex items-start gap-2.5">
          <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Think Deeper
            </p>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
              {promptText}
            </p>
          </div>
        </div>
        {showInsight && (
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 bg-white/75 dark:bg-slate-900/60 rounded-xl p-3 border border-amber-200/70 dark:border-amber-800/50 ps-pop-in">
            {insightText}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
          <button
            type="button"
            onClick={() => {
              playSound('click');
              setShowInsight((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            {showInsight ? 'Hide Key Insight' : 'Reveal Key Insight'}
          </button>
          <button
            type="button"
            onClick={() => {
              playSound('robot');
              openChatWithPrompt(
                `Go deeper on "${feature.title}" (${mod.title}): explain the underlying Indian financial mechanism, one advanced tip, and a concrete ₹ case study.`
              );
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs font-bold cursor-pointer hover:bg-amber-100/60 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5" /> Ask AI Mentor to go deeper
          </button>
        </div>
      </div>
    </section>
  );
}
