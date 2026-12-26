import type { SkillLevel } from '../types';

export interface AdaptiveQuestion {
  id: string;
  topic: string;
  moduleId: string;
  level: SkillLevel;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/**
 * 10-topic adaptive onboarding question bank covering:
 * Saving, Budgeting, Banking, Digital Payments, Interest,
 * Loans, Investments, Insurance, Financial Fraud Awareness, and Taxes.
 * Each topic has Beginner, Intermediate, and Advanced items so the quiz adapts live!
 */
export const ADAPTIVE_TOPIC_ORDER = [
  'saving',
  'budgeting',
  'banking',
  'digital-payments',
  'interest',
  'loans',
  'investments',
  'insurance',
  'fraud',
  'taxes',
] as const;

export type AdaptiveTopic = (typeof ADAPTIVE_TOPIC_ORDER)[number];

export const ADAPTIVE_QUESTION_BANK: Record<AdaptiveTopic, AdaptiveQuestion[]> = {
  saving: [
    {
      id: 'ad-sav-1',
      topic: 'Saving',
      moduleId: 'saving-budgeting',
      level: 'Beginner',
      question: 'Before investing in stocks or mutual funds, what should every beginner build first?',
      options: [
        'A list of trending stock tips',
        'A 3–6 month emergency fund in a safe, liquid account',
        'A credit card with the highest limit',
        'A 10-year locked property loan',
      ],
      correctIndex: 1,
      explanation: 'An emergency fund protects you from unexpected medical bills or job gaps without forcing you to borrow or sell investments at a loss.',
    },
    {
      id: 'ad-sav-2',
      topic: 'Saving',
      moduleId: 'saving-budgeting',
      level: 'Intermediate',
      question: 'What is a "sinking fund"?',
      options: [
        'Money lost when a bank closes',
        'Setting aside small amounts monthly for known upcoming costs like fees or festivals',
        'A risky short-term crypto bet',
        'A penalty charged for withdrawing cash',
      ],
      correctIndex: 1,
      explanation: 'Sinking funds turn big predictable expenses (college fees, vehicle insurance, Diwali) into calm, stress-free monthly savings.',
    },
    {
      id: 'ad-sav-3',
      topic: 'Saving',
      moduleId: 'saving-budgeting',
      level: 'Advanced',
      question: 'Where is the smartest place to park an emergency fund in India?',
      options: [
        'Mid-cap equity mutual funds',
        'A mix of savings account and sweep-in/liquid FD for instant access and safety',
        'Borrowed cash kept at home',
        'Five-year locked ELSS tax-saver fund',
      ],
      correctIndex: 1,
      explanation: 'Emergency cash prioritizes safety and liquidity over high returns—you need it intact within hours during a crisis.',
    },
  ],
  budgeting: [
    {
      id: 'ad-bud-1',
      topic: 'Budgeting',
      moduleId: 'saving-budgeting',
      level: 'Beginner',
      question: 'In the popular 50/30/20 budgeting rule, what does the "20%" represent?',
      options: [
        'Online food delivery and movies',
        'Savings, emergency fund, and debt repayment',
        'Rent and electricity bills',
        'Festival shopping only',
      ],
      correctIndex: 1,
      explanation: '50% goes to Needs, 30% to Wants, and 20% to Savings/Debt Repayment—pay yourself first on payday.',
    },
    {
      id: 'ad-bud-2',
      topic: 'Budgeting',
      moduleId: 'saving-budgeting',
      level: 'Intermediate',
      question: 'If your income fluctuates each month (freelance or shop owner), what helps most?',
      options: [
        'Budgeting around your best month’s income',
        'Building a baseline budget around your lowest average month',
        'Ignoring expense tracking until year-end',
        'Paying bills using minimum card dues',
      ],
      correctIndex: 1,
      explanation: 'Anchoring essentials to your lowest reliable monthly income prevents shortfalls during slower business or gig months.',
    },
    {
      id: 'ad-bud-3',
      topic: 'Budgeting',
      moduleId: 'saving-budgeting',
      level: 'Advanced',
      question: 'Why does "lifestyle creep" quietly slow wealth building after a salary raise?',
      options: [
        'Banks reduce savings interest automatically after a raise',
        'Recurring wants rise as fast as income, leaving savings percentage stuck',
        'Tax slabs take away 100% of every raise',
        'Inflation only affects people with low incomes',
      ],
      correctIndex: 1,
      explanation: 'Directing at least half of every raise into savings or SIPs prevents higher EMIs and subscriptions from absorbing your growth.',
    },
  ],
  banking: [
    {
      id: 'ad-ban-1',
      topic: 'Banking',
      moduleId: 'banking-basics',
      level: 'Beginner',
      question: 'Which account is ideal for a student or first-time earner to avoid minimum-balance fees?',
      options: [
        'A business Current Account',
        'A zero-balance BSBDA or Salary savings account',
        'A high-balance private banking account',
        'An overdraft loan account',
      ],
      correctIndex: 1,
      explanation: 'BSBDA (Basic Savings Bank Deposit Account) and Salary accounts carry zero minimum-balance penalties.',
    },
    {
      id: 'ad-ban-2',
      topic: 'Banking',
      moduleId: 'banking-basics',
      level: 'Intermediate',
      question: 'Under DICGC rules in India, up to how much is insured per depositor per bank?',
      options: ['₹50,000', '₹1,00,000', '₹5,00,000', 'Unlimited'],
      correctIndex: 2,
      explanation: 'DICGC insures eligible deposits (principal + interest combined) up to ₹5 lakh per depositor per insured bank.',
    },
    {
      id: 'ad-ban-3',
      topic: 'Banking',
      moduleId: 'banking-basics',
      level: 'Advanced',
      question: 'What happens if you keep a bank account nominee updated?',
      options: [
        'The nominee automatically becomes the owner while you are alive',
        'The bank can smoothly settle your funds with your family as a trustee',
        'It doubles your FD interest rate',
        'It exempts you from KYC checks forever',
      ],
      correctIndex: 1,
      explanation: 'A nominee receives funds quickly on behalf of legal heirs, saving families months of stressful paperwork.',
    },
  ],
  'digital-payments': [
    {
      id: 'ad-dig-1',
      topic: 'Digital Payments',
      moduleId: 'digital-payments',
      level: 'Beginner',
      question: 'When do you need to enter your UPI PIN?',
      options: [
        'To receive a refund or prize money',
        'Only when sending money or approving a debit',
        'Whenever someone scans your QR code',
        'To check your friend’s UPI ID',
      ],
      correctIndex: 1,
      explanation: 'Golden rule: UPI PIN is strictly for sending money out—never enter it to receive money.',
    },
    {
      id: 'ad-dig-2',
      topic: 'Digital Payments',
      moduleId: 'digital-payments',
      level: 'Intermediate',
      question: 'If money is deducted in a failed UPI transfer and not auto-reversed quickly, what is best?',
      options: [
        'Send the payment again immediately twice',
        'Raise a dispute using the transaction UTR inside your app or bank',
        'Share your OTP with an online helpline number found on social media',
        'Uninstall the banking app forever',
      ],
      correctIndex: 1,
      explanation: 'NPCI defines automatic reversal windows; keep your UTR/reference ID and use the in-app or official bank dispute tracker.',
    },
    {
      id: 'ad-dig-3',
      topic: 'Digital Payments',
      moduleId: 'digital-payments',
      level: 'Advanced',
      question: 'What is the safest habit for recurring UPI AutoPay mandates?',
      options: [
        'Ignore them because apps automatically cancel unused subscriptions',
        'Audit your Mandate/AutoPay list monthly and pause ones you no longer need',
        'Approve every unknown collect mandate so apps stay active',
        'Raise the daily UPI limit to the maximum',
      ],
      correctIndex: 1,
      explanation: 'Forgetting free-trial AutoPay mandates is a common silent money leak; reviewing them takes 60 seconds a month.',
    },
  ],
  interest: [
    {
      id: 'ad-int-1',
      topic: 'Interest',
      moduleId: 'investing-foundations',
      level: 'Beginner',
      question: 'Why does compound interest grow faster than simple interest over time?',
      options: [
        'Banks give free bonuses every Friday',
        'You earn interest on both your original money and the interest already earned',
        'Compound interest ignores inflation completely',
        'It only works for loans, never for savings',
      ],
      correctIndex: 1,
      explanation: 'Compounding creates a snowball effect—time is the biggest multiplier when interest earns its own interest.',
    },
    {
      id: 'ad-int-2',
      topic: 'Interest',
      moduleId: 'investing-foundations',
      level: 'Intermediate',
      question: 'By the Rule of 72, roughly how long does ₹10,000 take to double at 8% annual return?',
      options: ['4 years', '9 years', '18 years', '24 years'],
      correctIndex: 1,
      explanation: 'Divide 72 by the annual return rate: 72 ÷ 8 = ~9 years to double.',
    },
    {
      id: 'ad-int-3',
      topic: 'Interest',
      moduleId: 'investing-foundations',
      level: 'Advanced',
      question: 'If your FD earns 6.5% before tax and inflation is 6%, what is happening to your real buying power?',
      options: [
        'It doubles every 5 years',
        'After tax, your real purchasing power may actually stay flat or shrink slightly',
        'It grows at 12.5% per year',
        'Inflation never affects fixed deposits',
      ],
      correctIndex: 1,
      explanation: 'Always check Real Return = Post-tax Return − Inflation to know whether wealth is truly growing.',
    },
  ],
  loans: [
    {
      id: 'ad-loa-1',
      topic: 'Loans',
      moduleId: 'loans-credit',
      level: 'Beginner',
      question: 'If you pay only the "Minimum Amount Due" on a credit card bill, what happens?',
      options: [
        'No interest is ever charged',
        'Very high monthly interest applies to the remaining unpaid balance',
        'Your credit limit doubles automatically',
        'The bank forgives the rest after 3 months',
      ],
      correctIndex: 1,
      explanation: 'Always pay the Total Amount Due before the due date to avoid 30–40%+ annualized card interest.',
    },
    {
      id: 'ad-loa-2',
      topic: 'Loans',
      moduleId: 'loans-credit',
      level: 'Intermediate',
      question: 'What usually signals a healthy credit (CIBIL) score in India?',
      options: ['Under 500', 'Around 600', '750 and above', 'Above 1,200'],
      correctIndex: 2,
      explanation: 'A score of 750+ generally unlocks better loan approval chances and lower interest rates (scores range 300–900).',
    },
    {
      id: 'ad-loa-3',
      topic: 'Loans',
      moduleId: 'loans-credit',
      level: 'Advanced',
      question: 'Which repayment strategy mathematically saves the most total interest across multiple loans?',
      options: [
        'Paying the smallest loan first (Snowball)',
        'Paying extra toward the highest-interest loan first (Avalanche)',
        'Skipping alternate EMIs',
        'Taking a fresh personal loan for every card bill',
      ],
      correctIndex: 1,
      explanation: 'The Avalanche method attacks the costliest interest rate first, minimizing total rupees lost to interest.',
    },
  ],
  investments: [
    {
      id: 'ad-inv-1',
      topic: 'Investments',
      moduleId: 'mutual-funds-markets',
      level: 'Beginner',
      question: 'What does SIP stand for in Indian personal finance?',
      options: [
        'Savings Insurance Policy',
        'Systematic Investment Plan',
        'Single Interest Payout',
        'Secure Income Portal',
      ],
      correctIndex: 1,
      explanation: 'A SIP lets you invest a fixed rupee amount regularly (even ₹500/month) into a mutual fund to build discipline.',
    },
    {
      id: 'ad-inv-2',
      topic: 'Investments',
      moduleId: 'mutual-funds-markets',
      level: 'Intermediate',
      question: 'Why do beginners often prefer low-cost Direct Index Funds over chasing hot stock tips?',
      options: [
        'Index funds guarantee 25% return every year',
        'They diversify across many companies with lower expense ratios and no guesswork',
        'They have zero market ups and downs',
        'They are exempt from KYC rules',
      ],
      correctIndex: 1,
      explanation: 'Diversification spreads company risk, and lower fees mean more compounding stays in your pocket.',
    },
    {
      id: 'ad-inv-3',
      topic: 'Investments',
      moduleId: 'mutual-funds-markets',
      level: 'Advanced',
      question: 'How does a Direct mutual fund plan differ from a Regular plan of the exact same fund?',
      options: [
        'Direct plans hold completely different companies',
        'Direct plans skip distributor commission, resulting in a lower expense ratio',
        'Regular plans are guaranteed by SEBI',
        'Direct plans are only for retired citizens',
      ],
      correctIndex: 1,
      explanation: 'Over 10–20 years, even a 0.5–1% lower annual expense ratio creates meaningful extra wealth through compounding.',
    },
  ],
  insurance: [
    {
      id: 'ad-ins-1',
      topic: 'Insurance',
      moduleId: 'insurance-protection',
      level: 'Beginner',
      question: 'What is the primary purpose of health insurance?',
      options: [
        'To double your savings quickly',
        'To protect family savings from sudden large hospital bills',
        'To replace your monthly salary forever',
        'To avoid opening a bank account',
      ],
      correctIndex: 1,
      explanation: 'One hospitalization can wipe out years of savings—health insurance transfers that financial shock.',
    },
    {
      id: 'ad-ins-2',
      topic: 'Insurance',
      moduleId: 'insurance-protection',
      level: 'Intermediate',
      question: 'Who genuinely needs a pure Term Life Insurance policy?',
      options: [
        'Anyone with financial dependents relying on their income',
        'Every school student with no dependents',
        'Only people who want stock market returns',
        'No one, if they own a credit card',
      ],
      correctIndex: 0,
      explanation: 'Term life provides high, affordable protection solely to support dependents if the earning member passes away.',
    },
    {
      id: 'ad-ins-3',
      topic: 'Insurance',
      moduleId: 'insurance-protection',
      level: 'Advanced',
      question: 'Why should you check "room-rent limits" and "waiting periods" before buying health cover?',
      options: [
        'They decide your hospital food menu',
        'Exceeding room-rent caps can cause proportionate deductions across the whole bill',
        'Waiting periods increase your interest rate',
        'They only matter for travel insurance',
      ],
      correctIndex: 1,
      explanation: 'A low room-rent cap triggers proportionate cuts on doctor and surgery charges too—reading fine print avoids claim shocks.',
    },
  ],
  fraud: [
    {
      id: 'ad-fra-1',
      topic: 'Fraud Awareness',
      moduleId: 'fraud-safety',
      level: 'Beginner',
      question: 'A stranger promises "Guaranteed 5% daily profit" on WhatsApp if you send ₹2,000 first. What is it?',
      options: [
        'A genuine RBI startup scheme',
        'A high-risk scam / Ponzi trap—block and ignore',
        'A government scholarship',
        'A safe fixed deposit',
      ],
      correctIndex: 1,
      explanation: 'No legitimate investment guarantees fast daily returns. Urgency and secrecy are classic scam signals.',
    },
    {
      id: 'ad-fra-2',
      topic: 'Fraud Awareness',
      moduleId: 'fraud-safety',
      level: 'Intermediate',
      question: 'Money was just stolen from your bank account via a phishing link. What is the official first helpline in India?',
      options: ['1930 (National Cyber Crime Helpline)', 'Call the scammer back', 'Wait 60 days silently', 'Post your ATM PIN online for help'],
      correctIndex: 0,
      explanation: 'Calling 1930 and reporting at cybercrime.gov.in immediately maximizes the chance of freezing stolen funds in transit.',
    },
    {
      id: 'ad-fra-3',
      topic: 'Fraud Awareness',
      moduleId: 'fraud-safety',
      level: 'Advanced',
      question: 'Someone on a video call claims to be police placing you under "Digital Arrest" and asks for a transfer. What should you do?',
      options: [
        'Stay on the call and transfer money to clear your name',
        'Hang up—Indian law enforcement never conducts digital arrests or asks for verification transfers',
        'Install the remote screen-sharing app they recommend',
        'Send your Aadhaar and bank balance screenshot',
      ],
      correctIndex: 1,
      explanation: '"Digital arrest" is a known scam. Disconnect immediately and report on 1930 / cybercrime.gov.in.',
    },
  ],
  taxes: [
    {
      id: 'ad-tax-1',
      topic: 'Taxes',
      moduleId: 'taxes-compliance',
      level: 'Beginner',
      question: 'Which document links your taxes and PAN across jobs, banks, and investments in India?',
      options: ['Your college ID card', 'Form 26AS / AIS on the Income Tax e-Filing portal', 'Your ATM slip', 'Your UPI QR code'],
      correctIndex: 1,
      explanation: 'Form 26AS and AIS summarize TDS, interest, and major transactions reported against your PAN.',
    },
    {
      id: 'ad-tax-2',
      topic: 'Taxes',
      moduleId: 'taxes-compliance',
      level: 'Intermediate',
      question: 'Why might a young earner still file an Income Tax Return (ITR) even if tax payable is zero?',
      options: [
        'To claim TDS refunds and keep clean proof of income for loans or visas',
        'It doubles their bank balance',
        'ITR replaces KYC at banks',
        'Only pensioners are allowed to file ITR',
      ],
      correctIndex: 0,
      explanation: 'Filing ITR creates verified income history and recovers any excess TDS deducted by employers or banks.',
    },
    {
      id: 'ad-tax-3',
      topic: 'Taxes',
      moduleId: 'taxes-compliance',
      level: 'Advanced',
      question: 'How should you decide between the Old and New income tax regimes in India?',
      options: [
        'Always pick the one your neighbor chose',
        'Compare actual tax payable after eligible deductions under both on the official portal calculator',
        'The New regime charges double tax automatically',
        'Deductions always make Old regime zero tax',
      ],
      correctIndex: 1,
      explanation: 'Use the official Income Tax portal calculator each year—which regime wins depends on your actual eligible deductions and current slabs.',
    },
  ],
};

/**
 * Picks the next question adaptively based on the learner's running accuracy
 * and self-reported starting experience.
 */
export function pickAdaptiveQuestion(
  topic: AdaptiveTopic,
  targetLevel: SkillLevel
): AdaptiveQuestion {
  const pool = ADAPTIVE_QUESTION_BANK[topic];
  return pool.find((q) => q.level === targetLevel) ?? pool[0];
}

export function computeNextAdaptiveLevel(
  startingExperience: string,
  correctCount: number,
  answeredCount: number
): SkillLevel {
  if (answeredCount === 0) {
    if (startingExperience === 'confident') return 'Advanced';
    if (startingExperience === 'comfortable') return 'Intermediate';
    return 'Beginner';
  }
  const accuracy = correctCount / answeredCount;
  if (answeredCount >= 2 && accuracy >= 0.8) return 'Advanced';
  if (accuracy >= 0.45) return 'Intermediate';
  return 'Beginner';
}
