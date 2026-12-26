export interface LifeScenarioChoice {
  label: string;
  tag: 'Smart' | 'Balanced' | 'Risky';
  immediateImpact: number; // + gain / - upfront cash hit
  monthlyDelta: number; // ongoing monthly + savings / - EMI or expense
  summary: string;
  lesson: string;
  annualReturnPct: number; // compounding rate applied to positive monthly savings
}

export interface LifeScenarioItem {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  startingSavings: number;
  context: string;
  choices: [LifeScenarioChoice, LifeScenarioChoice];
}

export const LIFE_SCENARIOS: LifeScenarioItem[] = [
  {
    id: 'first-salary',
    title: 'First Salary',
    subtitle: '₹40,000/month credit hits your bank account',
    emoji: '💼',
    startingSavings: 15000,
    context: 'Your first paycheck just arrived! How do you handle the first 6 months?',
    choices: [
      {
        label: 'Auto-save 25% & build emergency fund first',
        tag: 'Smart',
        immediateImpact: 0,
        monthlyDelta: 10000,
        annualReturnPct: 9,
        summary: '₹10,000/month automatically moves to savings/SIP on salary day.',
        lesson: 'Paying yourself first prevents lifestyle creep from eating your entire income.',
      },
      {
        label: 'Upgrade phone on EMI & spend whatever remains',
        tag: 'Risky',
        immediateImpact: -8000,
        monthlyDelta: 1500,
        annualReturnPct: 4,
        summary: 'High lifestyle upgrades leave only ₹1,500/month saved.',
        lesson: 'Fixed EMIs on depreciating gadgets shrink your freedom for years.',
      },
    ],
  },
  {
    id: 'monthly-budgeting',
    title: 'Monthly Budgeting',
    subtitle: 'Splitting ₹55,000 between Needs, Wants & Future',
    emoji: '📊',
    startingSavings: 30000,
    context: 'Rent, Swiggy, weekend trips, and bills all compete for the same salary.',
    choices: [
      {
        label: 'Follow 50/30/20 with automated transfers',
        tag: 'Smart',
        immediateImpact: 0,
        monthlyDelta: 11000,
        annualReturnPct: 10,
        summary: 'Steady ₹11,000/month invested automatically.',
        lesson: 'Consistent systems beat willpower at the end of the month.',
      },
      {
        label: 'Track nothing & save "whatever is left"',
        tag: 'Risky',
        immediateImpact: 0,
        monthlyDelta: 2500,
        annualReturnPct: 4,
        summary: 'Leakage from impulse orders leaves barely ₹2,500/month.',
        lesson: 'Untracked small daily spends quietly cross ₹8,000+/month.',
      },
    ],
  },
  {
    id: 'buying-vehicle',
    title: 'Buying a Vehicle',
    subtitle: '₹1.2L commuter bike vs ₹9L financed car',
    emoji: '🚗',
    startingSavings: 150000,
    context: 'Your daily commute is 10 km in city traffic. You want reliable transport.',
    choices: [
      {
        label: 'Buy sensible ₹1.2L bike / used hatch in cash',
        tag: 'Smart',
        immediateImpact: -120000,
        monthlyDelta: 14000,
        annualReturnPct: 11,
        summary: 'No loan EMI; invests ₹14,000/month saved vs a car EMI + fuel.',
        lesson: 'Low fixed transport costs supercharge early wealth building.',
      },
      {
        label: 'Take ₹7.5L 5-year car loan with ₹1.5L down',
        tag: 'Balanced',
        immediateImpact: -150000,
        monthlyDelta: 2000,
        annualReturnPct: 7,
        summary: 'EMI + insurance + fuel takes ~₹19,000/month.',
        lesson: 'Always calculate Total Cost of Ownership (EMI + fuel + insurance + servicing).',
      },
    ],
  },
  {
    id: 'education-loan',
    title: 'Education Loan',
    subtitle: 'Managing a ₹6L student loan after graduation',
    emoji: '🎓',
    startingSavings: 25000,
    context: 'You started earning ₹50,000/month and your education loan EMI begins.',
    choices: [
      {
        label: 'Pay EMI + extra ₹3,000/month prepayment',
        tag: 'Smart',
        immediateImpact: 0,
        monthlyDelta: 9000,
        annualReturnPct: 9.5,
        summary: 'Clears high-interest loan years earlier, freeing future cash flow.',
        lesson: 'Prepaying loans early saves huge compound interest and cuts stress.',
      },
      {
        label: 'Extend tenure to minimum EMI only',
        tag: 'Risky',
        immediateImpact: 0,
        monthlyDelta: 4500,
        annualReturnPct: 6,
        summary: 'Smaller monthly bite, but interest piles up significantly.',
        lesson: 'Minimum payments keep debt hanging over your 20s and 30s.',
      },
    ],
  },
  {
    id: 'emergency-expenses',
    title: 'Emergency Expenses',
    subtitle: 'Sudden ₹65,000 hospital or repair bill',
    emoji: '🛡️',
    startingSavings: 120000,
    context: 'An unexpected expense lands overnight and must be paid within 24 hours.',
    choices: [
      {
        label: 'Use dedicated emergency fund + health cover',
        tag: 'Smart',
        immediateImpact: -25000,
        monthlyDelta: 7500,
        annualReturnPct: 8,
        summary: 'Health insurance absorbs most cost; zero debt taken.',
        lesson: 'Emergency funds + health insurance turn financial crises into minor bumps.',
      },
      {
        label: 'Swipe credit card & pay minimum due (36% APR)',
        tag: 'Risky',
        immediateImpact: -65000,
        monthlyDelta: 1000,
        annualReturnPct: 4,
        summary: 'Revolving card interest rapidly drains monthly income.',
        lesson: 'Never use high-interest credit card debt or instant loan apps as an emergency plan.',
      },
    ],
  },
  {
    id: 'buying-house',
    title: 'Buying a House',
    subtitle: 'Rent & invest vs high-EMI early purchase',
    emoji: '🏠',
    startingSavings: 800000,
    context: 'Rent is ₹22,000/month while a similar home EMI would be ₹58,000/month.',
    choices: [
      {
        label: 'Rent smartly & invest ₹25,000/mo difference for 10 yrs',
        tag: 'Smart',
        immediateImpact: 0,
        monthlyDelta: 25000,
        annualReturnPct: 11,
        summary: 'Builds a massive down-payment corpus with flexibility.',
        lesson: 'Buy a home when you plan to stay long-term AND keep EMI comfortably under 35% of income.',
      },
      {
        label: 'Stretch EMI to 55% of income with minimal reserve',
        tag: 'Risky',
        immediateImpact: -700000,
        monthlyDelta: 3500,
        annualReturnPct: 6,
        summary: 'House-rich but cash-tight — vulnerable to rate hikes or job loss.',
        lesson: 'Always keep 6 months of EMIs + expenses liquid even after a down payment.',
      },
    ],
  },
  {
    id: 'marriage-planning',
    title: 'Marriage Planning',
    subtitle: '₹6L budget celebration vs ₹18L loan-funded event',
    emoji: '💍',
    startingSavings: 650000,
    context: 'Wedding planning is exciting, with plenty of social pressure to overspend.',
    choices: [
      {
        label: 'Celebrate warmly within ₹6L saved budget',
        tag: 'Smart',
        immediateImpact: -600000,
        monthlyDelta: 18000,
        annualReturnPct: 10.5,
        summary: 'Start married life completely debt-free with strong savings pace.',
        lesson: 'A joyful day should never create 5 years of personal loan stress.',
      },
      {
        label: 'Take ₹12L personal loan for a grand wedding',
        tag: 'Risky',
        immediateImpact: -650000,
        monthlyDelta: 2500,
        annualReturnPct: 5,
        summary: 'Heavy EMI eats away early family goals and travel.',
        lesson: 'Build a sinking fund 2–3 years ahead instead of borrowing for events.',
      },
    ],
  },
  {
    id: 'retirement-planning',
    title: 'Retirement Planning',
    subtitle: 'Starting at age 25 vs waiting until age 35',
    emoji: '🌅',
    startingSavings: 50000,
    context: 'Same ₹8,000/month invested — only the starting time changes.',
    choices: [
      {
        label: 'Start ₹8,000/month SIP today (full 10+ yrs compounding)',
        tag: 'Smart',
        immediateImpact: 0,
        monthlyDelta: 8000,
        annualReturnPct: 11.5,
        summary: 'Time multiplies your money far more than effort later.',
        lesson: 'Starting 10 years earlier often doubles your final retirement corpus.',
      },
      {
        label: 'Spend now, start saving ₹8,000/month 5 years later',
        tag: 'Risky',
        immediateImpact: 0,
        monthlyDelta: 3500,
        annualReturnPct: 7,
        summary: 'Loses critical early compounding years.',
        lesson: 'Delaying retirement investing forces you to save 2×–3× more later.',
      },
    ],
  },
  {
    id: 'investment-decisions',
    title: 'Investment Decisions',
    subtitle: 'Diversified index SIP vs "guaranteed" Telegram tip',
    emoji: '📈',
    startingSavings: 100000,
    context: 'A viral message promises "double your money in 90 days guaranteed."',
    choices: [
      {
        label: 'Stick with regulated SIP / PPF & verify SEBI registration',
        tag: 'Smart',
        immediateImpact: 0,
        monthlyDelta: 6500,
        annualReturnPct: 11,
        summary: 'Steady regulated compounding without scam risk.',
        lesson: 'Nobody can legally guarantee high market returns — verify on sebi.gov.in.',
      },
      {
        label: 'Chase unregulated "guaranteed double" tip',
        tag: 'Risky',
        immediateImpact: -85000,
        monthlyDelta: 1500,
        annualReturnPct: 4,
        summary: 'High likelihood of losing principal to a scam or pump-and-dump.',
        lesson: 'Protecting principal always comes before chasing fast returns.',
      },
    ],
  },
];

export function simulateTenYearComparison(
  startingSavings: number,
  choiceA: LifeScenarioChoice,
  choiceB: LifeScenarioChoice
) {
  let balA = Math.max(0, startingSavings + choiceA.immediateImpact);
  let balB = Math.max(0, startingSavings + choiceB.immediateImpact);
  const rA = choiceA.annualReturnPct / 12 / 100;
  const rB = choiceB.annualReturnPct / 12 / 100;
  const rows = [{ year: 'Now', A: Math.round(balA), B: Math.round(balB) }];
  for (let y = 1; y <= 10; y += 1) {
    for (let m = 0; m < 12; m += 1) {
      balA = Math.max(0, (balA + choiceA.monthlyDelta) * (1 + rA));
      balB = Math.max(0, (balB + choiceB.monthlyDelta) * (1 + rB));
    }
    rows.push({ year: `Y${y}`, A: Math.round(balA), B: Math.round(balB) });
  }
  return rows;
}
