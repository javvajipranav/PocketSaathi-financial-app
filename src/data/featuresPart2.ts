import type { FeatureLesson } from '../types';
import { OFFICIAL_REFS } from './modules';

const { sebi, ncfe, rbi, irdai, incometax, gst, cybercrime, sachet, cms, pfrda } = OFFICIAL_REFS;

export const FEATURES_PART_2: FeatureLesson[] = [
  // MODULE 6: MUTUAL FUNDS, SIP & MARKETS (51–60)
  {
    id: 'what-are-mutual-funds',
    number: 51,
    moduleId: 'mutual-funds-markets',
    title: 'How Mutual Funds Work (Pooling & NAV)',
    summary: 'Pool money with thousands of investors to own diversified baskets managed professionally.',
    category: 'Mutual Funds',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Layers',
    overview:
      'A mutual fund collects money from many investors and invests it across dozens of stocks, bonds, or gold according to a written objective. Your share is measured in "units," priced daily at the Net Asset Value (NAV).',
    whyItMatters:
      'Lets beginners diversify across 30–50 top companies with just ₹500 instead of needing lakhs to buy every share individually.',
    example:
      'If a fund holds ₹100 crore of shares across 1 crore units, its NAV is ₹100. Investing ₹2,000 buys 20 units.',
    steps: [
      'Understand the 3 main families: Equity (growth), Debt (stability), and Hybrid (mix).',
      'Remember a low NAV (₹10 NFO) is NOT "cheaper" than a ₹100 NAV—returns depend on percentage growth.',
      'Check the fund’s SEBI-regulated riskometer (Low to Very High) before investing.',
    ],
    formula: 'NAV = (Total Fund Assets − Liabilities & Expenses) ÷ Total Units',
    mistakes: [
      'Thinking a ₹10 New Fund Offer (NFO) is cheaper than an established ₹150 NAV fund.',
      'Buying a mutual fund purely because it topped last year’s chart.',
    ],
    safetyTip: 'Invest only in SEBI-registered Asset Management Companies (AMCs) through verified portals.',
    keyTakeaways: [
      'NAV reflects unit price, not whether a fund is expensive or cheap.',
      'Mutual funds are market-linked and carry zero guaranteed returns.',
      'Diversification inside a single fund spreads company-specific risk.',
    ],
    references: [sebi, ncfe],
    relatedCalculatorId: 'sip',
  },
  {
    id: 'sip-and-rupee-cost-averaging',
    number: 52,
    moduleId: 'mutual-funds-markets',
    title: 'SIP & Rupee-Cost Averaging',
    summary: 'Invest a fixed sum monthly to buy more units when markets dip and less when high.',
    category: 'SIP',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Repeat',
    overview:
      'A Systematic Investment Plan (SIP) invests a fixed amount automatically every month. When markets fall, your same rupee amount buys MORE units; when markets rise, it buys fewer—averaging out your purchase cost over time.',
    whyItMatters:
      'Removes the impossible stress of trying to guess the "perfect day" to invest in the market.',
    example:
      'Investing ₹5,000/month when NAV moves ₹100 → ₹80 → ₹100 buys 50 + 62.5 + 50 = 162.5 units (average cost ~₹92.3), beating a lump sum bought at ₹100.',
    steps: [
      'Link your SIP to a long-term goal (5–7+ years for equity funds).',
      'Automate the SIP debit date 2–3 days after salary credit.',
      'Use "Step-Up SIP" to increase contribution by 5%–10% every year as income grows.',
      'Keep SIPs running calmly during market drops—that is when you accumulate cheap units.',
    ],
    mistakes: [
      'Pausing or stopping SIPs in panic right when markets fall 15%–20%.',
      'Expecting smooth FD-like returns in year 1 of an equity SIP.',
    ],
    safetyTip: 'SIP is a method of investing, NOT a separate guaranteed-return product.',
    keyTakeaways: [
      'SIP builds consistency and removes timing guesswork.',
      'Down markets are discount seasons for long-term SIP accumulators.',
      'Pair equity SIPs with a minimum 5–7 year time horizon.',
    ],
    references: [sebi, ncfe],
    relatedCalculatorId: 'sip',
  },
  {
    id: 'direct-vs-regular-expense-ratio',
    number: 53,
    moduleId: 'mutual-funds-markets',
    title: 'Direct vs Regular Plans & Expense Ratio',
    summary: 'Understand commission costs that quietly compound into lakhs over 15–20 years.',
    category: 'Costs',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Percent',
    overview:
      'Every mutual fund charges an annual management fee called the Expense Ratio (TER), already deducted daily from NAV. "Regular" plans include distributor commissions; "Direct" plans skip commissions and cost less.',
    whyItMatters:
      'Even a 1% lower annual fee on a 20-year SIP can leave you with 12%–15% MORE wealth at retirement!',
    example:
      '₹10,000/month SIP for 20 years at 11% (Regular) grows to ~₹87 lakh; at 12% (Direct, 1% lower fee) it grows to ~₹99.9 lakh—nearly ₹13 lakh difference.',
    steps: [
      'Check the word "Direct" or "Regular" in your fund name on your CAS statement.',
      'Prefer low-cost Direct plans if you research independently or pay a flat fee-only SEBI RIA.',
      'Regular plans make sense only if you genuinely need active ongoing advice from a trusted distributor.',
    ],
    mistakes: [
      'Assuming "Direct" and "Regular" hold different stocks—they hold the exact same portfolio.',
      'Ignoring exit loads when redeeming units within 1 year.',
    ],
    safetyTip: 'Always verify an advisor’s SEBI Registration Number (INA) before paying advisory fees.',
    keyTakeaways: [
      'Direct = zero distributor commission, lower Expense Ratio.',
      'Fees compound against you over long periods—keep them lean.',
      'Check exit load clauses before selling units early.',
    ],
    references: [sebi],
    relatedCalculatorId: 'sip',
  },
  {
    id: 'index-funds-and-etfs',
    number: 54,
    moduleId: 'mutual-funds-markets',
    title: 'Index Funds & ETFs (Passive Investing)',
    summary: 'Own the top 50 or 500 companies at ultra-low cost without guessing winners.',
    category: 'Passive Investing',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'BarChart3',
    overview:
      'An index fund simply copies a broad market index (like Nifty 50 or Sensex) automatically in the exact same weights. An ETF (Exchange-Traded Fund) works similarly but trades live on the stock exchange inside a demat account.',
    whyItMatters:
      'Most actively managed large-cap funds struggle to beat simple index funds over 10+ years after charging higher fees.',
    example:
      'Instead of worrying which single IT or bank stock will survive 15 years, a Nifty 50 Index Fund automatically keeps the top 50 Indian leaders and replaces laggards.',
    steps: [
      'Compare "Tracking Error" and "Expense Ratio" when selecting an index fund.',
      'If you do NOT have a demat account, Index Mutual Funds are simpler than ETFs.',
      'If buying an ETF, always place a Limit Order near the iNAV (indicative NAV) to avoid overpaying.',
    ],
    mistakes: [
      'Buying niche thematic ETFs (e.g., narrow sector hype) without understanding cycles.',
      'Placing market orders on low-volume ETFs during opening minutes.',
    ],
    safetyTip: 'Broad market indices reduce single-company blowup risk but still swing during whole-market downturns.',
    keyTakeaways: [
      'Index funds offer instant diversification at minimal fees.',
      'No demat account is needed for index mutual funds.',
      'Check tracking error and liquidity before choosing ETFs.',
    ],
    references: [sebi],
    relatedCalculatorId: 'sip',
  },
  {
    id: 'equity-vs-debt-vs-hybrid',
    number: 55,
    moduleId: 'mutual-funds-markets',
    title: 'Equity, Debt & Hybrid Mutual Funds',
    summary: 'Match fund categories cleanly to 1-year, 3–5 year, and 7+ year goals.',
    category: 'Categories',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Layers',
    overview:
      'Equity funds invest in company shares (higher long-term growth, higher swings). Debt funds invest in bonds and treasury bills (steadier income, moderate risk). Hybrid funds blend both inside one automatic portfolio.',
    whyItMatters:
      'Picking a Debt Liquid Fund for a 1-year goal and an Equity Index Fund for a 10-year goal aligns risk properly with time.',
    example:
      'House down payment in 18 months → Short-duration Debt / FD. Retirement in 20 years → Equity Index Fund. Child’s college in 5 years → Conservative Hybrid mix.',
    steps: [
      'Start with your GOAL TIMEFRAME before browsing fund names.',
      'Use Liquid/Ultra-short Debt funds only from high credit-quality portfolios.',
      'Use Hybrid Aggressive/Balanced Advantage funds if you prefer smoother rides.',
    ],
    mistakes: [
      'Putting short-term money into small-cap equity funds.',
      'Assuming all "debt funds" are completely risk-free like bank FDs.',
    ],
    safetyTip: 'Check credit-rating quality of debt funds—chasing high yield often hides low-rated corporate default risk.',
    keyTakeaways: [
      'Short goals (0–3 yrs): Cash / FD / Liquid Debt.',
      'Medium goals (3–6 yrs): Hybrid / Balanced mix.',
      'Long goals (7+ yrs): Diversified Equity funds.',
    ],
    references: [sebi, ncfe],
  },
  {
    id: 'how-stock-market-works',
    number: 56,
    moduleId: 'mutual-funds-markets',
    title: 'How the Stock Market Works (NSE, BSE, Shares)',
    summary: 'What owning a share really means, primary vs secondary markets, and dividends.',
    category: 'Stock Market',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'TrendingUp',
    overview:
      'A stock (share) represents partial ownership in a real company. Companies list on exchanges like NSE and BSE to raise capital (IPO / primary market); investors then buy and sell those shares with each other on the secondary market.',
    whyItMatters:
      'Seeing shares as real businesses—not lottery tickets—changes how calmly you handle daily price movements.',
    example:
      'Over 10 years, a business that steadily grows profits, serves customers honestly, and pays low debt tends to grow share value—daily headlines create temporary noise.',
    steps: [
      'Learn basic terms first: Market Cap, P/E Ratio, Revenue, Profit, and Debt.',
      'Stick to broad mutual funds or index funds while learning individual stock analysis.',
      'Verify official exchange announcements on NSE/BSE websites instead of social rumours.',
    ],
    mistakes: [
      'Treating stock tickers like a casino or guessing based on WhatsApp forwards.',
      'Buying penny stocks simply because the share price is ₹5.',
    ],
    safetyTip: 'SEBI regulates NSE, BSE, brokers, and depositories (CDSL/NSDL) to protect investor ownership.',
    keyTakeaways: [
      'A share price alone (₹10 vs ₹5,000) does NOT tell you if a company is cheap.',
      'Long-term share prices follow real business earnings.',
      'Beginners usually build wealth faster with diversified index funds.',
    ],
    references: [sebi],
  },
  {
    id: 'demat-and-trading-accounts',
    number: 57,
    moduleId: 'mutual-funds-markets',
    title: 'Demat & Trading Accounts (CDSL & NSDL)',
    summary: 'How your shares stay safely held in electronic lockers separate from your broker.',
    category: 'Infrastructure',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'FolderLock',
    overview:
      'A Trading Account places buy/sell orders on exchanges. A Demat Account (held with depositories CDSL or NSDL) stores your electronic shares securely—meaning even if a broker shuts down, your shares remain registered to your PAN.',
    whyItMatters:
      'Separating custody from brokerage protects investors and lets you check your Consolidated Account Statement (CAS) directly from depositories.',
    example:
      'Every month, check your free NSDL/CDSL email CAS statement to confirm your actual shares and mutual funds match what your broker app displays.',
    steps: [
      'Choose a SEBI-registered broker with transparent brokerage & zero hidden AMC surprises.',
      'Add a nominee to your Demat account immediately upon opening.',
      'Enable TPIN/DDPI safely and never share trading login or OTP with anyone.',
      'Verify monthly CDSL/NSDL SMS & CAS holding alerts.',
    ],
    mistakes: [
      'Handing your broker login/password to a "portfolio handler" promising profits.',
      'Keeping huge idle cash balances sitting unused inside a trading wallet.',
    ],
    safetyTip: 'Verify every broker’s SEBI registration number and never transfer funds to a personal bank account for investing.',
    keyTakeaways: [
      'Shares live safely inside CDSL/NSDL—not on the broker’s private balance sheet.',
      'Review monthly CAS statements from NSDL/CDSL.',
      'Always add a nominee to your Demat account.',
    ],
    references: [sebi],
  },
  {
    id: 'ipos-and-reading-drhp',
    number: 58,
    moduleId: 'mutual-funds-markets',
    title: 'IPOs, GMP Myths & Reading Basics',
    summary: 'Understand Offer for Sale, Fresh Issue, valuation, and listing-day hype.',
    category: 'Primary Market',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Sparkles',
    overview:
      'An IPO (Initial Public Offering) is when a private company sells shares to the public for the first time. Money raised may go to the company (Fresh Issue) or existing owners cashing out (Offer for Sale).',
    whyItMatters:
      'Hyped IPOs often list high and then fall heavily once media excitement fades, burning rushed retail buyers.',
    example:
      'Applying via ASBA (UPI mandate) blocks money in your bank safely until allotment—never send UPI cash directly to any Telegram seller claiming "guaranteed allotment."',
    steps: [
      'Check revenue, profit consistency, and debt in the summary prospectus.',
      'Ignore unofficial "Grey Market Premium (GMP)" rumours.',
      'Distinguish whether the IPO funds business growth (Fresh Issue) or just exits early investors (OFS).',
    ],
    mistakes: [
      'Borrowing money to apply for IPOs on listing-day hope.',
      'Paying strangers promising "confirmed pre-IPO shares".',
    ],
    safetyTip: 'All legitimate Indian IPO applications work strictly through ASBA/UPI block inside your official broker or bank app.',
    keyTakeaways: [
      'Check Fresh Issue vs OFS and real profitability before applying.',
      'Never trust "guaranteed allotment" messages.',
      'Sometimes waiting 6–12 months after listing reveals truer value.',
    ],
    references: [sebi],
  },
  {
    id: 'rebalancing-and-exit-strategy',
    number: 59,
    moduleId: 'mutual-funds-markets',
    title: 'Rebalancing & Safe Withdrawal (Goal Approach)',
    summary: 'Protect accumulated gains by shifting to safer assets 2–3 years before your goal.',
    category: 'Strategy',
    level: 'Advanced',
    readMinutes: 4,
    icon: 'Scale',
    overview:
      'Even a great equity plan can disappoint if the market crashes 25% right the month before your child’s tuition or home purchase. De-risking gradually over the final 2–3 years locks in your hard-earned gains.',
    whyItMatters:
      'Rebalancing forces you to trim overpriced winners and buy underperforming assets calmly without emotion.',
    example:
      'When Rajesh’s target ₹15 lakh college fund is 3 years away, he slowly shifts money from equity funds into safe FDs/short-term debt so a sudden market dip can’t derail admissions.',
    steps: [
      'Check your equity/debt mix once a year on a fixed date (e.g., birthday or April).',
      'If equity drifted 5%–10% above target, direct new SIPs or rebalance gently back to target.',
      'Start shifting goal money to safe FDs/liquid funds 24–36 months prior to withdrawal.',
      'Check capital-gains tax implications before redeeming units.',
    ],
    mistakes: [
      'Holding 100% equity right up until the day you need to pay a wedding or tuition bill.',
      'Rebalancing every week and triggering unnecessary taxes and exit loads.',
    ],
    safetyTip: 'Understand LTCG and STCG tax rules in the Taxes module before executing large redemptions.',
    keyTakeaways: [
      'Protect near-term goals by shifting to safer assets 2–3 years early.',
      'Annual calm rebalancing beats constant tinkering.',
      'Always factor exit load and capital-gains taxes.',
    ],
    references: [sebi, incometax],
  },
  {
    id: 'avoiding-tips-fo-traps',
    number: 60,
    moduleId: 'mutual-funds-markets',
    title: 'Avoiding Trading Tips, Pump-and-Dump & F&O Traps',
    summary: 'Why SEBI studies show most retail F&O traders lose money—and how to stay safe.',
    category: 'Protection',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'ShieldAlert',
    overview:
      'Futures & Options (F&O) and intraday leverage amplify small price swings into huge losses. SEBI’s own published studies show over 9 out of 10 individual retail traders in F&O lose money.',
    whyItMatters:
      'Paid Telegram groups and fake "screenshot millionaires" earn from selling courses or dumping illiquid stocks onto beginners.',
    example:
      'A flashy influencer posts edited profit screenshots pushing a tiny illiquid stock—followers buy in, promoters sell out, and the stock crashes 60% in a week.',
    steps: [
      'Keep core long-term savings completely away from intraday leverage and F&O.',
      'Mute "guaranteed daily income" stock-tip groups on Telegram/WhatsApp.',
      'If you ever study active trading, risk strictly tiny "learning capital" you can afford to lose.',
    ],
    mistakes: [
      'Quitting a steady job or using family savings to "make back" F&O losses.',
      'Trusting unverified screenshots or celebrity deepfake ads endorsing trading apps.',
    ],
    safetyTip: 'Always verify any paid stock advisor on SEBI’s official Registered Intermediaries portal.',
    keyTakeaways: [
      'SEBI data confirms the vast majority of retail F&O traders lose money.',
      'Edited profit screenshots are the oldest marketing bait.',
      'Boring diversified compounding builds lasting wealth.',
    ],
    references: [sebi, cybercrime],
  },

  // MODULE 7: INSURANCE & RISK PROTECTION (61–69)
  {
    id: 'why-insurance-is-not-investment',
    number: 61,
    moduleId: 'insurance-protection',
    title: 'Insurance vs Investment: Why Mixing Costs You',
    summary: 'Keep pure protection separate from wealth creation for better cover and growth.',
    category: 'Foundations',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'ShieldCheck',
    overview:
      'Insurance exists strictly to protect you financially from rare, catastrophic events (death of an earner, big hospital bills, fire, accident). Bundled insurance-plus-savings plans often give BOTH inadequate cover AND low returns (~4%–5%).',
    whyItMatters:
      'Separating Term Insurance + Health Insurance from simple savings/SIPs gives families 10× more protection while growing wealth faster.',
    example:
      'Paying ₹50,000/yr into a bundled endowment plan might give only ₹5–7 lakh life cover. A pure Term plan can provide ₹1 crore cover for roughly ₹10,000–₹15,000/yr (varies by age/health), leaving ₹35,000+ to compound separately.',
    steps: [
      'Ask: "If a big loss happens tomorrow, how much payout actually protects my family?"',
      'Buy pure protection policies separately; invest surplus in transparent funds/PPF.',
      'Never buy a policy hurriedly in March purely to save tax.',
    ],
    mistakes: [
      'Buying policies from relatives out of politeness without reading coverage limits.',
      'Expecting "money back" on pure risk protection policies.',
    ],
    safetyTip: 'IRDAI provides a 15–30 day "free-look period" to cancel and refund a new policy if terms don’t match what was promised.',
    keyTakeaways: [
      'Insurance transfers catastrophic risk; investments grow wealth.',
      'Don’t confuse low-return bundled policies with smart investing.',
      'Use the IRDAI free-look period to read policy documents carefully.',
    ],
    references: [irdai, ncfe],
  },
  {
    id: 'term-life-insurance',
    number: 62,
    moduleId: 'insurance-protection',
    title: 'Term Life Insurance Essentials',
    summary: 'Who needs it, how much cover (10–15× annual income), and honest disclosures.',
    category: 'Life Cover',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'HeartHandshake',
    overview:
      'Term life insurance pays a large tax-free lump sum to your nominee if you pass away during the policy term. If you survive the term, there is no maturity payout—that is why it is affordable and offers real protection.',
    whyItMatters:
      'If parents, a spouse, or children depend on your income, term cover keeps them housed, educated, and debt-free if anything happens to you.',
    example:
      'A 28-year-old earning ₹8 lakh/year with dependents typically evaluates ₹1 crore to ₹1.2 crore cover (12–15× income + unpaid loans) until retirement age (~60).',
    steps: [
      'Buy only if someone financially depends on your income (skip if zero dependents).',
      'Disclose smoking, medical history, and occupation 100% honestly to avoid claim rejection.',
      'Skip unnecessary riders unless they genuinely fit your risk.',
      'Inform your nominee exactly where the policy copy and insurer contact live.',
    ],
    formula: 'Suggested Cover ≈ (10 to 15 × Annual Income) + Unpaid Debts − Liquid Assets',
    mistakes: [
      'Hiding smoking or pre-existing illnesses on the application form.',
      'Over-insuring till age 85 when dependents will already be financially independent by 60.',
    ],
    safetyTip: 'Check the insurer’s Claim Settlement Ratio AND Amount Settlement Ratio on IRDAI’s annual report.',
    keyTakeaways: [
      'Pure term cover protects dependents at the lowest cost.',
      '100% honest disclosures are mandatory for guaranteed claim payouts.',
      'Cover till retirement age (typically 60–65) is usually sufficient.',
    ],
    references: [irdai],
  },
  {
    id: 'health-insurance-basics',
    number: 63,
    moduleId: 'insurance-protection',
    title: 'Health Insurance: Family Floater & Key Clauses',
    summary: 'Room-rent caps, waiting periods, co-pay, and super top-ups decoded simply.',
    category: 'Health Cover',
    level: 'Beginner',
    readMinutes: 5,
    icon: 'Stethoscope',
    overview:
      'One major hospitalization can easily cost ₹4 lakh–₹15 lakh and wipe out years of savings. Health insurance pays eligible hospital bills directly (cashless) or reimburses you after treatment.',
    whyItMatters:
      'Even if your employer provides cover, that policy ends the day you switch or lose your job—holding a personal policy keeps your family continuously protected.',
    example:
      'A policy with a ₹3,000/day room-rent cap causes proportionate deductions on doctor and surgery fees if you stay in a ₹6,000 room—leaving you paying 50% of the total bill out of pocket!',
    steps: [
      'Prefer policies with NO room-rent cap and NO unnecessary co-payment clauses.',
      'Check waiting periods for pre-existing diseases (typically 2–3 years) and specific procedures.',
      'Buy separate coverage for elderly parents rather than bundling them into a young family floater.',
      'Consider an affordable Super Top-Up plan to extend cover from ₹5L/₹10L up to ₹25L+.',
    ],
    mistakes: [
      'Relying solely on employer group health insurance.',
      'Choosing the cheapest premium without checking room-rent limits and exclusions.',
    ],
    safetyTip: 'Disclose every past surgery, BP, diabetes, or medication truthfully—never let an agent leave medical boxes blank.',
    keyTakeaways: [
      'Check room-rent limits, co-pay, restoration, and waiting periods.',
      'Keep senior parents on a dedicated policy.',
      'Maintain a personal health cover independent of your job.',
    ],
    references: [irdai, ncfe],
  },
  {
    id: 'cashless-and-reimbursement-claims',
    number: 64,
    moduleId: 'insurance-protection',
    title: 'How Cashless & Reimbursement Claims Work',
    summary: 'Exact documents, pre-authorization deadlines, and keeping digital copies ready.',
    category: 'Claims',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'FileCheck2',
    overview:
      'In a Cashless claim at a network hospital, the insurer settles approved bills directly with the hospital. In a Reimbursement claim, you pay first and submit bills for repayment afterward.',
    whyItMatters:
      'Knowing timelines avoids frantic paperwork and unexpected rejections during stressful family emergencies.',
    example:
      'For a planned surgery, notify the hospital insurance desk 48–72 hours early. For emergencies, inform the TPA/insurer within 24 hours of admission.',
    steps: [
      'Carry your health e-card (or policy number) and patient photo ID.',
      'Verify the hospital is currently on the insurer’s cashless network list.',
      'Collect ALL original itemized bills, pharmacy receipts, lab reports, and discharge summary.',
      'Photograph every document before submitting originals for reimbursement.',
    ],
    mistakes: [
      'Missing the 24-hour emergency intimation window.',
      'Losing original discharge summaries or doctor prescriptions required by TPAs.',
    ],
    safetyTip: 'Review the final hospital bill line by line—insurers won’t cover non-medical consumables unless you hold a consumables rider.',
    keyTakeaways: [
      'Notify planned stays 48–72 hours ahead; emergencies within 24 hours.',
      'Always keep photocopies/scans of submitted originals.',
      'Use official insurer portals/app for claim status tracking.',
    ],
    references: [irdai],
  },
  {
    id: 'motor-and-two-wheeler-insurance',
    number: 65,
    moduleId: 'insurance-protection',
    title: 'Motor Insurance: Third-Party vs Comprehensive',
    summary: 'IDV, No-Claim Bonus (NCB), Zero-Dep add-on, and mandatory road rules.',
    category: 'General Cover',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Car',
    overview:
      'Third-Party motor insurance is legally mandatory in India—it covers injuries or property damage you cause to OTHERS, not your own vehicle. Comprehensive cover protects BOTH third parties and your own car/bike.',
    whyItMatters:
      'Driving without valid Third-Party cover brings heavy traffic fines and unlimited personal liability if an accident injures someone.',
    example:
      'A scooter owner skips renewal for 2 months to save ₹900; after a minor crash, repairs cost ₹14,000 plus loss of No-Claim Bonus (NCB) discount.',
    steps: [
      'Renew before expiry date to keep your No-Claim Bonus (up to 50% discount on OD premium).',
      'Set a realistic Insured Declared Value (IDV)—don’t artificially cut IDV just to lower premium.',
      'For newer cars/bikes (0–5 yrs), check Zero-Depreciation and Roadside Assistance add-ons.',
    ],
    mistakes: [
      'Claiming a ₹1,500 scratch and losing a ₹6,000 No-Claim Bonus discount.',
      'Letting a policy lapse past 90 days and wiping out accumulated NCB.',
    ],
    safetyTip: 'Carry digital policy copies safely inside DigiLocker or mParivahan.',
    keyTakeaways: [
      'Third-Party cover is mandatory by law; Own-Damage protects your vehicle.',
      'Don’t claim tiny repairs smaller than your lost NCB discount.',
      'Keep renewals timely and verify policy QR code authenticity.',
    ],
    references: [irdai],
  },
  {
    id: 'home-shop-crop-insurance',
    number: 66,
    moduleId: 'insurance-protection',
    title: 'Home, Shop & Rural Micro-Insurance Schemes',
    summary: 'PMJJBY, PMSBY, PMFBY, and protecting small shops or homes from fire/flood.',
    category: 'Inclusion',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Home',
    overview:
      'Beyond urban policies, affordable government-backed micro-insurance like PMJJBY (life), PMSBY (accident), and PMFBY (crop insurance for farmers), plus fire/burglary shop policies protect livelihoods from sudden disasters.',
    whyItMatters:
      'Low annual premiums protect working-class families and farmers from debt spirals after accidents, floods, or fires.',
    example:
      'PMSBY provides accidental death/disability cover at an ultra-low annual premium auto-debited via a bank account, making basic protection accessible to millions.',
    steps: [
      'Ask your bank branch about enrolling in PMJJBY and PMSBY if eligible.',
      'For small shops/warehouses, compare basic fire & natural calamity policies based on inventory value.',
      'Keep photos of major appliances/stock inventory stored off-site for claims proof.',
    ],
    mistakes: [
      'Assuming PMJJBY alone replaces a full income-replacement term plan for higher earners.',
      'Letting auto-debit fail in May due to low savings balance during renewal.',
    ],
    safetyTip: 'Enroll strictly through your official bank branch, post office, or official government portals.',
    keyTakeaways: [
      'Government micro-insurance keeps essential cover affordable.',
      'Maintain sufficient balance each May for annual scheme renewals.',
      'Shopkeepers and homeowners should protect rebuilding/stock cost, not land value.',
    ],
    references: [irdai, OFFICIAL_REFS.pmjdy],
  },
  {
    id: 'critical-illness-and-accident',
    number: 67,
    moduleId: 'insurance-protection',
    title: 'Personal Accident & Disability Protection',
    summary: 'Why income loss from a major disability can strain a family even more than bills.',
    category: 'Income Cover',
    level: 'Intermediate',
    readMinutes: 3,
    icon: 'Activity',
    overview:
      'While health insurance pays hospital bills, Personal Accident (PA) insurance pays a lump sum or weekly benefit if an accidental injury causes permanent or temporary disability stopping you from working.',
    whyItMatters:
      'A rider, delivery worker, technician, or sole earner faces immediate income loss during months of recovery.',
    example:
      'If a breadwinner breaks a leg in an accident and can’t earn for 4 months, PA temporary total disability cover helps pay rent and groceries while health cover handles the hospital bill.',
    steps: [
      'Check permanent total, permanent partial, and temporary total disability benefits.',
      'Review occupation class disclosures carefully (fieldwork vs desk jobs).',
      'Read survival period rules on Critical Illness riders before adding them.',
    ],
    mistakes: [
      'Confusing accidental death cover with full life cover (death from illness isn’t covered by PA).',
      'Skipping disability cover when traveling daily on two-wheelers.',
    ],
    safetyTip: 'Always verify exclusions like intoxication or unlicensed driving.',
    keyTakeaways: [
      'Health insurance pays hospitals; PA insurance replaces lost income/disability shock.',
      'Especially valuable for field workers and sole earners.',
      'Check survival periods and occupation classifications carefully.',
    ],
    references: [irdai],
  },
  {
    id: 'reading-policy-documents',
    number: 68,
    moduleId: 'insurance-protection',
    title: 'Reading Policy Documents & Avoiding Misselling',
    summary: 'Verify Customer Information Sheet (CIS), exclusions, and free-look cancellation.',
    category: 'Consumer Rights',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'FileText',
    overview:
      'Never rely purely on verbal promises from an agent or bank counter staff. IRDAI requires insurers to provide a plain-language Customer Information Sheet (CIS) highlighting key benefits, limits, and exclusions.',
    whyItMatters:
      'Common misselling happens when staff present a long-term endowment/ULIP policy as a "high-interest FD".',
    example:
      'An elderly retiree realizes a "3-year FD" sold at a bank desk is actually a 10-year insurance plan. Using the free-look period within 30 days, she cancels it and gets her money refunded.',
    steps: [
      'Always read the CIS summary: Policy Term, Premium Paying Term, Sum Assured, Exclusions.',
      'Verify your phone number and email on the policy document (not the agent’s!).',
      'Record every written promise—ignore verbal "double your money" claims.',
    ],
    mistakes: [
      'Signing blank proposal forms letting the agent fill health/income boxes.',
      'Missing the 15–30 day free-look window after receiving the policy bond.',
    ],
    safetyTip: 'Remember: banks cannot force you to buy insurance to approve a loan, locker, or FD.',
    keyTakeaways: [
      'Always read the Customer Information Sheet (CIS) first.',
      'Free-look cancellation protects you from misselling.',
      'Use your OWN email and phone number on all forms.',
    ],
    references: [irdai],
  },
  {
    id: 'irdai-bima-bharosa-grievance',
    number: 69,
    moduleId: 'insurance-protection',
    title: 'Rejected Claims & IRDAI Ombudsman Rights',
    summary: 'Step-by-step free escalation when an insurer unfairly rejects or delays your claim.',
    category: 'Consumer Rights',
    level: 'Intermediate',
    readMinutes: 3,
    icon: 'Scale',
    overview:
      'If an insurer delays or rejects a genuine claim without a valid reason, policyholders have a free, structured escalation ladder through the insurer’s GRO, IRDAI’s Bima Bharosa portal, and the Insurance Ombudsman.',
    whyItMatters:
      'Many families give up after a first rejection letter even when written evidence clearly supports their claim.',
    example:
      'After a hospital claim is wrongly denied citing an outdated waiting clause, the family files a complaint on Bima Bharosa with the discharge summary and policy copy, getting the claim reassessed.',
    steps: [
      'Ask for the rejection reason in writing citing the exact policy clause.',
      'Email the insurer’s Grievance Redressal Officer (GRO) with supporting proof (wait 15 days).',
      'Escalate free on IRDAI’s Bima Bharosa portal or call 155255 / 1800-4254-732.',
      'Approach the regional Insurance Ombudsman if unresolved.',
    ],
    mistakes: [
      'Arguing solely over phone calls without keeping written email trails.',
      'Paying middlemen promising "guaranteed claim approval commissions".',
    ],
    safetyTip: 'Never share OTPs or pay "release fees" to strangers claiming they can unlock rejected insurance claims.',
    keyTakeaways: [
      'Always request claim rejections in writing with exact clause numbers.',
      'Bima Bharosa and Insurance Ombudsman services are completely free.',
      'Keep organized copies of bills, emails, and policy schedules.',
    ],
    references: [irdai],
  },

  // MODULE 8: TAXES, FILING & COMPLIANCE (70–78)
  {
    id: 'understanding-salary-slip',
    number: 70,
    moduleId: 'taxes-compliance',
    title: 'Understanding Your Salary Slip & CTC vs In-Hand',
    summary: 'Decode Basic, HRA, PF, Professional Tax, TDS, and why CTC ≠ monthly cash.',
    category: 'Income Basics',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'ReceiptText',
    overview:
      'CTC (Cost to Company) includes everything your employer spends on you—gross salary, employer PF, gratuity, and bonuses. Your real take-home ("in-hand") pay is what lands in your bank after employee PF, taxes, and deductions.',
    whyItMatters:
      'Budgeting rent or EMIs based on annual CTC ÷ 12 creates immediate cash shortages during your first job.',
    example:
      'A ₹6,00,000 CTC does NOT mean ₹50,000/month in-hand. After employer PF, gratuity, variable bonus, and employee PF/PT, monthly bank credit may be ~₹40,000–₹42,000.',
    steps: [
      'Ask HR for a monthly in-hand breakup before accepting a job offer.',
      'Review Basic Pay (drives PF, HRA, and gratuity), Allowances, and Deductions.',
      'Verify your employee PF deduction matches your EPFO UAN passbook.',
    ],
    mistakes: [
      'Signing a rent lease expecting ₹50k/month when net salary credit is ₹41k.',
      'Ignoring whether employer variable bonus is guaranteed or performance-based.',
    ],
    safetyTip: 'Store payslips and Form 16 safely—banks ask for the last 3 months of slips during loans.',
    keyTakeaways: [
      'CTC includes non-cash and long-term components; budget using in-hand pay.',
      'Check EPF deposits regularly through your UAN passbook.',
      'Try the Salary & Take-Home Pay calculator to estimate your net pay.',
    ],
    references: [incometax, ncfe],
    relatedCalculatorId: 'salary',
  },
  {
    id: 'pan-aadhaar-tax-basics',
    number: 71,
    moduleId: 'taxes-compliance',
    title: 'PAN Card, Aadhaar Linking & Basic Tax Terms',
    summary: 'Financial Year vs Assessment Year, gross income, slab rates, and exemptions.',
    category: 'Foundations',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'IdCard',
    overview:
      'PAN (Permanent Account Number) is your unique 10-character tax ID issued by the Income Tax Department. India’s Financial Year (FY) runs 1 April to 31 March; the Assessment Year (AY) is the year immediately following when you file returns.',
    whyItMatters:
      'Mixing up FY and AY leads to filing returns for the wrong year, delaying refunds or triggering notices.',
    example:
      'Income earned between 1 April 2025 and 31 March 2026 belongs to FY 2025–26, and is assessed/filed during AY 2026–27.',
    steps: [
      'Ensure your PAN and Aadhaar are accurately linked (if applicable) to keep PAN active.',
      'Verify your exact legal name and date of birth match across PAN, Aadhaar, and bank.',
      'Remember income taxes are calculated on progressive SLABS—moving to a higher slab only taxes the income ABOVE that threshold, not your whole salary.',
    ],
    mistakes: [
      'Thinking a ₹1 raise into a higher slab taxes your entire salary at the higher rate.',
      'Confusing FY and AY when downloading Form 26AS or paying self-assessment tax.',
    ],
    safetyTip: 'Download e-PAN and check PAN status only on the official incometax.gov.in portal.',
    keyTakeaways: [
      'FY is the year you EARN; AY is the next year you FILE.',
      'Tax slabs are progressive, never punishing your entire base income.',
      'Keep PAN, Aadhaar, and bank names strictly consistent.',
    ],
    references: [incometax],
  },
  {
    id: 'old-vs-new-tax-regime',
    number: 72,
    moduleId: 'taxes-compliance',
    title: 'Old vs New Income Tax Regime',
    summary: 'Compare lower default slab rates vs claiming HRA, 80C, 80D, and home-loan deductions.',
    category: 'Tax Planning',
    level: 'Intermediate',
    readMinutes: 5,
    icon: 'Scale',
    overview:
      'India offers two income-tax regimes: the New Regime (default, simpler, lower slab rates, higher standard deduction/rebate, minimal exemptions) and the Old Regime (higher slab rates, but allows HRA, 80C, 80D, NPS, and home-loan interest deductions).',
    whyItMatters:
      'Salaried taxpayers can compare both regimes each year and choose whichever results in lower legally payable tax.',
    example:
      'If you pay minimal rent and have low Old-Regime deductions, the New Regime usually saves more and eliminates proof-submission hassle. Check exact slabs each Budget year on incometax.gov.in.',
    steps: [
      'List all eligible deductions you genuinely incur (HRA, 80C, 80D health cover, 80E, home-loan interest).',
      'Use the official Income Tax portal calculator to compare tax under BOTH regimes.',
      'Never buy bad low-return products solely to chase an Old-Regime deduction.',
    ],
    mistakes: [
      'Locking money in poor 5-year products purely for tax saving without checking if New Regime is cheaper.',
      'Forgetting that tax slabs and rebates can change every Union Budget.',
    ],
    safetyTip: 'Always verify current financial year tax slabs on incometax.gov.in before filing.',
    keyTakeaways: [
      'New Regime = simpler, default, fewer proofs needed.',
      'Old Regime helps mainly when total genuine deductions are substantial.',
      'Tax saving should never force you into bad financial products.',
    ],
    references: [incometax],
    relatedCalculatorId: 'salary',
  },
  {
    id: 'common-tax-deductions',
    number: 73,
    moduleId: 'taxes-compliance',
    title: 'Popular Deductions (80C, 80D, HRA, NPS)',
    summary: 'Understand legitimate deductions available under Old Regime rules without myths.',
    category: 'Deductions',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'FilePlus2',
    overview:
      'Under the Old Regime, Sections like 80C (EPF, PPF, ELSS, term life, kids’ tuition up to ₹1.5L), 80D (health insurance for self & parents), HRA (house rent), 80CCD(1B) (extra NPS), and 80E (education loan interest) reduce taxable income.',
    whyItMatters:
      'Even if you prefer the New Regime, employer NPS contribution under Section 80CCD(2) and Standard Deduction still offer real savings.',
    example:
      'Keep authentic rent receipts, landlord PAN (if annual rent exceeds ₹1 lakh), health-insurance receipts, and tuition bills organized throughout the year.',
    steps: [
      'Start by counting automatic expenses you already have: EPF, term cover, health insurance, tuition.',
      'Invest remaining tax-saving sums strictly into goals matching your horizon (e.g., PPF/ELSS).',
      'Submit genuine proofs early to HR so excess TDS isn’t deducted in March.',
    ],
    mistakes: [
      'Waiting until March 28th to rush into random 5–15 year lock-in investments.',
      'Claiming fake rent receipts or bogus donations (strictly illegal and flagged by AIS).',
    ],
    safetyTip: 'The Income Tax Department cross-matches claims automatically—claim strictly real, documented deductions.',
    keyTakeaways: [
      'Plan tax deductions in April, not in March panic.',
      '80D rewards protecting family health regardless of 80C limit.',
      'Never submit fabricated receipts or fake charity claims.',
    ],
    references: [incometax],
  },
  {
    id: 'form-16-26as-ais',
    number: 74,
    moduleId: 'taxes-compliance',
    title: 'Checking Form 16, Form 26AS & AIS Before Filing',
    summary: 'Three official records that prevent mismatch notices and missed TDS refunds.',
    category: 'Filing',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'ClipboardCheck',
    overview:
      'Form 16 is your employer’s salary & TDS summary. Form 26AS lists all tax deducted/collected against your PAN. AIS (Annual Information Statement) shows broader reported transactions—bank interest, dividends, mutual fund sales, property deals.',
    whyItMatters:
      'Forgetting to report bank FD interest or stock sales already visible in AIS is the #1 reason salaried people receive tax notices.',
    example:
      'While downloading AIS before filing, Deepa spots ₹9,400 of FD interest she had forgotten and includes it correctly, filing a clean return.',
    steps: [
      'Log in to incometax.gov.in and download Form 26AS and AIS/TIS.',
      'Match salary and TDS totals in Form 16 against Form 26AS.',
      'Check savings/FD interest, dividends, and equity sales inside AIS.',
      'Flag any genuinely wrong entry directly inside AIS feedback before filing.',
    ],
    mistakes: [
      'Filing ITR blindly using only Form 16 and ignoring interest/capital gains in AIS.',
      'Not reporting income from a previous employer when switching jobs mid-year.',
    ],
    safetyTip: 'Never share your Income Tax portal password with unknown agents; use authorized e-return intermediaries or file yourself.',
    keyTakeaways: [
      'Form 16 = employer summary; 26AS = tax credit; AIS = full financial footprint.',
      'Always reconcile all three before clicking Submit.',
      'Don’t ignore a prior employer’s income during job switches.',
    ],
    references: [incometax],
  },
  {
    id: 'how-to-file-itr',
    number: 75,
    moduleId: 'taxes-compliance',
    title: 'Why & How to File Your Income Tax Return (ITR)',
    summary: 'Even zero-tax filers benefit from ITRs for loans, visas, and claiming TDS refunds.',
    category: 'Filing',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'FileCheck2',
    overview:
      'An Income Tax Return (ITR) formally reports your annual income, deductions, and taxes paid. Even if your tax due is zero after rebates, filing ITR builds official income proof and lets you recover deducted TDS refunds.',
    whyItMatters:
      'Banks ask for 2–3 years of ITRs for home/business loans, and foreign embassies request them for visas.',
    example:
      'A college freelancer earns ₹2.4 lakh with 10% TDS (₹24,000) deducted by a client. Filing ITR claims back the entire ₹24,000 refund directly to his bank!',
    steps: [
      'Choose the right form (ITR-1 for simple salary; ITR-2 for capital gains; ITR-3/4 for business/freelance).',
      'Pre-fill data safely on incometax.gov.in and verify every number.',
      'Complete e-Verification within 30 days (Aadhaar OTP or bank EVC) — unverified returns are invalid!',
      'Save the ITR-V acknowledgement PDF in your family folder.',
    ],
    mistakes: [
      'Submitting the return and forgetting to e-Verify within 30 days.',
      'Ignoring a small TDS refund because "filing feels complicated".',
    ],
    safetyTip: 'Avoid fake "ITR refund ready—click link to claim" SMS/emails; refunds ONLY come automatically to your pre-validated bank account.',
    keyTakeaways: [
      'ITR is vital for refunds, carrying forward losses, loans, and visas.',
      'Always e-Verify within 30 days of filing.',
      'Never click external SMS links promising instant tax refunds.',
    ],
    references: [incometax],
  },
  {
    id: 'tds-and-advance-tax',
    number: 76,
    moduleId: 'taxes-compliance',
    title: 'TDS, Refunds & Advance Tax for Freelancers',
    summary: 'Understand tax deducted at source, Form 15G/15H, and quarterly self-employed tax.',
    category: 'Freelance & TDS',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'CalendarClock',
    overview:
      'TDS (Tax Deducted at Source) deducts a small tax portion before paying you salary, FD interest, or freelance fees. If your total yearly tax liability exceeds ₹10,000 after TDS (common for freelancers/businesses), you pay Advance Tax quarterly.',
    whyItMatters:
      'Skipping quarterly advance tax triggers statutory interest penalties (Sections 234B/234C) at year-end.',
    example:
      'A freelance designer saves 15%–20% of every client invoice inside a separate tax savings account so quarterly advance tax dates (15 Jun, 15 Sep, 15 Dec, 15 Mar) feel effortless.',
    steps: [
      'Remember TDS is NOT a final tax—it adjusts against your actual tax at ITR time.',
      'Senior citizens and low-income savers can submit Form 15H/15G if eligible.',
      'Keep a dedicated tax-buffer bank bucket if you earn freelance or business income.',
    ],
    mistakes: [
      'Spending 100% of freelance invoices and getting shocked by tax dues in July.',
      'Submitting Form 15G/15H wrongly when annual taxable income actually exceeds thresholds.',
    ],
    safetyTip: 'Verify TDS credits in Form 26AS rather than trusting only a client’s email claim.',
    keyTakeaways: [
      'TDS is prepaid tax adjusted when filing your annual ITR.',
      'Self-employed earners should park tax reserves from every payment received.',
      'Pay quarterly advance tax if net tax due exceeds ₹10,000/yr.',
    ],
    references: [incometax],
  },
  {
    id: 'capital-gains-tax-basics',
    number: 77,
    moduleId: 'taxes-compliance',
    title: 'Capital Gains Tax Basics (STCG vs LTCG)',
    summary: 'How profits from shares, mutual funds, gold, and property are taxed simply.',
    category: 'Investing Tax',
    level: 'Advanced',
    readMinutes: 4,
    icon: 'TrendingUp',
    overview:
      'When you sell an asset (shares, mutual funds, gold, property) for more than you bought it, the profit is a Capital Gain. Holding longer qualifies for Long-Term Capital Gains (LTCG) rules; selling sooner triggers Short-Term (STCG).',
    whyItMatters:
      'Understanding holding periods stops accidental extra taxes when selling a couple of weeks too early.',
    example:
      'Selling an equity mutual fund after 11 months vs 13 months shifts the gain from STCG to LTCG rules (generally taxed lower, plus annual LTCG exemption limits apply—check current Budget rates).',
    steps: [
      'Track buy date, buy price, sell date, and sell price for every asset sale.',
      'Capital losses can be set off and carried forward ONLY if you file ITR on time.',
      'Check current-year equity, debt, and property rates directly on incometax.gov.in.',
    ],
    mistakes: [
      'Forgetting that switching from Regular to Direct mutual fund counts as a sale/redemption for tax!',
      'Not keeping property renovation/stamp-duty receipts that reduce taxable gain.',
    ],
    safetyTip: 'Consult a qualified Chartered Accountant (CA) before selling high-value real estate or inherited assets.',
    keyTakeaways: [
      'STCG vs LTCG depends on asset type and holding period.',
      'Switching funds counts as selling for capital-gains tax.',
      'File ITR before the due date to carry forward capital losses.',
    ],
    references: [incometax, sebi],
  },
  {
    id: 'gst-basics-small-business',
    number: 78,
    moduleId: 'taxes-compliance',
    title: 'GST Basics for Shop Owners & Freelancers',
    summary: 'Registration thresholds, invoices, GSTIN verification, and Composition Scheme.',
    category: 'Business Tax',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Store',
    overview:
      'GST (Goods and Services Tax) is a single indirect tax replacing multiple state/central taxes. Small businesses and freelancers need GST registration once turnover crosses statutory thresholds (different for goods, services, and inter-state supply).',
    whyItMatters:
      'Understanding Input Tax Credit (ITC), proper invoicing, and filing deadlines keeps small businesses compliant and penalty-free.',
    example:
      'Before paying a "GST-added" bill at a shop, verify the 15-character GSTIN is printed cleanly—customers can check active status on gst.gov.in.',
    steps: [
      'Track annual turnover carefully to know when GST registration becomes mandatory.',
      'Keep clear purchase and sales invoices to claim Input Tax Credit (if regular scheme).',
      'Consider the simplified Composition Scheme if eligible as a small local seller.',
      'Verify official GST filing deadlines on gst.gov.in.',
    ],
    mistakes: [
      'Charging GST on customer bills without holding a valid GSTIN (illegal).',
      'Collecting GST from customers and spending it as personal profit instead of remitting it.',
    ],
    safetyTip: 'Never share your GST portal OTP or DSC token casually; verify filings monthly even if using an accountant.',
    keyTakeaways: [
      'Verify threshold rules for goods vs services vs online sales.',
      'GST collected belongs to the government, not your business profit.',
      'Double-check monthly GSTR filings even when hiring help.',
    ],
    references: [gst],
  },

  // MODULE 9: FRAUD SAFETY & CONSUMER RIGHTS (79–87)
  {
    id: 'phishing-smishing-vishing',
    number: 79,
    moduleId: 'fraud-safety',
    title: 'Spotting Phishing SMS, Fake Links & Caller Scams',
    summary: 'Recognize urgency, lookalike domains, and impersonated bank/govt phone calls.',
    category: 'Scam Defense',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'MailWarning',
    overview:
      'Phishing uses fake emails, SMS ("smishing"), or voice calls ("vishing") pretending to be your bank, electricity board, courier, or police to steal logins, card numbers, or OTPs.',
    whyItMatters:
      'Nearly all online banking fraud starts with a crafted urgent message—not a broken bank computer.',
    example:
      'An SMS reads: "Dear user, your SBI KYC expires today, click bit.ly/sbi-kyc3 to avoid block." Official bank SMS never uses random short links or threatens 2-hour freezes.',
    steps: [
      'Freeze for 10 seconds whenever a message creates panic ("URGENT! BLOCKED TODAY!").',
      'Never click links inside SMS/WhatsApp—open your official bank app directly instead.',
      'Check exact sender domain (e.g., fake "hdffcbank-alert.in" vs official bank site).',
      'Hang up and call the official helpline printed on the back of your card.',
    ],
    mistakes: [
      'Calling customer-care numbers sent inside a suspicious text message.',
      'Trusting caller ID names (scammers easily spoof official bank names).',
    ],
    safetyTip: 'When in doubt, pause and verify with a trusted family member before acting.',
    keyTakeaways: [
      'Panic + urgency + unknown link = phishing until proven otherwise.',
      'Always navigate directly to official apps or websites.',
      'Caller ID can be faked—hang up and call back independently.',
    ],
    references: [cybercrime, rbi],
  },
  {
    id: 'otp-pin-cvv-golden-rule',
    number: 80,
    moduleId: 'fraud-safety',
    title: 'OTP, UPI PIN & CVV: The Zero-Sharing Rule',
    summary: 'The single unbreakable boundary that stops 90% of direct account theft.',
    category: 'Core Safety',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'KeyRound',
    overview:
      'Your OTP (One-Time Password), UPI PIN, ATM PIN, net-banking password, and card CVV are the digital keys to your bank vault. No genuine bank, police officer, RBI staff, or refund desk will ever ask for them.',
    whyItMatters:
      'Even sophisticated scammers fail if you never reveal these secret codes or approve unexpected PIN prompts.',
    example:
      'A caller claims "We are sending an OTP to cancel an accidental insurance charge." Reading that OTP actually completes a purchase from your card!',
    steps: [
      'Memorize this line: "I never share OTPs, PINs, or CVV over call, SMS, or WhatsApp."',
      'Read the EXACT text of every OTP SMS (notice amount, merchant name, and purpose).',
      'Hang up immediately if anyone asks to verify a "cancellation OTP".',
    ],
    mistakes: [
      'Sharing an OTP thinking it is required to "stop" or "refund" a charge.',
      'Keeping screenshots of PAN, Aadhaar, and debit card front/back in a shared album.',
    ],
    safetyTip: 'Legitimate staff never punish you for refusing to share an OTP—only scammers get angry.',
    keyTakeaways: [
      'OTPs authorize payments OUT; they never block fraud or unlock refunds.',
      'Never share PIN, CVV, OTP, or banking passwords with anyone.',
      'Read the merchant & amount line inside every OTP message.',
    ],
    references: [rbi, cybercrime],
  },
  {
    id: 'screen-sharing-remote-app-scams',
    number: 81,
    moduleId: 'fraud-safety',
    title: 'Screen-Sharing & Remote-Access App Scams',
    summary: 'Why fake support callers tell you to install AnyDesk, TeamViewer, or APKs.',
    category: 'Device Safety',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'MonitorOff',
    overview:
      'Scammers pretending to solve courier, electricity, or KYC issues ask you to download a remote-control app (or an .apk file on WhatsApp). Once installed, they watch your screen, read your OTPs, and operate your banking apps live.',
    whyItMatters:
      'Remote apps hand full control of your phone to a stranger sitting hundreds of kilometres away.',
    example:
      'While "helping" claim a ₹400 refund, the caller watches the victim type their UPI PIN via screen-sharing and immediately drains ₹45,000.',
    steps: [
      'Never install any APK file sent over WhatsApp, Telegram, or SMS.',
      'Never allow screen-sharing on WhatsApp or Zoom while opening a bank or UPI app.',
      'Turn off "Install from Unknown Sources" in Android settings.',
      'If already installed, switch off mobile data/Wi-Fi immediately, uninstall, and call your bank.',
    ],
    mistakes: [
      'Installing unknown "Support.apk" or "ElectricityUpdate.apk" files outside official stores.',
      'Keeping remote-access apps sitting permanently on a phone with banking apps.',
    ],
    safetyTip: 'No genuine bank, UPI provider, or government office requires remote screen access.',
    keyTakeaways: [
      'Disconnect internet immediately if you accidentally install a suspicious APK.',
      'Disable unknown-source app installations.',
      'Keep banking apps strictly private during video/screen calls.',
    ],
    references: [cybercrime, rbi],
  },
  {
    id: 'job-task-and-parcel-scams',
    number: 82,
    moduleId: 'fraud-safety',
    title: 'Part-Time Job, Task & "Digital Arrest" Scams',
    summary: 'Spot paid-review task traps, fake customs parcels, and video-call intimidation.',
    category: 'New Scams',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'UserX',
    overview:
      'Modern scams prey on ambition and fear: "Task scams" pay ₹150 to like YouTube videos then demand ₹50,000 deposits to unlock earnings. "Digital arrest" calls impersonate police/customs on video claiming an illegal parcel is in your name.',
    whyItMatters:
      'Even educated professionals fall for "digital arrest" intimidation because scammers isolate victims on hours-long video calls.',
    example:
      'A caller in a fake police uniform demands you stay on Skype and transfer money to a "safe RBI verification account." Real Indian police and courts NEVER arrest over video or demand money transfers!',
    steps: [
      'Legitimate jobs NEVER ask candidates to deposit money to "unlock salaries or tasks".',
      'Indian law has NO concept of "Digital Arrest" over Skype/WhatsApp video calls.',
      'If intimidated, disconnect the call immediately and speak to a family member or local police station.',
      'Verify any suspicious legal claim independently.',
    ],
    mistakes: [
      'Paying small deposits after receiving an initial ₹150 "bait" reward.',
      'Staying isolated on a video call obeying orders not to tell your family.',
    ],
    safetyTip: 'No government officer, court, or RBI account ever accepts "verification transfers" to prove innocence.',
    keyTakeaways: [
      'Never pay money to get a job or unlock task earnings.',
      '"Digital Arrest" is 100% fake—disconnect immediately.',
      'Tell a trusted person immediately whenever pressured to stay secret.',
    ],
    references: [cybercrime, rbi],
  },
  {
    id: 'ponzi-mlm-fake-schemes',
    number: 83,
    moduleId: 'fraud-safety',
    title: 'Ponzi, Chit Scams & Unregulated Schemes',
    summary: 'Check SEBI, RBI Sachet, and why recruiting friends is a massive warning flag.',
    category: 'Investment Fraud',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'AlertOctagon',
    overview:
      'Ponzi schemes pay early investors using money collected from new recruits—until recruitment slows and the scheme collapses, wiping out everyone’s savings. Unregistered deposit and MLM schemes frequently hide behind fake crypto or "AI bot" branding.',
    whyItMatters:
      'Families lose life savings and damage close friendships when pressured into "invite 5 friends" investment groups.',
    example:
      'A local scheme pays 8% every month for 5 months so everyone tells relatives—then vanishes overnight on Month 6 with crores stolen.',
    steps: [
      'Check whether the deposit/investment entity is registered with RBI, SEBI, IRDAI, or state chit registrars.',
      'Watch out for big commissions tied mainly to recruiting new members rather than real products.',
      'Report suspicious schemes anonymously on RBI’s Sachet portal (sachet.rbi.org.in).',
    ],
    mistakes: [
      'Trusting a scheme solely because a respected neighbour or relative joined early.',
      'Reinvesting principal and profits back into an unverified scheme.',
    ],
    safetyTip: 'Real wealth products do not require recruiting friends and family to generate your return.',
    keyTakeaways: [
      'Early payouts are funded by new victims—not real profits.',
      'Check regulatory licenses independently before investing.',
      'Report suspected collective scams to RBI Sachet.',
    ],
    references: [sachet, sebi],
  },
  {
    id: 'sim-swap-device-hygiene',
    number: 84,
    moduleId: 'fraud-safety',
    title: 'SIM Swap, Lost Phone & Digital Hygiene',
    summary: 'Steps to lock down your banking if your phone is stolen or signal vanishes suddenly.',
    category: 'Device Safety',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Smartphone',
    overview:
      'In a SIM swap attack, scammers obtain a duplicate SIM of your mobile number to hijack bank OTPs. If your phone loses network completely for hours unexpectedly—or gets stolen—act immediately.',
    whyItMatters:
      'Quick action in the first 30 minutes keeps both your bank accounts and identity documents locked down.',
    example:
      'After dropping his phone on a bus, Vikram borrows a friend’s phone to call his bank helpline to freeze UPI/cards, blocks his SIM via telecom provider, and logs a CEIR lost-device request.',
    steps: [
      'Use a SIM PIN lock and strong phone passcode + biometric lock.',
      'Enable "Find My Device" / "Find My iPhone" in advance.',
      'If signal drops mysteriously for hours, call your telecom provider immediately from another phone.',
      'Block lost phones on the government’s CEIR portal (ceir.gov.in).',
    ],
    mistakes: [
      'Saving passwords in plain unencrypted Notes or WhatsApp "Message Yourself".',
      'Waiting until the next morning to report a stolen phone linked to UPI.',
    ],
    safetyTip: 'Never share photos of your SIM card serial number or telecom KYC codes with unknown callers.',
    keyTakeaways: [
      'Sudden unexplained "No Signal" can warn of an unauthorized SIM swap.',
      'Act fast: freeze bank/UPI → block SIM → report on CEIR.',
      'Keep separate passwords across email and banking apps.',
    ],
    references: [cybercrime, rbi],
  },
  {
    id: 'social-media-impersonation',
    number: 85,
    moduleId: 'fraud-safety',
    title: 'Social Media Impersonation & Fake Charity Appeals',
    summary: 'Verify cloned friend accounts, deepfake videos, and urgent medical requests.',
    category: 'Online Safety',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Users',
    overview:
      'Scammers clone a friend or relative’s profile picture and message "Emergency! Send ₹8,000 via UPI right now, I’ll return tonight." They also circulate AI deepfake videos pretending public figures endorse shady apps.',
    whyItMatters:
      'Good intentions make kind, helpful people prime targets for urgent impersonation messages.',
    example:
      'When Neha receives a frantic WhatsApp message from a new number using her cousin’s photo asking for ₹10,000, she calls her cousin’s OLD saved number directly—discovering it was a scammer!',
    steps: [
      'ALWAYS verify urgent money requests via a live voice call to the person’s known old number.',
      'Keep social-media profiles private and lock down who can view your friend list.',
      'Donate to charities only via verified official websites, never forwarded WhatsApp QR codes.',
    ],
    mistakes: [
      'Sending money quickly out of awkwardness without making a 30-second verification call.',
      'Oversharing travel dates, ATM cards, or home addresses publicly.',
    ],
    safetyTip: 'Turn on Two-Step Verification PIN inside WhatsApp Settings → Account.',
    keyTakeaways: [
      'Always call the saved original number before sending urgent help.',
      'Enable WhatsApp 2-Step Verification to stop account takeover.',
      'Be skeptical of viral celebrity investment videos.',
    ],
    references: [cybercrime],
  },
  {
    id: 'reporting-cyber-fraud-1930',
    number: 86,
    moduleId: 'fraud-safety',
    title: 'What to Do Immediately After a Fraud (Helpline 1930)',
    summary: 'The Golden Hour checklist to freeze stolen money and report officially.',
    category: 'Emergency',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'PhoneCall',
    overview:
      'If money leaves your account due to fraud, speed matters enormously. The first 1–2 hours ("Golden Hour") give cyber police the best chance to freeze funds before scammers withdraw them across mule accounts.',
    whyItMatters:
      'Rapid reporting to your bank and helpline 1930 limits your financial liability under RBI’s zero-liability framework and preserves recovery chances.',
    example:
      'Within 12 minutes of realizing a ₹18,000 phishing debit, Amit calls 1930, lodges the complaint on cybercrime.gov.in with the UTR ID, and freezes his bank app—halting the money in a linked wallet.',
    steps: [
      'Call National Cyber Crime Helpline 1930 immediately AND report at cybercrime.gov.in.',
      'Call your bank’s official 24×7 helpline to block cards, UPI, and net banking.',
      'Save all evidence: screenshots, caller numbers, SMS, UTR/RRN transaction IDs, URLs.',
      'Obtain a written complaint/acknowledgement number from both bank and cyber portal.',
    ],
    mistakes: [
      'Deleting chat messages or call logs out of embarrassment.',
      'Paying a fake "recovery hacker" on Instagram promising to bring stolen money back.',
    ],
    safetyTip: 'Zero-fee official recovery only runs via 1930, cybercrime.gov.in, your bank, and RBI CMS—anyone charging "recovery fees" is a second scam.',
    keyTakeaways: [
      'Act inside the Golden Hour: dial 1930 + report cybercrime.gov.in.',
      'Keep every screenshot, SMS, and UTR reference number.',
      'Avoid "recovery agent" scams targeting recent fraud victims.',
    ],
    references: [cybercrime, rbi],
  },
  {
    id: 'rbi-ombudsman-consumer-rights',
    number: 87,
    moduleId: 'fraud-safety',
    title: 'Consumer Rights & RBI Integrated Ombudsman',
    summary: 'How to escalate unfair bank fees, failed refunds, or poor service for free.',
    category: 'Consumer Rights',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Scale',
    overview:
      'Under RBI’s Integrated Ombudsman Scheme ("One Nation, One Ombudsman"), customers of banks, NBFCs, and digital payment providers can file free complaints online if a provider fails to resolve an issue within 30 days.',
    whyItMatters:
      'Gives ordinary customers real legal leverage against silent branches, wrong penalties, or delayed refunds without hiring a lawyer.',
    example:
      'When a bank refuses to reverse ₹2,400 in wrongly applied minimum-balance fees despite two written complaints, Sohan submits his complaint free at cms.rbi.org.in and receives a full refund.',
    steps: [
      'First complain in writing to the bank/app and keep the ticket number.',
      'Wait 30 days (or earlier if they reject in writing).',
      'File free online at cms.rbi.org.in or call RBI Contact Centre 14448.',
      'Attach screenshots, statement PDF, and prior bank email replies.',
    ],
    mistakes: [
      'Skipping the first written complaint to the bank (Ombudsman requires trying the bank first).',
      'Giving up just because a branch manager verbally says "nothing can be done".',
    ],
    safetyTip: 'Filing with the RBI Integrated Ombudsman is 100% free—beware paid middlemen.',
    keyTakeaways: [
      'You have strong written rights against unauthorized fees and delayed refunds.',
      'Always build a calm written email trail first.',
      'cms.rbi.org.in handles bank, NBFC, and payment-app grievances free.',
    ],
    references: [cms, rbi],
  },

  // MODULE 10: BUSINESS, RETIREMENT & LIFE PLANNING (88–95)
  {
    id: 'small-business-cashflow',
    number: 88,
    moduleId: 'business-retirement',
    title: 'Separating Personal & Small-Business Finances',
    summary: 'Give yourself a fixed owner salary and keep business books clean and profitable.',
    category: 'Small Business',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Store',
    overview:
      'Many shop owners and freelancers keep all revenue and family groceries inside one bank account. That hides whether the business is actually making profit—or quietly surviving off personal savings.',
    whyItMatters:
      'Clean separation unlocks easier bank loans, smooth tax filing, and real stress-free clarity at home.',
    example:
      'Prakash opens a dedicated current/business account for his hardware shop, records daily sales vs supplier costs, and pays himself a steady ₹25,000/month salary into his family account.',
    steps: [
      'Open a dedicated bank account and QR code solely for business receipts.',
      'Track three numbers weekly: Cash In, Supplier/Operating Costs Out, and Pending Receivables.',
      'Pay yourself a predictable monthly owner draw instead of dipping randomly into the till.',
      'Keep 2–3 months of operating costs reserved inside a business buffer.',
    ],
    mistakes: [
      'Confusing high daily revenue (turnover) with actual take-home profit.',
      'Extending unlimited informal credit ("udhaar") to friends without written tracking.',
    ],
    safetyTip: 'Verify customer UPI payments via your own shop soundbox or bank SMS—not just screenshots.',
    keyTakeaways: [
      'One business account + one personal account = instant clarity.',
      'Revenue ≠ Profit; track true margins after rent, stock, and labor.',
      'Write down every credit sale with clear repayment dates.',
    ],
    references: [gst, rbi],
  },
  {
    id: 'government-schemes-msme',
    number: 89,
    moduleId: 'business-retirement',
    title: 'MSME Udyam Registration & Business Schemes',
    summary: 'Benefits of free Udyam registration, MUDRA loans, and working-capital basics.',
    category: 'Small Business',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Briefcase',
    overview:
      'Small shops, artisans, tailors, clinics, and service providers can register free on the official Udyam portal to qualify as MSMEs—opening access to formal bank working-capital loans, MUDRA support, and government tender preferences.',
    whyItMatters:
      'Formal credit from banks costs far less than local moneylenders charging 2%–5% per MONTH (24%–60% per year!).',
    example:
      'A tailoring unit replaces a 36%/year private loan with a formal bank MUDRA loan after maintaining 12 months of clean bank statements and free Udyam registration.',
    steps: [
      'Register free on the official udyamregistration.gov.in portal (beware paid lookalike sites!).',
      'Maintain clean digital sales receipts in your bank account to build creditworthiness.',
      'Compare working-capital loans against realistic monthly profit coverage.',
    ],
    mistakes: [
      'Paying ₹2,000–₹5,000 fees to fake third-party websites pretending to sell Udyam certificates.',
      'Borrowing short-term working capital to buy long-term personal assets.',
    ],
    safetyTip: 'Udyam registration is completely free on the .gov.in portal.',
    keyTakeaways: [
      'Formal digital records replace informal collateral for small loans.',
      'Udyam registration is free—check the .gov.in domain always.',
      'Avoid informal 3%–5%/month moneylenders whenever bank credit is available.',
    ],
    references: [rbi, gst],
  },
  {
    id: 'retirement-corpus-planning',
    number: 90,
    moduleId: 'business-retirement',
    title: 'Calculating Your Retirement Corpus',
    summary: 'Estimate how much you truly need considering inflation, longevity, and healthcare.',
    category: 'Retirement',
    level: 'Intermediate',
    readMinutes: 5,
    icon: 'Sunset',
    overview:
      'Retirement is the one big life goal you cannot take a loan for. A practical starting formula estimates 25–30× your expected inflation-adjusted annual expenses at retirement age.',
    whyItMatters:
      'With rising life expectancy, retirement often lasts 25–30 years—requiring income that continues beating inflation even after salaries stop.',
    example:
      'If a household spends ₹40,000/month (₹4.8L/yr) today, at 6% inflation over 25 years that same lifestyle costs ~₹1.72 lakh/month (~₹20.6L/yr). Starting early dramatically lowers monthly saving pressure.',
    steps: [
      'Calculate today’s core monthly expenses (excluding temporary kids’ school/EMI items).',
      'Inflate that number to your expected retirement age using the Inflation Calculator.',
      'Multiply yearly inflated expenses by 25–30 as a ballpark target corpus.',
      'Start early with EPF, PPF, NPS, and diversified equity funds—increase every raise.',
    ],
    formula: 'Ballpark Retirement Corpus ≈ 25 to 30 × Inflation-Adjusted Annual Expenses',
    mistakes: [
      'Planning retirement using today’s grocery costs instead of future inflated costs.',
      'Raiding your EPF or retirement corpus every time you switch jobs.',
    ],
    safetyTip: 'Never trust strangers pitching guaranteed 15% monthly "senior citizen pension plans".',
    keyTakeaways: [
      'You can borrow for education or a house, never for retirement.',
      'Transfer EPF between jobs instead of withdrawing early.',
      'Healthcare inflation requires a dedicated medical buffer/policy.',
    ],
    references: [pfrda, ncfe],
    relatedCalculatorId: 'inflation',
  },
  {
    id: 'epf-vpf-nps-comparison',
    number: 91,
    moduleId: 'business-retirement',
    title: 'EPF, VPF, NPS & Atal Pension Yojana (APY)',
    summary: 'Compare India’s core retirement pillars for salaried, self-employed, and unorganized earners.',
    category: 'Retirement',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Landmark',
    overview:
      'EPF/VPF serves salaried workers with steady employer matching and government-declared annual rates. NPS (National Pension System, regulated by PFRDA) mixes equity, corporate bonds, and govt bonds at ultra-low cost. APY targets low-income/unorganized workers.',
    whyItMatters:
      'Using India’s regulated pension tools blends automatic discipline, low fees, and tax efficiency.',
    example:
      'A freelancer without employer EPF opens a Tier-1 NPS account + PPF to build a disciplined, low-cost retirement nest egg.',
    steps: [
      'Activate your EPFO UAN, check KYC, and add an e-Nominee online.',
      'Understand NPS lock-in till age 60 (60% lump sum + 40% annuity rules, check latest PFRDA updates).',
      'Compare APY guaranteed monthly pension tiers for eligible non-taxpayers aged 18–40.',
    ],
    mistakes: [
      'Forgetting old EPF accounts left behind at previous employers.',
      'Choosing NPS solely for a tiny tax break without understanding lock-in rules.',
    ],
    safetyTip: 'Verify NPS and APY balances strictly through official CRA / NSDL / PFRDA portals.',
    keyTakeaways: [
      'EPF = employer-matched salaried foundation; merge accounts when changing jobs.',
      'NPS = ultra-low-cost market-linked retirement growth.',
      'APY = simple pension foundation for informal/gig workers.',
    ],
    references: [pfrda, ncfe],
  },
  {
    id: 'planning-major-life-milestones',
    number: 92,
    moduleId: 'business-retirement',
    title: 'Planning Major Milestones (Marriage, Education, Home)',
    summary: 'Balance multiple competing dreams without sacrificing retirement or health cover.',
    category: 'Life Events',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Milestone',
    overview:
      'Real life brings overlapping goals: buying a scooter, funding a wedding, raising children, buying a home, and caring for parents. Prioritizing prevents draining long-term security for one big celebration.',
    whyItMatters:
      'Overspending on a 2-day wedding often traps young couples in 5 years of EMIs right as household costs grow.',
    example:
      'The Rao family funds three parallel buckets: ₹15k/mo retirement (untouchable), ₹8k/mo child education SIP, and ₹4k/mo short-term travel/festival RD.',
    steps: [
      'Rank goals in strict priority order: Emergency/Insurance → High-interest debt → Retirement → Children/Home → Lifestyle.',
      'Assign a separate bucket/fund to each goal so progress stays measurable.',
      'Keep wedding and celebration budgets strictly debt-free.',
    ],
    mistakes: [
      'Funding a wedding or luxury vacation with personal loans.',
      'Draining your entire retirement fund for a child’s overseas degree without exploring scholarships/education loans.',
    ],
    safetyTip: 'Put your own financial oxygen mask on first—an independent retirement is the greatest gift to your children.',
    keyTakeaways: [
      'Assign separate buckets to parallel life goals.',
      'Keep celebrations debt-free.',
      'Never sacrifice retirement security entirely for short-term status.',
    ],
    references: [ncfe],
    relatedCalculatorId: 'net-worth',
  },
  {
    id: 'tracking-net-worth',
    number: 93,
    moduleId: 'business-retirement',
    title: 'Tracking Your Net Worth & Financial Health',
    summary: 'Assets minus Liabilities: the single clearest scorecard of real financial progress.',
    category: 'Progress',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'LineChart',
    overview:
      'High salary alone doesn’t build freedom—Net Worth does. Net Worth = Everything You Own (cash, FDs, PF, investments, gold, property) MINUS Everything You Owe (home loan, car loan, personal loans, credit-card balances).',
    whyItMatters:
      'Checking net worth once or twice a year cuts through noise and reveals whether you are genuinely moving forward.',
    example:
      'If assets total ₹14 lakh and remaining loans total ₹6 lakh, Net Worth is ₹8 lakh. Paying down ₹2 lakh of debt raises Net Worth just as much as saving ₹2 lakh!',
    steps: [
      'Update a simple Assets vs Liabilities list every 6 months (April & October).',
      'Track liquid Net Worth (excluding home you live in) too for realistic freedom planning.',
      'Celebrate steady upward trends—even small debt reductions count!',
    ],
    formula: 'Net Worth = Total Assets − Total Liabilities',
    mistakes: [
      'Confusing luxury lifestyle spending or a financed car with real wealth.',
      'Obsessing over net worth weekly when long-term assets naturally fluctuate.',
    ],
    safetyTip: 'Keep net-worth spreadsheets private and password-protected offline.',
    keyTakeaways: [
      'Net Worth measures real financial ownership, not income.',
      'Reducing debt increases Net Worth rupee-for-rupee.',
      'Review calmly every 6 months using our Net Worth Calculator.',
    ],
    references: [ncfe],
    relatedCalculatorId: 'net-worth',
  },
  {
    id: 'wills-and-estate-hygiene',
    number: 94,
    moduleId: 'business-retirement',
    title: 'Wills, Nominees & Family Document Checklist',
    summary: 'Ensure your assets reach loved ones smoothly without legal disputes or unclaimed accounts.',
    category: 'Legacy',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'FileSignature',
    overview:
      'A Will is a simple written declaration stating who legally inherits your assets. Combined with updated nominees on every bank, PF, insurance, and demat account, it protects loved ones from painful court delays.',
    whyItMatters:
      'Without a Will, succession defaults to complex personal laws that may not reflect your family’s actual wishes.',
    example:
      'A clean 1-page Will signed by two independent witnesses (non-beneficiaries) plus an indexed folder of account numbers, insurer contacts, and lawyer info spares families immense grief.',
    steps: [
      'List all assets: bank accounts, FDs, PF/PPF, mutual funds, stocks, property, gold, loans, insurance.',
      'Ensure EVERY single account lists an up-to-date nominee.',
      'Draft a clear plain-language Will (register optionally at sub-registrar for extra strength).',
      'Tell your spouse or executor exactly where the sealed family folder lives.',
    ],
    mistakes: [
      'Thinking a Will is only for billionaires or people over 70.',
      'Assuming a nominee automatically overrides legal heirs under Indian law.',
    ],
    safetyTip: 'Never include plain-text banking passwords or UPI PINs inside your Will or public file.',
    keyTakeaways: [
      'A Will decides legal ownership; a nominee enables quick temporary payout.',
      'Two independent adult witnesses validate a simple Will.',
      'Review your family binder and nominees every 2 years.',
    ],
    references: [ncfe, rbi],
  },
  {
    id: 'lifelong-financial-habits',
    number: 95,
    moduleId: 'business-retirement',
    title: 'Your Annual Money Review & Lifelong Habits',
    summary: 'One calm 60-minute yearly ritual that keeps savings, protection, and goals aligned.',
    category: 'Mastery',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Award',
    overview:
      'Financial confidence isn’t built by memorizing complex charts—it comes from small, repeatable habits reviewed calmly once a year: spend less than you earn, protect against shocks, stay out of bad debt, and invest patiently.',
    whyItMatters:
      'An annual 1-hour review keeps insurance adequate, tax regime optimal, subscriptions lean, and savings rising with your income.',
    example:
      'Every April, Divya completes her 6-point checklist: update Net Worth, increase SIP by 10%, audit AutoPay mandates, verify nominees, compare tax regime, and check health cover limit.',
    steps: [
      'Set a recurring calendar invite once a year (e.g., first weekend of April).',
      'Check Emergency Fund = 3–6 months of current expenses.',
      'Review Insurance cover, credit report (free annually), and active mandates.',
      'Step up savings and rebalance goals calmly—then enjoy the rest of the year!',
    ],
    mistakes: [
      'Checking investment prices every hour and reacting emotionally to headlines.',
      'Never adjusting insurance or emergency buffers as family responsibilities grow.',
    ],
    safetyTip: 'Re-take PocketSaathi’s assessment every 6 months to measure your real progress across all 10 modules.',
    keyTakeaways: [
      'Simple consistent routines outperform stressful perfectionism.',
      'A single 60-minute annual check-in keeps your whole plan healthy.',
      'Keep learning, verify official sources, and protect your family first.',
    ],
    references: [ncfe, rbi, sebi],
    relatedCalculatorId: 'net-worth',
  },
];
