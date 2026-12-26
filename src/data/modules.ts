import type { ModuleInfo, OfficialReference } from '../types';

export const OFFICIAL_REFS: Record<string, OfficialReference> = {
  rbi: {
    label: 'RBI Kehta Hai — Consumer Education',
    authority: 'Reserve Bank of India',
    url: 'https://www.rbi.org.in/',
  },
  ncfe: {
    label: 'NCFE Financial Literacy Portal',
    authority: 'National Centre for Financial Education',
    url: 'https://www.ncfe.org.in/',
  },
  npci: {
    label: 'NPCI — UPI & Digital Payments Guide',
    authority: 'National Payments Corporation of India',
    url: 'https://www.npci.org.in/',
  },
  sebi: {
    label: 'SEBI Investor Education Portal',
    authority: 'Securities and Exchange Board of India',
    url: 'https://investor.sebi.gov.in/',
  },
  pmjdy: {
    label: 'PMJDY — Jan Dhan Yojana',
    authority: 'Ministry of Finance, Govt. of India',
    url: 'https://pmjdy.gov.in/',
  },
  irdai: {
    label: 'IRDAI Policyholder Protection',
    authority: 'Insurance Regulatory and Development Authority of India',
    url: 'https://www.irdai.gov.in/',
  },
  incometax: {
    label: 'Income Tax e-Filing Portal',
    authority: 'Income Tax Department, Govt. of India',
    url: 'https://www.incometax.gov.in/',
  },
  gst: {
    label: 'GST Portal — Small Business Guide',
    authority: 'Goods and Services Tax Network',
    url: 'https://www.gst.gov.in/',
  },
  pfrda: {
    label: 'PFRDA — NPS & Pension Schemes',
    authority: 'Pension Fund Regulatory and Development Authority',
    url: 'https://www.pfrda.org.in/',
  },
  cybercrime: {
    label: 'National Cyber Crime Reporting Portal (1930)',
    authority: 'Ministry of Home Affairs, Govt. of India',
    url: 'https://cybercrime.gov.in/',
  },
  sachet: {
    label: 'RBI Sachet — Report Illegal Schemes',
    authority: 'Reserve Bank of India',
    url: 'https://sachet.rbi.org.in/',
  },
  cms: {
    label: 'RBI Integrated Ombudsman (CMS)',
    authority: 'Reserve Bank of India',
    url: 'https://cms.rbi.org.in/',
  },
  dicgc: {
    label: 'DICGC — Bank Deposit Insurance',
    authority: 'Deposit Insurance and Credit Guarantee Corporation',
    url: 'https://www.dicgc.org.in/',
  },
};

export const MODULES: ModuleInfo[] = [
  {
    id: 'banking-basics',
    number: 1,
    title: 'Banking Basics',
    shortTitle: 'Banking',
    description:
      'Open and manage your first bank account confidently, understand passbooks, KYC, interest, FDs, RDs, ATM safety, and deposit insurance.',
    icon: 'Landmark',
    featureCount: 10,
    audience: 'Students, rural savers & first-time account holders',
    outcomes: [
      'Choose the right account type without hidden minimum-balance penalties',
      'Read bank statements, interest rates, and deposit insurance limits clearly',
      'Complete KYC and nomination to protect your family',
    ],
    references: [OFFICIAL_REFS.rbi, OFFICIAL_REFS.pmjdy, OFFICIAL_REFS.dicgc],
  },
  {
    id: 'digital-payments',
    number: 2,
    title: 'Digital Payments & UPI',
    shortTitle: 'UPI & Payments',
    description:
      'Pay bills, transfer money, and shop online safely using UPI, QR codes, NEFT, IMPS, RTGS, BBPS, and auto-pay mandates.',
    icon: 'Smartphone',
    featureCount: 10,
    audience: 'Everyday smartphone users & families',
    outcomes: [
      'Pick the right transfer rail between UPI, IMPS, NEFT, and RTGS',
      'Spot the difference between paying money and receiving money on UPI',
      'Dispute failed digital transactions within official timelines',
    ],
    references: [OFFICIAL_REFS.npci, OFFICIAL_REFS.rbi],
  },
  {
    id: 'saving-budgeting',
    number: 3,
    title: 'Saving & Smart Budgeting',
    shortTitle: 'Budgeting',
    description:
      'Build practical monthly budgets, emergency funds, needs-vs-wants clarity, sinking funds, and family expense routines that stick.',
    icon: 'PiggyBank',
    featureCount: 10,
    audience: 'Everyone building monthly cash-flow control',
    outcomes: [
      'Apply the 50/30/20 rule to real Indian monthly incomes',
      'Build a 3–6 month emergency reserve safely before investing',
      'Stop silent leaks from impulse spending and forgotten subscriptions',
    ],
    references: [OFFICIAL_REFS.ncfe, OFFICIAL_REFS.rbi],
  },
  {
    id: 'loans-credit',
    number: 4,
    title: 'Loans, Credit & Debt',
    shortTitle: 'Credit & Loans',
    description:
      'Understand EMIs, interest calculations, credit scores, credit cards, education/home loans, and healthy strategies to become debt-free.',
    icon: 'CreditCard',
    featureCount: 10,
    audience: 'Borrowers, students & salaried professionals',
    outcomes: [
      'Calculate true loan cost including processing fees and compound interest',
      'Maintain a strong 750+ credit score by paying in full on time',
      'Compare Snowball vs Avalanche repayment and avoid illegal loan apps',
    ],
    references: [OFFICIAL_REFS.rbi, OFFICIAL_REFS.cms],
  },
  {
    id: 'investing-foundations',
    number: 5,
    title: 'Investing Foundations',
    shortTitle: 'Investing',
    description:
      'Move beyond savings with compounding, inflation protection, asset allocation, PPF, SSY, sovereign bonds, gold, and risk profiling.',
    icon: 'TrendingUp',
    featureCount: 10,
    audience: 'Beginners starting long-term wealth building',
    outcomes: [
      'Measure real returns after subtracting inflation and taxes',
      'Understand risk vs return and why diversification reduces shocks',
      'Use government-backed long-term options like PPF, EPF, and SSY',
    ],
    references: [OFFICIAL_REFS.sebi, OFFICIAL_REFS.ncfe, OFFICIAL_REFS.rbi],
  },
  {
    id: 'mutual-funds-markets',
    number: 6,
    title: 'Mutual Funds, SIP & Markets',
    shortTitle: 'Mutual Funds',
    description:
      'Demystify SIPs, index funds, NAV, expense ratios, equities, ETFs, demat accounts, and disciplined long-term market habits.',
    icon: 'BarChart3',
    featureCount: 10,
    audience: 'New investors exploring equity & debt markets',
    outcomes: [
      'Compare Direct vs Regular plans and read fund expense ratios',
      'Understand how rupee-cost averaging works through SIPs',
      'Avoid market timing traps, tips, and unregistered advisory scams',
    ],
    references: [OFFICIAL_REFS.sebi, OFFICIAL_REFS.ncfe],
  },
  {
    id: 'insurance-protection',
    number: 7,
    title: 'Insurance & Risk Protection',
    shortTitle: 'Insurance',
    description:
      'Protect your family and assets with pure term life cover, health insurance, cashless claims, motor/home cover, and nomination hygiene.',
    icon: 'ShieldCheck',
    featureCount: 9,
    audience: 'Families, earning members & first-time buyers',
    outcomes: [
      'Separate pure protection (term life) from low-return endowment plans',
      'Check room-rent caps, waiting periods, and exclusions in health policies',
      'Understand claim settlement steps and policyholder grievance rights',
    ],
    references: [OFFICIAL_REFS.irdai, OFFICIAL_REFS.ncfe],
  },
  {
    id: 'taxes-compliance',
    number: 8,
    title: 'Taxes, Filing & Compliance',
    shortTitle: 'Taxes',
    description:
      'Read salary slips, compare Old vs New tax regimes, verify Form 16/26AS/AIS, claim legal deductions, and understand GST basics.',
    icon: 'ReceiptText',
    featureCount: 9,
    audience: 'Salaried earners, freelancers & small businesses',
    outcomes: [
      'Decode gross pay, deductions, and take-home salary on your payslip',
      'File accurate ITRs using Form 16, AIS, and Form 26AS verification',
      'Understand TDS refunds, advance tax, and GST registration thresholds',
    ],
    references: [OFFICIAL_REFS.incometax, OFFICIAL_REFS.gst],
  },
  {
    id: 'fraud-safety',
    number: 9,
    title: 'Fraud Safety & Consumer Rights',
    shortTitle: 'Fraud Safety',
    description:
      'Defend yourself against phishing, fake QR requests, OTP scams, Ponzi schemes, digital arrest calls, and learn exact reporting steps.',
    icon: 'ShieldAlert',
    featureCount: 9,
    audience: 'Every bank, UPI & internet user',
    outcomes: [
      'Recognize urgency, secrecy, and guaranteed-return red flags immediately',
      'Secure banking apps, SIM cards, and devices with basic hygiene',
      'Use helpline 1930, cybercrime.gov.in, and RBI CMS effectively',
    ],
    references: [OFFICIAL_REFS.cybercrime, OFFICIAL_REFS.sachet, OFFICIAL_REFS.cms],
  },
  {
    id: 'business-retirement',
    number: 10,
    title: 'Business, Retirement & Life Planning',
    shortTitle: 'Life Planning',
    description:
      'Manage small-business cash flow, plan retirement with NPS/EPF, organize wills & nominees, and navigate major life milestones.',
    icon: 'Compass',
    featureCount: 8,
    audience: 'Small shop owners, families & long-term planners',
    outcomes: [
      'Separate personal household money from small-business working capital',
      'Estimate retirement corpus taking inflation and healthcare into account',
      'Prepare a clean family financial checklist with updated nominees',
    ],
    references: [OFFICIAL_REFS.pfrda, OFFICIAL_REFS.ncfe, OFFICIAL_REFS.rbi],
  },
];

export const getModuleById = (id: string): ModuleInfo | undefined =>
  MODULES.find((m) => m.id === id);
