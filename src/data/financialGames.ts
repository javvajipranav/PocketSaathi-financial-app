export interface GameChoice {
  label: string;
  detail: string;
  points: number;
  feedback: string;
  explanation: string;
  isBest?: boolean;
}

export interface GameRound {
  level: 1 | 2 | 3;
  prompt: string;
  contextAmount?: string;
  choices: GameChoice[];
}

export interface FinancialGameSpec {
  id: string;
  number: number;
  title: string;
  tagline: string;
  accent: string;
  icon: string;
  instructions: string;
  rewardXp: number;
  companionRoute?: string;
  companionLabel?: string;
  rounds: GameRound[];
}

export const FINANCIAL_GAMES: FinancialGameSpec[] = [
  {
    id: 'monthly-budget',
    number: 1,
    title: 'Monthly Budget Challenge',
    tagline: 'Balance fictional ₹30,000 salary across needs, wants & savings.',
    accent: 'from-amber-500 to-orange-500',
    icon: 'Wallet',
    instructions: 'Make 3 smart allocation choices for a fictional monthly salary. Aim for a 50/30/20 rhythm and zero debt rollover.',
    rewardXp: 120,
    companionRoute: '/budget-lab',
    companionLabel: 'Open Full Budget Lab',
    rounds: [
      {
        level: 1,
        contextAmount: 'Salary: ₹30,000 / mo (fictional)',
        prompt: 'Salary just hit your bank account! What is your very first move?',
        choices: [
          {
            label: 'Pay Yourself First (auto-save ₹6,000)',
            detail: 'Move 20% to savings before casual spending.',
            points: 40,
            isBest: true,
            feedback: 'Smart budgeter! You locked in your future first.',
            explanation: 'Automating 20% into savings on payday prevents lifestyle creep and guarantees progress.',
          },
          {
            label: 'Spend first, save whatever is left',
            detail: 'Wait until day 30 to check balance.',
            points: 10,
            feedback: 'Risky! Usually ₹0 is left by month-end.',
            explanation: 'Most people spend remaining balances subconsciously. Savings works best as a fixed bill to yourself.',
          },
          {
            label: 'Spend ₹12,000 on weekend sale',
            detail: 'Promise to cut food costs later.',
            points: 0,
            feedback: 'Oops — that eats 40% of your entire month!',
            explanation: 'Big impulse purchases early in the month force credit-card or borrowing pressure later.',
          },
        ],
      },
      {
        level: 2,
        contextAmount: 'Remaining: ₹24,000',
        prompt: 'Rent + groceries + commute cost ₹15,000. Friends invite you to a ₹5,000 concert.',
        choices: [
          {
            label: 'Set a ₹3,000 fun cap & skip expensive VIP',
            detail: 'Enjoy lower-cost outing and stay under budget.',
            points: 35,
            isBest: true,
            feedback: 'Balanced! Fun without breaking your plan.',
            explanation: 'Wants belong in the 30% bucket — you do not have to say no to joy, just match it to your cash flow.',
          },
          {
            label: 'Buy ₹5,000 concert pass on credit EMI',
            detail: 'Ignore processing fees.',
            points: 5,
            feedback: 'Watch out! Entertainment EMIs shrink next month.',
            explanation: 'Avoid borrowing for short-lived experiences when a budget-friendly alternative exists.',
          },
        ],
      },
      {
        level: 3,
        contextAmount: 'Surprise: ₹2,500 phone repair',
        prompt: 'Your screen cracks mid-month. How do you cover ₹2,500?',
        choices: [
          {
            label: 'Trim wants + dip slightly into buffer',
            detail: 'Pause food delivery for 2 weeks.',
            points: 35,
            isBest: true,
            feedback: 'Resilient recovery with zero debt!',
            explanation: 'Flexible wants act as a natural shock absorber before you even touch core emergency savings.',
          },
          {
            label: 'Take an instant loan app advance',
            detail: 'Quick money at high hidden fees.',
            points: 0,
            feedback: 'Danger! High-fee loan apps trap learners quickly.',
            explanation: 'Unregulated or high-APR short-term loans multiply a small ₹2,500 issue into a costly debt cycle.',
          },
        ],
      },
    ],
  },
  {
    id: 'savings-goal',
    number: 2,
    title: 'Savings Goal Challenge',
    tagline: 'Reach a fictional ₹36,000 laptop goal in 6 disciplined months.',
    accent: 'from-emerald-600 to-teal-500',
    icon: 'PiggyBank',
    instructions: 'Decide where to park short-term goal cash and dodge tempting detours across 3 escalating levels.',
    rewardXp: 120,
    companionRoute: '/calculators/savings-goal',
    companionLabel: 'Try Savings Calculator',
    rounds: [
      {
        level: 1,
        contextAmount: 'Target: ₹36,000 in 6 months',
        prompt: 'Where should you park money needed in just 6 months?',
        choices: [
          {
            label: 'Separate Recurring Deposit / Liquid Fund',
            detail: 'Safe, stable, easy to track.',
            points: 40,
            isBest: true,
            feedback: 'Spot on! Short-term goals need safety first.',
            explanation: 'Because you need the cash in 6 months, protecting principal beats chasing risky returns.',
          },
          {
            label: 'Volatile small-cap stocks',
            detail: 'Hope for a quick double.',
            points: 5,
            feedback: 'Too risky for a 6-month timeline!',
            explanation: 'Equity markets can dip 20% over a few months — never risk short-term goal money in volatile stocks.',
          },
        ],
      },
      {
        level: 2,
        contextAmount: 'Bonus received: ₹4,000',
        prompt: 'You receive a ₹4,000 festival gift. What speeds up your laptop goal?',
        choices: [
          {
            label: 'Split: ₹3,000 to goal + ₹1,000 treat',
            detail: 'Celebrate while cutting 2 weeks off target.',
            points: 35,
            isBest: true,
            feedback: 'Healthy balance — disciplined and motivating!',
            explanation: 'Directing most windfalls to goals keeps momentum high while preventing savings fatigue.',
          },
          {
            label: 'Spend all ₹4,000 on flash-sale accessories',
            detail: 'Delay the laptop anyway.',
            points: 5,
            feedback: 'Momentum lost!',
            explanation: 'Treating windfalls purely as extra spending keeps goal timelines stretching endlessly.',
          },
        ],
      },
      {
        level: 3,
        contextAmount: 'Month 5 · ₹30,000 saved',
        prompt: 'A seller offers a "0% EMI upgrade" ₹15,000 above your budget. Your move?',
        choices: [
          {
            label: 'Stick to the ₹36,000 planned laptop',
            detail: 'Buy debt-free next month.',
            points: 35,
            isBest: true,
            feedback: 'Goal smashed debt-free!',
            explanation: 'Upgrading just because EMI looks small expands total cost and locks up future monthly savings.',
          },
          {
            label: 'Stretch into a 12-month EMI upgrade',
            detail: 'Pay ₹15,000 more overall.',
            points: 5,
            feedback: 'EMI temptation got you.',
            explanation: 'Check total price rather than monthly installment size before agreeing to any upgrade.',
          },
        ],
      },
    ],
  },
  {
    id: 'scam-detective',
    number: 3,
    title: 'Scam Detective',
    tagline: 'Spot phishing SMS, fake KYC calls & OTP traps before clicking.',
    accent: 'from-rose-600 to-orange-500',
    icon: 'ShieldAlert',
    instructions: 'Inspect realistic fictional fraud alerts and identify the safest Indian cyber-defense action.',
    rewardXp: 140,
    companionRoute: '/scam-detective',
    companionLabel: 'Play All 6 Detective Cases',
    rounds: [
      {
        level: 1,
        prompt: 'SMS: "Your bank KYC expires in 2 hours! Click bit.ly/kyc-fast or account blocked."',
        choices: [
          {
            label: 'Ignore link, check official bank app directly',
            detail: 'Never tap shortened URLs in urgent SMS.',
            points: 40,
            isBest: true,
            feedback: 'Fraud blocked! Urgency + short link = classic phishing.',
            explanation: 'Banks never block accounts in 2 hours via shortened links. Always verify inside the official app.',
          },
          {
            label: 'Click link & enter customer ID to be safe',
            detail: 'Hurry before deadline.',
            points: 0,
            feedback: 'Trap triggered! Fake site steals credentials.',
            explanation: 'Phishing pages mimic bank logos perfectly to harvest login IDs, passwords, and OTPs.',
          },
        ],
      },
      {
        level: 2,
        prompt: 'Caller claims: "I mistakenly sent ₹5,000! Read the 6-digit OTP to refund it."',
        choices: [
          {
            label: 'Refuse OTP & hang up immediately',
            detail: 'Receiving money never requires OTP.',
            points: 40,
            isBest: true,
            feedback: 'Textbook defense!',
            explanation: 'OTPs authorize money LEAVING your account or logging in. Never share an OTP with anyone.',
          },
          {
            label: 'Share OTP because caller sounds polite',
            detail: 'Help them get money back fast.',
            points: 0,
            feedback: 'Account compromised!',
            explanation: 'Scammers rely on politeness and panic. Genuine reverse transfers happen through bank dispute channels.',
          },
        ],
      },
      {
        level: 3,
        prompt: 'If money IS stolen online in India, which official action comes first?',
        choices: [
          {
            label: 'Call 1930 & file on cybercrime.gov.in immediately',
            detail: 'Also alert bank fraud desk.',
            points: 30,
            isBest: true,
            feedback: 'Fast reporting improves recovery chances!',
            explanation: 'Calling India’s National Cyber Crime Helpline (1930) quickly helps freeze the beneficiary trail.',
          },
          {
            label: 'Wait 1 week to see if money returns',
            detail: 'No rush.',
            points: 0,
            feedback: 'Too late — scammers withdraw rapidly.',
            explanation: 'The first few golden hours matter most for freezing fraudulent UPI or bank transfers.',
          },
        ],
      },
    ],
  },
  {
    id: 'upi-safety',
    number: 4,
    title: 'UPI Safety Challenge',
    tagline: 'Master QR codes, UPI PIN rules & collect-request traps.',
    accent: 'from-sky-600 to-cyan-500',
    icon: 'Smartphone',
    instructions: 'Decide fast on 3 everyday UPI moments. Remember the golden rule: PIN = Pay!',
    rewardXp: 120,
    companionRoute: '/modules/digital-payments',
    companionLabel: 'Review Digital Payments',
    rounds: [
      {
        level: 1,
        prompt: 'A buyer on a classifieds site sends a QR code: "Scan & enter PIN to receive ₹8,000."',
        choices: [
          {
            label: 'Decline! Never scan/enter PIN to receive',
            detail: 'Block suspicious buyer.',
            points: 40,
            isBest: true,
            feedback: 'Saved ₹8,000! PIN only sends money.',
            explanation: 'UPI PIN is strictly for debiting money from your account, never for receiving payments.',
          },
          {
            label: 'Enter UPI PIN to claim the ₹8,000',
            detail: 'Trust the buyer screenshot.',
            points: 0,
            feedback: 'Oh no — ₹8,000 debited from YOU!',
            explanation: 'Fake buyers disguise payment requests as "receive money" QR codes.',
          },
        ],
      },
      {
        level: 2,
        prompt: 'You get an unknown ₹1,999 "Collect Request" pop-up with note "Cashback Approved".',
        choices: [
          {
            label: 'Reject & report spam in UPI app',
            detail: 'Cashback never asks for PIN approval.',
            points: 35,
            isBest: true,
            feedback: 'Zero loss! Spam collect rejected.',
            explanation: 'Legitimate rewards credit directly without collect requests asking for your PIN.',
          },
          {
            label: 'Tap Approve thinking cashback will arrive',
            detail: 'Looks official.',
            points: 0,
            feedback: 'Scam! Collect requests pull funds OUT.',
            explanation: 'Always read the exact verb on screen: "You are paying" means money leaves your bank.',
          },
        ],
      },
      {
        level: 3,
        prompt: 'A free coffee trial enables "UPI AutoPay ₹499/mo". How do you stay in control?',
        choices: [
          {
            label: 'Track & pause mandate inside AutoPay tab',
            detail: 'Review before renewal date.',
            points: 35,
            isBest: true,
            feedback: 'AutoPay mastered!',
            explanation: 'UPI AutoPay mandates are easy to cancel in-app anytime before the next billing cycle.',
          },
          {
            label: 'Ignore it and uninstall the coffee app',
            detail: 'Assume deleting stops billing.',
            points: 5,
            feedback: 'Deleting an app does NOT cancel AutoPay!',
            explanation: 'Mandates live at the UPI/bank level until you explicitly pause or revoke them.',
          },
        ],
      },
    ],
  },
  {
    id: 'investment-portfolio',
    number: 5,
    title: 'Investment Portfolio Simulator',
    tagline: 'Allocate fictional ₹1,00,000 across equity, debt, gold & cash.',
    accent: 'from-violet-600 to-indigo-600',
    icon: 'TrendingUp',
    instructions: 'Educational simulation only (fictional money). Practice diversification across market cycles — returns are never guaranteed.',
    rewardXp: 130,
    companionRoute: '/playground',
    companionLabel: 'Open ₹1L Playground',
    rounds: [
      {
        level: 1,
        contextAmount: 'Goal Horizon: 12 years (fictional ₹1L)',
        prompt: 'Which allocation best balances growth and cushion over 12 years?',
        choices: [
          {
            label: '60% Index Equity · 25% Debt · 10% Gold · 5% Cash',
            detail: 'Diversified across asset classes.',
            points: 40,
            isBest: true,
            feedback: 'Well-balanced diversification!',
            explanation: 'Mixing equity for long-term growth with debt/gold/cash reduces sharp drawdowns and emotional panic.',
          },
          {
            label: '100% into a single trending meme stock',
            detail: 'Go all-in for speed.',
            points: 0,
            feedback: 'Concentration risk is huge!',
            explanation: 'A single company can drop 70% permanently. Broad diversification protects your learning capital.',
          },
        ],
      },
      {
        level: 2,
        contextAmount: 'Simulated Market Crash: −22%',
        prompt: 'Markets drop 22% in a scary headline week. Your 12-year goal is far away.',
        choices: [
          {
            label: 'Stay calm & continue disciplined SIP',
            detail: 'Buy more units at lower prices.',
            points: 40,
            isBest: true,
            feedback: 'Diamond discipline! Long-term mindset wins.',
            explanation: 'Historically, panic-selling during crashes locks in temporary losses instead of letting compounding recover.',
          },
          {
            label: 'Sell everything at a loss immediately',
            detail: 'Promise to re-enter at the peak.',
            points: 0,
            feedback: 'Locked in the dip!',
            explanation: 'Timing both the exit and the bottom rarely works even for full-time professionals.',
          },
        ],
      },
      {
        level: 3,
        contextAmount: 'Direct vs Regular Mutual Fund',
        prompt: 'Same fund, same portfolio. Direct plan expense ratio is 0.4%, Regular is 1.4%.',
        choices: [
          {
            label: 'Understand the 1% yearly cost gap compounds',
            detail: 'Compare net costs before deciding.',
            points: 30,
            isBest: true,
            feedback: 'Sharp investor eye!',
            explanation: 'A 1% higher annual expense ratio can meaningfully reduce long-term wealth over 15–20 years.',
          },
          {
            label: 'Ignore fees — 1% sounds tiny',
            detail: 'Skip reading scheme factsheet.',
            points: 5,
            feedback: 'Small yearly fees snowball over decades!',
            explanation: 'Always check the expense ratio and exit load in the Scheme Information Document (SID).',
          },
        ],
      },
    ],
  },
  {
    id: 'emi-decision',
    number: 6,
    title: 'EMI Decision Game',
    tagline: 'Compare interest cost, tenure traps & healthy EMI-to-income ratios.',
    accent: 'from-indigo-600 to-blue-600',
    icon: 'Landmark',
    instructions: 'Avoid sneaky total-interest traps on fictional vehicle, phone, and home loans.',
    rewardXp: 120,
    companionRoute: '/calculators/emi',
    companionLabel: 'Open EMI Calculator',
    rounds: [
      {
        level: 1,
        contextAmount: 'Monthly Income: ₹40,000',
        prompt: 'What is a safe maximum ceiling for ALL combined EMIs?',
        choices: [
          {
            label: 'Keep total EMIs around 30–35% (≤ ₹14,000)',
            detail: 'Leaves room for essentials & savings.',
            points: 40,
            isBest: true,
            feedback: 'Healthy borrowing zone!',
            explanation: 'Pushing EMIs past 40–50% of income squeezes emergencies and pushes borrowers toward credit-card debt.',
          },
          {
            label: 'Push EMIs to 65% (₹26,000)',
            detail: 'Live tightly on ₹14,000.',
            points: 0,
            feedback: 'High stress zone!',
            explanation: 'One medical bill or salary delay can trigger missed EMIs and credit-score damage.',
          },
        ],
      },
      {
        level: 2,
        contextAmount: 'Loan: ₹5,00,000 at 10% p.a.',
        prompt: 'Option A: 3-year tenure. Option B: 7-year tenure. Which costs less TOTAL interest?',
        choices: [
          {
            label: 'Option A (3 years) — much lower total interest',
            detail: 'Higher monthly EMI, faster freedom.',
            points: 35,
            isBest: true,
            feedback: 'Correct! Longer tenure = far more interest paid.',
            explanation: 'Stretching tenure lowers monthly EMI comfort but keeps principal accruing interest for extra years.',
          },
          {
            label: 'Option B (7 years) — lower EMI means cheaper',
            detail: 'Ignore total interest.',
            points: 0,
            feedback: 'Common myth!',
            explanation: 'Always compare total payable amount (Principal + Total Interest + Fees), not just monthly EMI.',
          },
        ],
      },
      {
        level: 3,
        contextAmount: 'Credit Card Bill: ₹20,000',
        prompt: 'Minimum Amount Due shows ₹1,000. What happens if you pay ONLY ₹1,000?',
        choices: [
          {
            label: 'Heavy ~36–42% APR interest hits remaining ₹19,000',
            detail: 'Always pay full statement due.',
            points: 35,
            isBest: true,
            feedback: 'You dodged the credit-card debt trap!',
            explanation: 'Paying only the minimum avoids late fees, NOT steep revolving interest on unpaid balances.',
          },
          {
            label: 'Rest is interest-free until next year',
            detail: 'Great deal!',
            points: 0,
            feedback: 'Big misconception!',
            explanation: 'Revolving credit-card balances are among the most expensive consumer loans in India.',
          },
        ],
      },
    ],
  },
  {
    id: 'insurance-protection',
    number: 7,
    title: 'Insurance Protection Challenge',
    tagline: 'Separate real protection (term + health) from mixed sales pitches.',
    accent: 'from-cyan-600 to-sky-600',
    icon: 'ShieldCheck',
    instructions: 'Choose smart insurance protection for fictional families without overpaying.',
    rewardXp: 120,
    companionRoute: '/modules/insurance-protection',
    companionLabel: 'Review Insurance Module',
    rounds: [
      {
        level: 1,
        prompt: 'Your 24-year-old friend has dependent parents and wants high life cover on a tight budget.',
        choices: [
          {
            label: 'Pure Term Life Insurance',
            detail: 'High cover, affordable premium.',
            points: 40,
            isBest: true,
            feedback: 'Right tool for protection!',
            explanation: 'Pure term insurance focuses 100% on life cover, letting you afford 10–15× annual income cleanly.',
          },
          {
            label: 'Low-cover endowment policy pitched as "guaranteed returns"',
            detail: 'Small cover, high premium.',
            points: 5,
            feedback: 'Under-insured and low yield!',
            explanation: 'Mixing insurance and investment often yields insufficient cover and inflation-lagging returns.',
          },
        ],
      },
      {
        level: 2,
        prompt: 'Employer gives ₹3L health cover. Why consider personal health insurance too?',
        choices: [
          {
            label: 'Job switches leave gaps & ₹3L is low in big hospitals',
            detail: 'Build continuous waiting-period credit.',
            points: 35,
            isBest: true,
            feedback: 'Smart risk planning!',
            explanation: 'A separate personal policy stays with you across career changes and avoids restarting waiting periods.',
          },
          {
            label: 'Never needed if you feel healthy at age 23',
            detail: 'Skip forever.',
            points: 0,
            feedback: 'Accidents and illnesses do not send warnings.',
            explanation: 'Buying early locks lower premiums and completes pre-existing waiting periods sooner.',
          },
        ],
      },
      {
        level: 3,
        prompt: 'When filling an insurance proposal form, what ensures smooth claim settlement?',
        choices: [
          {
            label: 'Disclose health & habits honestly yourself',
            detail: 'Never let an agent tick "No" blindly.',
            points: 35,
            isBest: true,
            feedback: 'Claim-safe honesty!',
            explanation: 'Non-disclosure of material facts is a top cause of rejected life and health insurance claims.',
          },
          {
            label: 'Hide minor health details to lower premium',
            detail: 'Hope they never find out.',
            points: 0,
            feedback: 'Huge rejection risk later!',
            explanation: 'Insurers verify medical histories at claim time — honesty protects your family when it matters most.',
          },
        ],
      },
    ],
  },
  {
    id: 'tax-knowledge',
    number: 8,
    title: 'Tax Knowledge Game',
    tagline: 'Compare New vs Old regimes, PAN basics & clean ITR habits.',
    accent: 'from-slate-700 to-slate-900',
    icon: 'FileText',
    instructions: 'Make clean, legal Indian income-tax choices using fictional salary examples.',
    rewardXp: 120,
    companionRoute: '/calculators/tax',
    companionLabel: 'Open Tax Comparator',
    rounds: [
      {
        level: 1,
        prompt: 'When should you pick the Old Tax Regime over the New Tax Regime?',
        choices: [
          {
            label: 'Only when your real deductions beat New Regime savings',
            detail: 'Compare exact math side-by-side.',
            points: 40,
            isBest: true,
            feedback: 'Math over myths!',
            explanation: 'The New Regime offers lower default slab rates; Old wins only when combined 80C/80D/HRA/home-loan claims outweigh it.',
          },
          {
            label: 'Always pick Old just because a friend said so',
            detail: 'Skip calculation.',
            points: 5,
            feedback: 'Could cost thousands in extra tax!',
            explanation: 'Always run both regimes with your exact numbers using a calculator each financial year.',
          },
        ],
      },
      {
        level: 2,
        prompt: 'Your TDS was already deducted by your employer. Should you still file an ITR?',
        choices: [
          {
            label: 'Yes — ITR documents income, claims refunds & helps loans',
            detail: 'Verify AIS/TIS first.',
            points: 35,
            isBest: true,
            feedback: 'Clean compliance!',
            explanation: 'Filing on time claims excess TDS refunds and builds official income proof for visas and home loans.',
          },
          {
            label: 'No, TDS automatically completes filing',
            detail: 'Ignore income tax portal.',
            points: 0,
            feedback: 'TDS is tax collection, NOT return filing.',
            explanation: 'You must submit your Income Tax Return (and e-verify it) separately each year if above thresholds.',
          },
        ],
      },
      {
        level: 3,
        prompt: 'Where should you verify interest earned and dividends before filing ITR?',
        choices: [
          {
            label: 'Annual Information Statement (AIS) & Form 26AS',
            detail: 'Matches official records.',
            points: 35,
            isBest: true,
            feedback: 'Zero-notice pro move!',
            explanation: 'Checking AIS/Form 26AS ensures bank interest and TDS match what the Income Tax Department sees.',
          },
          {
            label: 'Guess rough numbers from memory',
            detail: 'Round down for speed.',
            points: 0,
            feedback: 'Mismatch triggers defective-return notices.',
            explanation: 'Even small omitted FD/savings interest amounts show up automatically in AIS.',
          },
        ],
      },
    ],
  },
  {
    id: 'emergency-sim',
    number: 9,
    title: 'Financial Emergency Simulator',
    tagline: 'Survive sudden medical, job-gap & repair shocks without debt.',
    accent: 'from-teal-700 to-emerald-600',
    icon: 'LifeBuoy',
    instructions: 'Build and deploy a fictional emergency reserve cleanly when life throws surprises.',
    rewardXp: 130,
    companionRoute: '/simulator',
    companionLabel: 'Play 6-Month Simulator',
    rounds: [
      {
        level: 1,
        contextAmount: 'Essential bills: ₹20,000 / mo',
        prompt: 'What is a solid starter Emergency Fund target?',
        choices: [
          {
            label: '3 to 6 months of essentials (₹60,000 – ₹1,20,000)',
            detail: 'Covers rent, food, EMIs & meds.',
            points: 40,
            isBest: true,
            feedback: 'Rock-solid safety net!',
            explanation: 'Emergency funds are sized to essential living expenses (not total income) to buy calm during crises.',
          },
          {
            label: 'Keep just ₹5,000 cash',
            detail: 'Use credit card for anything bigger.',
            points: 5,
            feedback: 'Very fragile buffer.',
            explanation: 'Relying on high-APR credit turns an unfortunate week into a months-long debt hangover.',
          },
        ],
      },
      {
        level: 2,
        prompt: 'Where should an Emergency Fund be parked?',
        choices: [
          {
            label: 'Instant-access savings account / sweep FD / liquid fund',
            detail: 'Safety + liquidity over return.',
            points: 35,
            isBest: true,
            feedback: 'Smart liquidity!',
            explanation: 'At 2 AM in a hospital, you need instant access with zero market-crash risk.',
          },
          {
            label: '5-year locked ELSS or real estate plot',
            detail: 'Higher returns someday.',
            points: 0,
            feedback: 'Locked up when you need it most!',
            explanation: 'Illiquid assets cannot pay urgent bills without heavy penalties or distress selling.',
          },
        ],
      },
      {
        level: 3,
        contextAmount: 'Used ₹25,000 for urgent dental surgery',
        prompt: 'Crisis handled cleanly! What is your immediate next step?',
        choices: [
          {
            label: 'Pause wants briefly & refill the ₹25,000 buffer',
            detail: 'Be ready for the next surprise.',
            points: 35,
            isBest: true,
            feedback: 'Emergency shield restored!',
            explanation: 'Refilling after every withdrawal keeps your safety net strong across decades.',
          },
          {
            label: 'Leave it depleted & resume impulse shopping',
            detail: 'Probably won’t happen again.',
            points: 5,
            feedback: 'Exposed for round two!',
            explanation: 'Emergencies often cluster — restoring liquidity quickly protects long-term investments.',
          },
        ],
      },
    ],
  },
  {
    id: 'retirement-game',
    number: 10,
    title: 'Retirement Planning Game',
    tagline: 'See why starting early at 22 beats rushing at 35 with compounding.',
    accent: 'from-green-700 to-emerald-600',
    icon: 'Compass',
    instructions: 'Make fictional long-term retirement choices considering Indian inflation, EPF, PPF & NPS.',
    rewardXp: 130,
    companionRoute: '/calculators/retirement',
    companionLabel: 'Open Retirement Planner',
    rounds: [
      {
        level: 1,
        prompt: 'Why is ₹5,000/month started at age 22 often stronger than ₹12,000/month started at 35?',
        choices: [
          {
            label: 'Extra 13 years of compounding turns time into the heavy lifter',
            detail: 'Illustrative long-term growth math.',
            points: 40,
            isBest: true,
            feedback: 'Time > Timing!',
            explanation: 'Compounding accelerates steeply in later decades, rewarding early starters even with smaller sums.',
          },
          {
            label: 'No difference — total rupee invested is all that counts',
            detail: 'Start later with bigger SIP.',
            points: 0,
            feedback: 'Compounding disagrees strongly!',
            explanation: 'Even doubling contributions later often struggles to catch up to an early decade head start.',
          },
        ],
      },
      {
        level: 2,
        prompt: 'Monthly expenses are ₹30,000 today. At 6% inflation, what happens in 25 years?',
        choices: [
          {
            label: 'Costs grow roughly 4× (~₹1.29 lakh/month)',
            detail: 'Inflation silently erodes cash.',
            points: 35,
            isBest: true,
            feedback: 'Inflation-aware planning!',
            explanation: 'Planning with today’s expense number drastically underestimates true retirement needs.',
          },
          {
            label: '₹30,000 will feel almost the same',
            detail: 'Prices rarely double.',
            points: 0,
            feedback: 'Silent wealth killer!',
            explanation: 'At 6% annual inflation, purchasing power halves roughly every 12 years.',
          },
        ],
      },
      {
        level: 3,
        prompt: 'When switching jobs, what should you do with your EPF balance?',
        choices: [
          {
            label: 'Transfer EPF to new UAN account & keep compounding',
            detail: 'Preserve tax-friendly retirement core.',
            points: 35,
            isBest: true,
            feedback: 'Compounding unbroken!',
            explanation: 'Transferring rather than withdrawing keeps tax advantages and long-term compounding intact.',
          },
          {
            label: 'Withdraw EPF cash for a vacation',
            detail: 'Free bonus money!',
            points: 0,
            feedback: 'Costly leak from your future self!',
            explanation: 'Early EPF withdrawals shrink retirement corpus dramatically and can trigger tax if under 5 years.',
          },
        ],
      },
    ],
  },
  {
    id: 'quiz-battle',
    number: 11,
    title: 'Financial Quiz Battle',
    tagline: 'Rapid cross-module lightning round across banking, tax & investing.',
    accent: 'from-amber-600 to-rose-500',
    icon: 'Swords',
    instructions: 'Score maximum points in a crisp 3-round cross-topic sprint or enter the full Challenge Arena.',
    rewardXp: 130,
    companionRoute: '/arena',
    companionLabel: 'Enter Timed Arena',
    rounds: [
      {
        level: 1,
        prompt: 'Under DICGC rules in India, bank deposits are insured up to how much per depositor per bank?',
        choices: [
          {
            label: '₹5,00,000 (principal + interest combined)',
            detail: 'Official RBI subsidiary protection.',
            points: 40,
            isBest: true,
            feedback: 'Correct! ₹5 lakh per depositor per bank.',
            explanation: 'DICGC covers savings, FD, RD, and current deposits up to ₹5 lakh combined per bank.',
          },
          {
            label: '₹50,000 only',
            detail: 'Older myth.',
            points: 0,
            feedback: 'Outdated limit!',
            explanation: 'The limit was raised to ₹5 lakh in 2020 covering principal and accrued interest.',
          },
        ],
      },
      {
        level: 2,
        prompt: 'What does the Rule of 72 quickly estimate?',
        choices: [
          {
            label: 'Approx. years to double money (72 ÷ annual return %)',
            detail: 'Handy mental math.',
            points: 35,
            isBest: true,
            feedback: 'Lightning accurate!',
            explanation: 'At 9% annual growth, 72 ÷ 9 ≈ 8 years to roughly double your money.',
          },
          {
            label: 'Exact income tax rebate percentage',
            detail: 'Used for ITR filing.',
            points: 0,
            feedback: 'Different concept!',
            explanation: 'Rule of 72 is purely a compounding shortcut for estimating doubling time.',
          },
        ],
      },
      {
        level: 3,
        prompt: 'Which payment rail runs 24×7 for instant inter-bank transfers up to ₹5 lakh?',
        choices: [
          {
            label: 'IMPS',
            detail: 'Immediate Payment Service.',
            points: 35,
            isBest: true,
            feedback: 'Battle won!',
            explanation: 'IMPS supports instant 24×7 transfers up to ₹5 lakh (higher than standard daily UPI limits).',
          },
          {
            label: 'Paper cheque clearing',
            detail: 'Instant online?',
            points: 0,
            feedback: 'Cheques take 1–2 working days.',
            explanation: 'IMPS, UPI, NEFT, and RTGS are India’s modern digital rails — cheques remain slower paper instruments.',
          },
        ],
      },
    ],
  },
  {
    id: 'build-future',
    number: 12,
    title: 'Build Your Financial Future',
    tagline: 'Sequence every life milestone from first account to freedom.',
    accent: 'from-emerald-700 via-teal-600 to-sky-600',
    icon: 'Rocket',
    instructions: 'Order the smartest personal-finance sequence across 3 critical life chapters.',
    rewardXp: 150,
    companionRoute: '/planner',
    companionLabel: 'Open Life Planner',
    rounds: [
      {
        level: 1,
        prompt: 'Chapter 1 (Age 18–22): You just opened your first bank account & UPI. Priority #1?',
        choices: [
          {
            label: 'Track spending, learn fraud safety & save tiny starter buffer',
            detail: 'Build habits before high income arrives.',
            points: 40,
            isBest: true,
            feedback: 'Strong foundation laid!',
            explanation: 'Small disciplined habits formed on ₹5,000 pocket money scale effortlessly to ₹1,00,000 salaries.',
          },
          {
            label: 'Trade leveraged derivatives using borrowed cash',
            detail: 'Chase fast wealth.',
            points: 0,
            feedback: 'High-risk gamble before basics!',
            explanation: 'Never risk borrowed cash or leverage without understanding risk management and core savings.',
          },
        ],
      },
      {
        level: 2,
        prompt: 'Chapter 2 (First Job): You now earn ₹45,000/month. What protects your journey?',
        choices: [
          {
            label: 'Health cover + 3–6 mo emergency fund + automated SIP',
            detail: 'Protect downside, automate upside.',
            points: 40,
            isBest: true,
            feedback: 'Unstoppable momentum!',
            explanation: 'Securing protection and liquidity first ensures long-term investments stay undisturbed during shocks.',
          },
          {
            label: 'Finance a luxury bike EMI taking 45% of salary',
            detail: 'Impress colleagues early.',
            points: 0,
            feedback: 'Lifestyle inflation trap!',
            explanation: 'Locking high EMIs on depreciating items slows wealth building during your highest-compounding decade.',
          },
        ],
      },
      {
        level: 3,
        prompt: 'Chapter 3 (Long-Term Freedom): How do you keep improving calmly each year?',
        choices: [
          {
            label: 'Rebalance goals annually, bump SIP with raises & ignore hype',
            detail: 'Steady lifelong compounding.',
            points: 40,
            isBest: true,
            feedback: 'Financial Independence architect!',
            explanation: 'Annual step-up SIPs and calm yearly checkups quietly outperform anxious daily tinkering.',
          },
          {
            label: 'Switch strategies every time news headlines change',
            detail: 'Chase last year’s winner.',
            points: 0,
            feedback: 'Noise beats discipline!',
            explanation: 'Consistency aligned to real goals is the rarest and strongest advantage in personal finance.',
          },
        ],
      },
    ],
  },
];
