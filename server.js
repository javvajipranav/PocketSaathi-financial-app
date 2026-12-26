// server.ts
import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

// src/data/modules.ts
var OFFICIAL_REFS = {
  rbi: {
    label: "RBI Kehta Hai \u2014 Consumer Education",
    authority: "Reserve Bank of India",
    url: "https://www.rbi.org.in/"
  },
  ncfe: {
    label: "NCFE Financial Literacy Portal",
    authority: "National Centre for Financial Education",
    url: "https://www.ncfe.org.in/"
  },
  npci: {
    label: "NPCI \u2014 UPI & Digital Payments Guide",
    authority: "National Payments Corporation of India",
    url: "https://www.npci.org.in/"
  },
  sebi: {
    label: "SEBI Investor Education Portal",
    authority: "Securities and Exchange Board of India",
    url: "https://investor.sebi.gov.in/"
  },
  pmjdy: {
    label: "PMJDY \u2014 Jan Dhan Yojana",
    authority: "Ministry of Finance, Govt. of India",
    url: "https://pmjdy.gov.in/"
  },
  irdai: {
    label: "IRDAI Policyholder Protection",
    authority: "Insurance Regulatory and Development Authority of India",
    url: "https://www.irdai.gov.in/"
  },
  incometax: {
    label: "Income Tax e-Filing Portal",
    authority: "Income Tax Department, Govt. of India",
    url: "https://www.incometax.gov.in/"
  },
  gst: {
    label: "GST Portal \u2014 Small Business Guide",
    authority: "Goods and Services Tax Network",
    url: "https://www.gst.gov.in/"
  },
  pfrda: {
    label: "PFRDA \u2014 NPS & Pension Schemes",
    authority: "Pension Fund Regulatory and Development Authority",
    url: "https://www.pfrda.org.in/"
  },
  cybercrime: {
    label: "National Cyber Crime Reporting Portal (1930)",
    authority: "Ministry of Home Affairs, Govt. of India",
    url: "https://cybercrime.gov.in/"
  },
  sachet: {
    label: "RBI Sachet \u2014 Report Illegal Schemes",
    authority: "Reserve Bank of India",
    url: "https://sachet.rbi.org.in/"
  },
  cms: {
    label: "RBI Integrated Ombudsman (CMS)",
    authority: "Reserve Bank of India",
    url: "https://cms.rbi.org.in/"
  },
  dicgc: {
    label: "DICGC \u2014 Bank Deposit Insurance",
    authority: "Deposit Insurance and Credit Guarantee Corporation",
    url: "https://www.dicgc.org.in/"
  }
};
var MODULES = [
  {
    id: "banking-basics",
    number: 1,
    title: "Banking Basics",
    shortTitle: "Banking",
    description: "Open and manage your first bank account confidently, understand passbooks, KYC, interest, FDs, RDs, ATM safety, and deposit insurance.",
    icon: "Landmark",
    featureCount: 10,
    audience: "Students, rural savers & first-time account holders",
    outcomes: [
      "Choose the right account type without hidden minimum-balance penalties",
      "Read bank statements, interest rates, and deposit insurance limits clearly",
      "Complete KYC and nomination to protect your family"
    ],
    references: [OFFICIAL_REFS.rbi, OFFICIAL_REFS.pmjdy, OFFICIAL_REFS.dicgc]
  },
  {
    id: "digital-payments",
    number: 2,
    title: "Digital Payments & UPI",
    shortTitle: "UPI & Payments",
    description: "Pay bills, transfer money, and shop online safely using UPI, QR codes, NEFT, IMPS, RTGS, BBPS, and auto-pay mandates.",
    icon: "Smartphone",
    featureCount: 10,
    audience: "Everyday smartphone users & families",
    outcomes: [
      "Pick the right transfer rail between UPI, IMPS, NEFT, and RTGS",
      "Spot the difference between paying money and receiving money on UPI",
      "Dispute failed digital transactions within official timelines"
    ],
    references: [OFFICIAL_REFS.npci, OFFICIAL_REFS.rbi]
  },
  {
    id: "saving-budgeting",
    number: 3,
    title: "Saving & Smart Budgeting",
    shortTitle: "Budgeting",
    description: "Build practical monthly budgets, emergency funds, needs-vs-wants clarity, sinking funds, and family expense routines that stick.",
    icon: "PiggyBank",
    featureCount: 10,
    audience: "Everyone building monthly cash-flow control",
    outcomes: [
      "Apply the 50/30/20 rule to real Indian monthly incomes",
      "Build a 3\u20136 month emergency reserve safely before investing",
      "Stop silent leaks from impulse spending and forgotten subscriptions"
    ],
    references: [OFFICIAL_REFS.ncfe, OFFICIAL_REFS.rbi]
  },
  {
    id: "loans-credit",
    number: 4,
    title: "Loans, Credit & Debt",
    shortTitle: "Credit & Loans",
    description: "Understand EMIs, interest calculations, credit scores, credit cards, education/home loans, and healthy strategies to become debt-free.",
    icon: "CreditCard",
    featureCount: 10,
    audience: "Borrowers, students & salaried professionals",
    outcomes: [
      "Calculate true loan cost including processing fees and compound interest",
      "Maintain a strong 750+ credit score by paying in full on time",
      "Compare Snowball vs Avalanche repayment and avoid illegal loan apps"
    ],
    references: [OFFICIAL_REFS.rbi, OFFICIAL_REFS.cms]
  },
  {
    id: "investing-foundations",
    number: 5,
    title: "Investing Foundations",
    shortTitle: "Investing",
    description: "Move beyond savings with compounding, inflation protection, asset allocation, PPF, SSY, sovereign bonds, gold, and risk profiling.",
    icon: "TrendingUp",
    featureCount: 10,
    audience: "Beginners starting long-term wealth building",
    outcomes: [
      "Measure real returns after subtracting inflation and taxes",
      "Understand risk vs return and why diversification reduces shocks",
      "Use government-backed long-term options like PPF, EPF, and SSY"
    ],
    references: [OFFICIAL_REFS.sebi, OFFICIAL_REFS.ncfe, OFFICIAL_REFS.rbi]
  },
  {
    id: "mutual-funds-markets",
    number: 6,
    title: "Mutual Funds, SIP & Markets",
    shortTitle: "Mutual Funds",
    description: "Demystify SIPs, index funds, NAV, expense ratios, equities, ETFs, demat accounts, and disciplined long-term market habits.",
    icon: "BarChart3",
    featureCount: 10,
    audience: "New investors exploring equity & debt markets",
    outcomes: [
      "Compare Direct vs Regular plans and read fund expense ratios",
      "Understand how rupee-cost averaging works through SIPs",
      "Avoid market timing traps, tips, and unregistered advisory scams"
    ],
    references: [OFFICIAL_REFS.sebi, OFFICIAL_REFS.ncfe]
  },
  {
    id: "insurance-protection",
    number: 7,
    title: "Insurance & Risk Protection",
    shortTitle: "Insurance",
    description: "Protect your family and assets with pure term life cover, health insurance, cashless claims, motor/home cover, and nomination hygiene.",
    icon: "ShieldCheck",
    featureCount: 9,
    audience: "Families, earning members & first-time buyers",
    outcomes: [
      "Separate pure protection (term life) from low-return endowment plans",
      "Check room-rent caps, waiting periods, and exclusions in health policies",
      "Understand claim settlement steps and policyholder grievance rights"
    ],
    references: [OFFICIAL_REFS.irdai, OFFICIAL_REFS.ncfe]
  },
  {
    id: "taxes-compliance",
    number: 8,
    title: "Taxes, Filing & Compliance",
    shortTitle: "Taxes",
    description: "Read salary slips, compare Old vs New tax regimes, verify Form 16/26AS/AIS, claim legal deductions, and understand GST basics.",
    icon: "ReceiptText",
    featureCount: 9,
    audience: "Salaried earners, freelancers & small businesses",
    outcomes: [
      "Decode gross pay, deductions, and take-home salary on your payslip",
      "File accurate ITRs using Form 16, AIS, and Form 26AS verification",
      "Understand TDS refunds, advance tax, and GST registration thresholds"
    ],
    references: [OFFICIAL_REFS.incometax, OFFICIAL_REFS.gst]
  },
  {
    id: "fraud-safety",
    number: 9,
    title: "Fraud Safety & Consumer Rights",
    shortTitle: "Fraud Safety",
    description: "Defend yourself against phishing, fake QR requests, OTP scams, Ponzi schemes, digital arrest calls, and learn exact reporting steps.",
    icon: "ShieldAlert",
    featureCount: 9,
    audience: "Every bank, UPI & internet user",
    outcomes: [
      "Recognize urgency, secrecy, and guaranteed-return red flags immediately",
      "Secure banking apps, SIM cards, and devices with basic hygiene",
      "Use helpline 1930, cybercrime.gov.in, and RBI CMS effectively"
    ],
    references: [OFFICIAL_REFS.cybercrime, OFFICIAL_REFS.sachet, OFFICIAL_REFS.cms]
  },
  {
    id: "business-retirement",
    number: 10,
    title: "Business, Retirement & Life Planning",
    shortTitle: "Life Planning",
    description: "Manage small-business cash flow, plan retirement with NPS/EPF, organize wills & nominees, and navigate major life milestones.",
    icon: "Compass",
    featureCount: 8,
    audience: "Small shop owners, families & long-term planners",
    outcomes: [
      "Separate personal household money from small-business working capital",
      "Estimate retirement corpus taking inflation and healthcare into account",
      "Prepare a clean family financial checklist with updated nominees"
    ],
    references: [OFFICIAL_REFS.pfrda, OFFICIAL_REFS.ncfe, OFFICIAL_REFS.rbi]
  }
];

// src/data/featuresPart1.ts
var { rbi, pmjdy, dicgc, npci, ncfe, sebi, cms, sachet } = OFFICIAL_REFS;
var FEATURES_PART_1 = [
  // MODULE 1: BANKING BASICS (1–10)
  {
    id: "types-of-bank-accounts",
    number: 1,
    moduleId: "banking-basics",
    title: "Types of Bank Accounts",
    summary: "Savings, current, salary, zero-balance BSBDA, and joint accounts explained simply.",
    category: "Accounts",
    level: "Beginner",
    readMinutes: 4,
    icon: "Landmark",
    overview: "A bank account keeps your money safer than cash at home and lets you pay, receive, and earn interest. Banks offer different account types depending on whether you are saving personally, receiving a salary, or running a shop.",
    whyItMatters: "Choosing the wrong account can cause monthly minimum-balance penalties or stop you from accessing features needed for a business.",
    example: "Ramesh earns \u20B918,000/month at a workshop. A zero-balance Basic Savings Bank Deposit Account (BSBDA) or salary account avoids the \u20B92,000\u2013\u20B910,000 monthly average balance penalty that regular private bank accounts charge.",
    steps: [
      "Match your need: personal savings (Savings), employer payouts (Salary), shop transactions (Current).",
      "Check the Monthly Average Balance (MAB) requirement before signing the form.",
      "Ask about free ATM withdrawals, cheque leaves, and SMS alert charges.",
      'For shared family expenses, consider a Joint Account with clear operating instructions ("Either or Survivor").'
    ],
    mistakes: [
      "Opening a high-MAB savings account without checking penalty charges.",
      "Mixing daily shop supplier payments inside a personal savings account."
    ],
    safetyTip: "Never share your blank signed cheques, ATM card, or internet banking login with anyone helping you open an account.",
    keyTakeaways: [
      "Savings accounts earn interest on idle money; current accounts do not.",
      "BSBDA / Jan Dhan accounts have zero minimum balance rules.",
      "Salary accounts may convert to regular accounts if salary stops for 3+ months."
    ],
    references: [rbi, pmjdy]
  },
  {
    id: "kyc-and-opening-account",
    number: 2,
    moduleId: "banking-basics",
    title: "KYC & Account Opening Process",
    summary: "Officially valid documents, Video KYC, e-KYC, and periodic re-KYC rules.",
    category: "Compliance",
    level: "Beginner",
    readMinutes: 4,
    icon: "UserCheck",
    overview: "KYC stands for Know Your Customer. It is how banks verify your identity and address using Officially Valid Documents (OVDs) such as Passport, Driving Licence, Voter ID, NREGA job card, or Aadhaar (with consent), along with PAN or Form 60.",
    whyItMatters: "Incomplete KYC or ignoring a genuine periodic re-KYC notice can temporarily freeze withdrawals and digital transfers.",
    example: "Kavya opens an account using Video KYC from home in 10 minutes with her original PAN card and Aadhaar OTP verification\u2014no paper photocopies needed.",
    steps: [
      "Carry original ID and address proof plus one passport photo if visiting a branch.",
      "Submit PAN or Form 60 if you do not have a PAN card yet.",
      "Verify your mobile number and email accurately to receive transaction alerts.",
      "Update KYC only at a branch, official bank app, or official website when notified."
    ],
    mistakes: [
      'Clicking SMS or WhatsApp links claiming "Your account will be blocked in 2 hours, update KYC here."',
      "Using someone else\u2019s mobile number for OTP alerts."
    ],
    safetyTip: "Banks never ask for KYC updates via WhatsApp video calls, remote-access apps, or unsolicited links.",
    keyTakeaways: [
      "KYC prevents identity theft and money laundering.",
      "Re-KYC is required periodically (usually every 2, 8, or 10 years by risk category).",
      "Always verify KYC notices through your bank\u2019s official branch or toll-free number."
    ],
    references: [rbi, pmjdy]
  },
  {
    id: "passbook-and-bank-statements",
    number: 3,
    moduleId: "banking-basics",
    title: "Reading Passbooks & Bank Statements",
    summary: "Understand debit, credit, running balance, UTR numbers, and cryptic codes.",
    category: "Daily Banking",
    level: "Beginner",
    readMinutes: 4,
    icon: "BookOpen",
    overview: "Your passbook or PDF statement is the official record of every rupee entering and leaving your account. Learning to read abbreviations like UPI, NEFT, IMPS, ECS, DR, and CR helps you spot errors or unauthorized charges early.",
    whyItMatters: "Unnoticed auto-debits, duplicate merchant charges, or annual card fees quietly drain thousands of rupees every year.",
    example: 'While reviewing her monthly statement, Ananya notices "DR \u20B9299 \u2014 ECS" for an old app trial she forgot to cancel, saving \u20B93,588/year once cancelled.',
    steps: [
      "Download or print your bank statement on the 1st of every month.",
      "Check DR (Debit = money out) and CR (Credit = money in) columns line by line.",
      "Note the UTR / RRN reference number for any disputed or failed transfer.",
      "Verify the closing balance matches your mental estimate and bank SMS alerts."
    ],
    mistakes: [
      "Waiting six months before checking transactions or updating the passbook.",
      "Deleting bank SMS transaction alerts without reading them."
    ],
    safetyTip: "Report any unknown debit transaction to your bank immediately\u2014reporting within 3 days limits your liability under RBI rules.",
    keyTakeaways: [
      "DR means money left your account; CR means money entered it.",
      "Every digital transfer carries a unique UTR or RRN reference number.",
      "A 5-minute monthly review catches leaks and fraud quickly."
    ],
    references: [rbi]
  },
  {
    id: "savings-interest-calculation",
    number: 4,
    moduleId: "banking-basics",
    title: "How Savings Interest Is Calculated",
    summary: "Daily balance method, quarterly payouts, and real value after inflation.",
    category: "Interest",
    level: "Beginner",
    readMinutes: 3,
    icon: "Percent",
    overview: "Banks calculate savings account interest on your daily closing balance\u2014not on the lowest balance of the month\u2014and typically credit it once every quarter (every 3 months).",
    whyItMatters: "Regular savings accounts usually pay 2.5%\u20134% per year, which is lower than typical inflation (~5%\u20136%). Keeping huge sums idle in savings silently loses buying power.",
    example: "If you keep \u20B950,000 at 3% annual interest, you earn roughly \u20B91,500 in a year (~\u20B9375 per quarter). If inflation is 6%, those goods cost \u20B93,000 more next year.",
    steps: [
      "Use your savings account for daily bills and 1 month of cash buffer.",
      "Check whether your bank offers sweep-in FD options for surplus balances.",
      "Remember Section 80TTA lets individuals claim deduction up to \u20B910,000 on savings interest (Old Regime)."
    ],
    formula: "Daily Interest = (Daily Closing Balance \xD7 Annual Rate) \xF7 365",
    mistakes: [
      "Assuming a 3% savings account keeps pace with rising grocery and education costs.",
      "Leaving lakhs of rupees untouched in a regular savings account for years."
    ],
    safetyTip: 'Be skeptical of any unregulated app promising 15%\u201330% interest on a "savings wallet".',
    keyTakeaways: [
      "Interest accrues daily and usually credits quarterly.",
      "Compare sweep-in FDs or liquid funds once your buffer exceeds daily needs.",
      "Savings interest is taxable under Income from Other Sources."
    ],
    references: [rbi, ncfe],
    relatedCalculatorId: "simple-interest"
  },
  {
    id: "fixed-deposits-and-rds",
    number: 5,
    moduleId: "banking-basics",
    title: "Fixed Deposits (FD) & Recurring Deposits (RD)",
    summary: "Lock-in lump sums or save monthly safely with guaranteed returns and tax basics.",
    category: "Deposits",
    level: "Beginner",
    readMinutes: 5,
    icon: "Lock",
    overview: "A Fixed Deposit (FD) lets you park a lump sum for a fixed tenure at a promised interest rate. A Recurring Deposit (RD) lets you deposit a fixed amount every month\u2014ideal for salaried earners or students building discipline.",
    whyItMatters: "FDs and RDs give predictable returns without stock-market swings, making them reliable for short-term goals within 1\u20133 years.",
    example: "Saving \u20B93,000/month in a 12-month RD at 6.8% gives roughly \u20B937,350 at maturity\u2014enough for an annual insurance premium or college exam fee without borrowing.",
    steps: [
      "Split large FDs into smaller ladders (e.g., 6, 12, 24 months) to avoid breaking the whole amount early.",
      "Check premature withdrawal penalties (often 0.5%\u20131% lower interest).",
      "Senior citizens typically receive 0.25%\u20130.50% extra interest.",
      "Submit Form 15G/15H only if your total annual income is below the taxable limit."
    ],
    formula: "FD Maturity = P \xD7 (1 + r/n)^(n \xD7 t)",
    mistakes: [
      "Locking your entire emergency fund into a non-callable 5-year tax-saver FD.",
      "Forgetting that FD interest is taxed at your income slab rate (TDS applies above threshold)."
    ],
    safetyTip: "Check that the bank is RBI-scheduled so deposits qualify for DICGC insurance up to \u20B95 lakh.",
    keyTakeaways: [
      "FD works for lump sums; RD works for monthly habit building.",
      "FD laddering balances liquidity with better interest rates.",
      "Always add a nominee to every FD and RD receipt."
    ],
    references: [rbi, dicgc],
    relatedCalculatorId: "compound-interest"
  },
  {
    id: "atm-debit-card-safety",
    number: 6,
    moduleId: "banking-basics",
    title: "ATM & Debit Card Safety Rules",
    summary: "Safe cash withdrawals, transaction limits, contactless controls, and card skimming checks.",
    category: "Card Safety",
    level: "Beginner",
    readMinutes: 4,
    icon: "CreditCard",
    overview: "A debit card spends money directly from your bank account. Managing daily spending limits and knowing how to spot tampered ATM slots keeps your savings safe from skimming or shoulder-surfing.",
    whyItMatters: "Unlike credit card disputes, stolen debit-card money leaves your bank account immediately while investigations take time.",
    example: "Harish turns off international usage and sets his domestic ATM cash limit to \u20B95,000 inside his bank app, raising it briefly only when needed.",
    steps: [
      "Cover the keypad with your other hand while entering your 4-digit PIN.",
      "Gently check the card slot for loose plastic overlays or hidden pinhole cameras.",
      "Disable international and tap-to-pay features inside your bank app when unused.",
      "Block a lost card instantly through your bank app or 24\xD77 helpline."
    ],
    mistakes: [
      "Accepting help from strangers standing inside the ATM booth.",
      "Writing your ATM PIN on the back of the card or saving it in contacts."
    ],
    safetyTip: "If an ATM fails to dispense cash but debits money, keep the slip and complain immediately\u2014banks must auto-reverse within T+5 days.",
    keyTakeaways: [
      "Always shield your PIN and avoid distracted ATM exits.",
      "Use bank-app toggles to disable unused channels (ATM, POS, Online, International).",
      "Auto-reversal penalty applies if banks delay failed ATM refunds beyond T+5 working days."
    ],
    references: [rbi]
  },
  {
    id: "cheques-and-dd",
    number: 7,
    moduleId: "banking-basics",
    title: "Cheques, Account Payee & Demand Drafts",
    summary: "How to write a safe cheque, prevent alteration, and understand bounce penalties.",
    category: "Instruments",
    level: "Beginner",
    readMinutes: 4,
    icon: "FileText",
    overview: "Even with UPI, cheques and Demand Drafts (DD) are still widely used for rent deposits, school fees, property deals, and business invoices. Writing them cleanly prevents fraud and legal bounce notices.",
    whyItMatters: "A bounced cheque attracts bank charges and can trigger legal action under Section 138 of the Negotiable Instruments Act.",
    example: 'When giving a landlord a \u20B925,000 deposit cheque, Meera draws two parallel lines on the top-left ("A/C Payee Only"), crosses out "or bearer", and writes the exact name without leaving gaps.',
    steps: [
      'Draw two parallel lines in the top-left corner and write "A/C Payee Only".',
      'Write the payee name clearly, draw a line after it, and strike through "or bearer".',
      'Write the amount in words ending with "Only" and figures with "/-" right after.',
      "Check the date (valid for 3 months) and ensure sufficient balance before handing it over."
    ],
    mistakes: [
      "Signing a blank cheque for a lender, landlord, or agent.",
      "Leaving wide empty spaces before the written amount where digits could be added."
    ],
    safetyTip: "Use your bank\u2019s Positive Pay System (PPS) for high-value cheques (\u20B950,000+ or as notified) to pre-confirm details.",
    keyTakeaways: [
      "Account-payee cheques can only be deposited into the named person\u2019s bank account.",
      "Cheques are valid for 3 months from the date written.",
      "A Demand Draft is prepaid by the bank so it cannot bounce for insufficient funds."
    ],
    references: [rbi]
  },
  {
    id: "nomination-in-banking",
    number: 8,
    moduleId: "banking-basics",
    title: "Why Nomination Matters in Every Account",
    summary: "Add or update nominees in savings accounts, FDs, and lockers in 2 minutes.",
    category: "Protection",
    level: "Beginner",
    readMinutes: 3,
    icon: "Users",
    overview: "A nominee is the person authorized to receive the money or locker contents from the bank easily if the account holder passes away. Without a nominee, families face months of paperwork and legal succession certificates.",
    whyItMatters: "Billions of rupees sit unclaimed in Indian banks simply because families did not know about accounts or had no nominee recorded.",
    example: "After getting married, Suresh updates his savings account, FD, and PPF nominees online in 5 minutes and stores the account list in a family folder.",
    steps: [
      'Log in to your bank app or visit the branch to check "Nomination Status" on every account.',
      "Add full legal name, date of birth, and relationship of your chosen nominee.",
      "Review nominations after major life events (marriage, birth of a child, bereavement).",
      "Note that under Indian law, a nominee is a trustee for legal heirs unless specified in a will."
    ],
    mistakes: [
      "Assuming a savings account nominee automatically covers your FDs or demat account.",
      "Leaving outdated or deceased relatives listed as nominees."
    ],
    safetyTip: "Check RBI\u2019s UDGAM portal if your family ever needs to trace old unclaimed deposits across banks.",
    keyTakeaways: [
      "Nomination makes fund release faster and stress-free for family members.",
      "A nominee receives funds smoothly, while a Will decides final legal ownership.",
      "Every account, FD, locker, PF, and insurance policy needs its own nominee."
    ],
    references: [rbi, ncfe]
  },
  {
    id: "dicgc-deposit-insurance",
    number: 9,
    moduleId: "banking-basics",
    title: "Bank Deposit Insurance (DICGC \u20B95 Lakh Rule)",
    summary: "How your money stays protected if a scheduled bank ever fails.",
    category: "Protection",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Shield",
    overview: "DICGC (Deposit Insurance and Credit Guarantee Corporation), a subsidiary of RBI, insures bank deposits\u2014savings, fixed, current, and recurring\u2014up to \u20B95 lakh per depositor per bank (including principal and interest).",
    whyItMatters: "If you hold \u20B912 lakh across an FD and savings account in the same bank, only \u20B95 lakh is insured by DICGC. Splitting larger reserves across two insured banks protects more.",
    example: "Deepa and her husband keep \u20B94.5 lakh in Bank A and \u20B94.5 lakh in Bank B, keeping their entire \u20B99 lakh emergency and FD reserve within DICGC insurance coverage.",
    steps: [
      "Verify your bank is listed as insured on the official DICGC website.",
      "Remember the \u20B95 lakh cap combines ALL accounts held in the same right and capacity at the same bank.",
      "Separate deposits across banks if your safe savings exceed \u20B95 lakh."
    ],
    mistakes: [
      "Thinking each FD receipt in the same bank gets a separate \u20B95 lakh cover.",
      "Assuming cooperative credit societies not registered as banks have DICGC cover."
    ],
    safetyTip: "Check the bank\u2019s RBI license status before trusting unusually high FD interest rates at small unknown entities.",
    keyTakeaways: [
      "\u20B95 lakh limit includes both principal and accrued interest.",
      "Limit applies per depositor, per bank (all branches combined).",
      "Always verify DICGC membership for small or cooperative banks."
    ],
    references: [dicgc, rbi]
  },
  {
    id: "ifsc-micr-banking-codes",
    number: 10,
    moduleId: "banking-basics",
    title: "IFSC, MICR & Branch Codes Explained",
    summary: "Decode the 11-character IFSC and 9-digit MICR numbers printed on your cheque.",
    category: "Daily Banking",
    level: "Beginner",
    readMinutes: 3,
    icon: "Hash",
    overview: "IFSC (Indian Financial System Code) is an 11-character code identifying a specific bank branch for online transfers (NEFT/IMPS/RTGS). MICR is a 9-digit code at the bottom of a cheque used for fast automated clearing.",
    whyItMatters: "Entering the wrong IFSC code or account number can send money to the wrong branch or delay an urgent payment.",
    example: 'In "SBIN0001234", the first 4 letters (SBIN) identify State Bank of India, the 5th character is always zero (0), and the last 6 digits (001234) identify the branch.',
    steps: [
      "Always find IFSC directly from your passbook, cheque leaf, or bank\u2019s official website.",
      "Double-check merged bank IFSC codes (some old banks updated codes after mergers).",
      'Note the 5th character of every IFSC code is always the digit "0" (zero), not the letter "O".'
    ],
    mistakes: [
      'Typing the letter "O" instead of zero "0" in the 5th position.',
      "Copying IFSC codes from random unverified third-party directories."
    ],
    safetyTip: "Test a brand-new bank transfer with \u20B910\u2013\u20B9100 first to confirm the recipient receives it safely.",
    keyTakeaways: [
      "IFSC has 11 characters: 4 letters + 0 + 6 branch characters.",
      "MICR helps cheque-clearing machines read city, bank, and branch.",
      "Always confirm account details with a tiny test transfer for large sums."
    ],
    references: [rbi, npci]
  },
  // MODULE 2: DIGITAL PAYMENTS & UPI (11–20)
  {
    id: "what-is-upi",
    number: 11,
    moduleId: "digital-payments",
    title: "How UPI Works (VPAs, Apps & PIN)",
    summary: "Send money 24\xD77 straight between bank accounts without sharing account numbers.",
    category: "UPI",
    level: "Beginner",
    readMinutes: 4,
    icon: "Smartphone",
    overview: "UPI (Unified Payments Interface), built by NPCI, links your bank account to a simple ID (like name@bank) so you can send or receive money instantly 24\xD77 from a smartphone without fees for personal transfers.",
    whyItMatters: "Understanding how UPI connects to your SIM card and bank account prevents costly mistakes and keeps you independent from cash shortages.",
    example: "Sunita pays \u20B985 for vegetables by scanning the shop\u2019s QR code, confirming the shop name displayed on screen, and entering her 4- or 6-digit UPI PIN.",
    steps: [
      "Install a trusted UPI app directly from Google Play Store or Apple App Store.",
      "Verify the SIM card linked to your bank account is inside your phone.",
      "Set a unique UPI PIN\u2014different from your phone lock screen or ATM PIN.",
      "Always check the receiver\u2019s verified legal name on screen before entering your PIN."
    ],
    mistakes: [
      "Confusing your UPI PIN with a password needed to receive money.",
      'Setting an obvious PIN like your birth year or "1234".'
    ],
    safetyTip: "Golden Rule: You ONLY enter your UPI PIN to SEND money from your account\u2014NEVER to receive money, refunds, or lottery prizes.",
    keyTakeaways: [
      "UPI works 24\xD77 including Sundays and bank holidays.",
      "You never need your UPI PIN to receive funds.",
      "Personal bank-to-bank UPI transfers have zero transaction charges."
    ],
    references: [npci, rbi]
  },
  {
    id: "qr-code-payment-safety",
    number: 12,
    moduleId: "digital-payments",
    title: "QR Code Payment Safety & Scam Red Flags",
    summary: "How to spot tampered stickers, fake screenshots, and collect-request traps.",
    category: "Safety",
    level: "Beginner",
    readMinutes: 4,
    icon: "QrCode",
    overview: "QR codes turn a shopkeeper\u2019s UPI ID into a scannable square. While fast and safe, scammers sometimes paste fake stickers over shop codes or send collect requests claiming you will receive cash.",
    whyItMatters: 'One careless PIN entry on a fake "refund" QR code drains your account instantaneously.',
    example: 'When selling an old study table online, Vikram rejects a buyer\u2019s WhatsApp QR code saying "Scan and enter PIN to receive \u20B94,000"\u2014knowing scanning to receive is always a scam.',
    steps: [
      "Confirm the receiver name shown in your app matches the shop or person before paying.",
      "Inspect physical QR stickers for signs of being pasted over an older label.",
      "Never rely on a customer\u2019s payment screenshot alone\u2014confirm inside your own bank SMS or app.",
      'Decline unexpected "Collect / Pay Request" pop-ups from unknown contacts.'
    ],
    mistakes: [
      'Scanning a QR code sent over WhatsApp to "receive" a refund or sale payment.',
      "Rushing through the payment screen without reading the merchant name."
    ],
    safetyTip: "If a stranger sends a QR code promising to credit money to you, block and report them immediately.",
    keyTakeaways: [
      "Scanning a QR code always initiates a payment out, never money in.",
      "Shopkeepers should wait for official soundbox or bank-app credit alerts.",
      "Always double-check the rupee amount (avoid extra zeros like \u20B95000 instead of \u20B9500)."
    ],
    references: [npci, rbi]
  },
  {
    id: "neft-rtgs-imps-guide",
    number: 13,
    moduleId: "digital-payments",
    title: "NEFT vs IMPS vs RTGS Explained",
    summary: "Pick the right bank transfer rail based on amount, speed, and fees.",
    category: "Transfers",
    level: "Beginner",
    readMinutes: 4,
    icon: "ArrowLeftRight",
    overview: "Beyond UPI (usually capped at \u20B91 lakh/day for most transfers), Indian banks offer NEFT, IMPS, and RTGS for online account-to-account transfers.",
    whyItMatters: "Knowing which method to use avoids delays when paying college fees, rent deposits, property advances, or supplier invoices.",
    example: "To pay a \u20B93.5 lakh hospital deposit instantly, Arjun uses RTGS (minimum \u20B92 lakh, real-time settlement, no upper cap). For \u20B940,000 urgent rent, he uses IMPS or UPI.",
    steps: [
      "Use UPI for quick everyday payments up to \u20B91 lakh (higher for select categories like hospitals/education).",
      "Use IMPS for urgent transfers up to \u20B95 lakh, available 24\xD77.",
      "Use NEFT for any amount with zero online fees (settles in half-hourly batches 24\xD77).",
      "Use RTGS for high-value real-time transfers of \u20B92 lakh and above."
    ],
    mistakes: [
      "Trying to send \u20B92.5 lakh through standard daily UPI when RTGS/NEFT is required.",
      "Skipping the cooling period or test \u20B910 transfer when adding a brand-new beneficiary."
    ],
    safetyTip: "Verify beneficiary account numbers twice; banks credit funds primarily by account number, not just the nickname you typed.",
    keyTakeaways: [
      "NEFT: Any amount, half-hourly batches, free online.",
      "IMPS: Instant 24\xD77 up to \u20B95 lakh (small fee may apply).",
      "RTGS: Instant 24\xD77 for \u20B92 lakh and above."
    ],
    references: [rbi, npci]
  },
  {
    id: "bill-payments-bbps",
    number: 14,
    moduleId: "digital-payments",
    title: "Paying Electricity, Water & Gas Bills (BBPS)",
    summary: "Use Bharat BillPay safely for utilities, FASTag, and mobile recharges with receipts.",
    category: "Bills",
    level: "Beginner",
    readMinutes: 3,
    icon: "Zap",
    overview: "Bharat Bill Payment System (BBPS) lets you pay electricity, water, piped gas, broadband, DTH, FASTag, and loan EMIs from one standardized platform inside trusted bank or UPI apps with instant official confirmation.",
    whyItMatters: "Using official BBPS billers stops you from paying fake lookalike utility websites and keeps every receipt stored digitally.",
    example: "Every 5th of the month, Priya fetches her electricity bill by entering her Consumer Number inside her bank app, verifies the amount matches the SMS from her power board, and downloads the receipt.",
    steps: [
      "Open the Bill Pay / BBPS section in your official bank app or trusted UPI app.",
      "Select your exact state electricity board or utility provider.",
      "Enter your Consumer / CA Number carefully and fetch the live bill.",
      "Save the BBPS transaction ID or screenshot as proof of payment."
    ],
    mistakes: [
      'Clicking SMS links warning "Electricity will be disconnected tonight\u2014pay via this phone number."',
      "Searching Google for customer-care numbers and calling fake helpline listings."
    ],
    safetyTip: "Never pay a utility bill by transferring to a personal mobile number or downloading an APK sent over SMS.",
    keyTakeaways: [
      "BBPS gives standardized, instant confirmation receipts.",
      "Fetch your bill inside the app before paying to confirm the customer name.",
      "Set calendar reminders 3 days before due dates to avoid late penalties."
    ],
    references: [npci, rbi]
  },
  {
    id: "upi-autopay-mandates",
    number: 15,
    moduleId: "digital-payments",
    title: "Managing UPI AutoPay & Standing Instructions",
    summary: "Control recurring SIPs, OTT subscriptions, and cancel unused mandates cleanly.",
    category: "Subscriptions",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Repeat",
    overview: "UPI AutoPay and e-mandates let merchants debit recurring amounts automatically\u2014useful for mutual fund SIPs, utility bills, and OTT apps, but dangerous if forgotten.",
    whyItMatters: "Small \u20B9199 or \u20B9499 monthly subscriptions quietly multiply into \u20B910,000+ of wasted money every year when left active.",
    example: 'Nikhil checks his UPI app\u2019s "AutoPay / Mandates" tab once a quarter and cancels two unused music and cloud-storage trials, recovering \u20B9420 every month.',
    steps: [
      "Review the mandate cap amount, frequency, and end date before approving.",
      "Never confuse an auto-pay mandate prompt with a one-time payment.",
      "Audit all active mandates inside your UPI app every 3 months.",
      "Cancel the mandate inside BOTH the app AND your bank/UPI app when ending a service."
    ],
    mistakes: [
      "Uninstalling an app and assuming the recurring subscription automatically stopped.",
      "Approving a \u20B915,000 mandate limit when the trial only costs \u20B92."
    ],
    safetyTip: "Under RBI rules, you must receive a pre-debit notification at least 24 hours before most recurring card/UPI charges.",
    keyTakeaways: [
      "Deleting an app does not cancel its payment mandate.",
      "Always set the lowest realistic mandate end-date or amount cap.",
      "Audit active mandates every quarter as part of your budget check."
    ],
    references: [npci, rbi]
  },
  {
    id: "upi-lite-offline-payments",
    number: 16,
    moduleId: "digital-payments",
    title: "UPI Lite & Feature-Phone Payments (UPI 123PAY)",
    summary: "PIN-less small payments and UPI access even without internet or a smartphone.",
    category: "Inclusion",
    level: "Beginner",
    readMinutes: 3,
    icon: "WifiOff",
    overview: "UPI Lite keeps a tiny pre-loaded balance (up to small daily limits) on your app for super-fast PIN-less chai/bus payments without cluttering your bank statement. UPI 123PAY lets non-smartphone feature-phone users make UPI payments by voice call or missed call.",
    whyItMatters: "Makes digital payments reliable in crowded markets, low-network rural areas, and for elders using basic keypad phones.",
    example: "Mrs. Lakshmi uses UPI 123PAY on her keypad phone in her village to check her balance and pay \u20B9250 to the local pharmacy safely without relying on mobile data.",
    steps: [
      "For smartphone small-value speed, load \u20B9500\u2013\u20B91,000 into UPI Lite inside your app.",
      "Keep the main UPI account PIN-protected for larger transfers.",
      "For keypad phones, register using your bank\u2019s UPI 123PAY IVR helpline number."
    ],
    mistakes: [
      "Treating a convenience wallet balance as an interest-earning savings account.",
      "Skipping app lock security on a phone with UPI Lite enabled."
    ],
    safetyTip: "Because UPI Lite skips PIN entry for tiny spends, always keep a strong phone screen lock enabled.",
    keyTakeaways: [
      "UPI Lite keeps your bank statement clean of \u20B910\u2013\u20B950 micro-transactions.",
      "UPI 123PAY expands safe digital banking to feature-phone users.",
      "Both are official NPCI-backed facilities."
    ],
    references: [npci]
  },
  {
    id: "failed-transaction-resolution",
    number: 17,
    moduleId: "digital-payments",
    title: "Failed Transactions & Refund Timelines",
    summary: "What to do when money is debited but the merchant says payment failed.",
    category: "Disputes",
    level: "Intermediate",
    readMinutes: 4,
    icon: "RotateCcw",
    overview: 'Sometimes network glitches debit your account while showing "Pending" or "Failed" to the merchant. Under RBI\u2019s Turnaround Time (TAT) framework, failed digital transfers must auto-reverse automatically within fixed days.',
    whyItMatters: "Knowing official deadlines prevents panic and ensures you claim \u20B9100/day delay compensation if banks miss mandated refund windows.",
    example: "Riya\u2019s \u20B91,200 UPI payment is debited, but the shop doesn\u2019t receive it. She saves the UTR number, avoids searching Google for help numbers, and raises a dispute inside her UPI app\u2014the bank reverses it within T+1 day.",
    steps: [
      "Wait a few minutes and check bank SMS/statement before paying a second time.",
      "Note the UTR / Transaction ID, date, amount, and receiver ID.",
      "Raise a dispute strictly inside your official UPI or bank app.",
      "If unresolved after 30 days, escalate free to the RBI Integrated Ombudsman (cms.rbi.org.in)."
    ],
    mistakes: [
      'Searching Google for "UPI refund helpline" (often controlled by scammers).',
      'Downloading remote-support apps like AnyDesk when someone offers to "speed up your refund".'
    ],
    safetyTip: "No genuine bank employee ever needs a screen-sharing app or OTP to process a failed-transaction refund.",
    keyTakeaways: [
      "Typical auto-reversal: UPI T+1 day; IMPS T+1 day; ATM T+5 days.",
      "Banks owe \u20B9100/day compensation for delays beyond RBI\u2019s TAT window.",
      "Always use official in-app dispute buttons, never search-engine numbers."
    ],
    references: [rbi, npci]
  },
  {
    id: "digital-wallets-vs-bank",
    number: 18,
    moduleId: "digital-payments",
    title: "Prepaid Wallets vs Direct Bank Accounts",
    summary: "Understand cashback traps, wallet KYC limits, and zero-interest balances.",
    category: "Wallets",
    level: "Beginner",
    readMinutes: 3,
    icon: "Wallet",
    overview: "Prepaid wallets (PPIs) hold money you load in advance for quick checkouts, transit cards, or meal passes. Unlike bank savings accounts, wallet balances normally earn 0% interest and carry transfer limits.",
    whyItMatters: "Leaving extra money stranded inside multiple wallets exposes you to lost interest, transfer fees, and expiry hassles.",
    example: "Instead of keeping \u20B94,000 scattered across three food and ride wallets, Karthik links UPI directly to his savings account so his money keeps earning interest until the exact second he pays.",
    steps: [
      "Keep only small, immediate spend amounts in prepaid wallets or transit cards.",
      "Check if bank-to-wallet refunds get stuck unless full KYC is completed.",
      "Close unused wallets once balances are spent or withdrawn."
    ],
    mistakes: [
      "Loading large emergency savings into shopping wallets for small cashback coupons.",
      "Forgetting unused gift-card or wallet balances until they expire."
    ],
    safetyTip: "Prefer RBI-authorized wallets and bank-linked UPI rather than storing cards on unfamiliar checkout websites.",
    keyTakeaways: [
      "Wallet balances earn zero interest and are less flexible than bank accounts.",
      "Full KYC is required to transfer funds from most wallets back to your bank.",
      "Always compare real rupee value over shiny cashback stickers."
    ],
    references: [rbi, npci]
  },
  {
    id: "safe-online-shopping-cards",
    number: 19,
    moduleId: "digital-payments",
    title: "Card Tokenization & Safe Online Checkout",
    summary: "Verify HTTPS, avoid saving CVV, and spot fake discount stores online.",
    category: "Online Shopping",
    level: "Intermediate",
    readMinutes: 4,
    icon: "ShoppingBag",
    overview: "RBI\u2019s card tokenization replaces your real 16-digit card number on shopping sites with a unique encrypted token, drastically lowering the risk if a merchant database gets leaked.",
    whyItMatters: "Fake social-media ads advertising 90% off phones or branded shoes steal card details or deliver empty boxes.",
    example: "Before ordering a jacket from a new website, Pooja checks the exact domain spelling, reads independent reviews, uses tokenized checkout or COD, and avoids entering card info over public Wi-Fi.",
    steps: [
      "Check the URL spelling carefully and confirm it starts with https://.",
      "Consent to card tokenization only on reputable, high-trust platforms.",
      "Never use public cafe/station Wi-Fi for banking or card checkouts.",
      "Use separate virtual/lower-limit cards or UPI when testing a new merchant."
    ],
    mistakes: [
      "Trusting unbelievable Instagram ads offering flagship electronics for \u20B9999.",
      "Sending photos of the front and back of your card to customer support."
    ],
    safetyTip: "Your CVV (3 digits on the back) and OTP are strictly private\u2014never share them even after ordering.",
    keyTakeaways: [
      "Tokenization protects your real card number from merchant data breaches.",
      "Avoid public Wi-Fi for any financial transaction.",
      "If a deal looks unrealistically cheap, verify the merchant first."
    ],
    references: [rbi]
  },
  {
    id: "digital-payment-limits-controls",
    number: 20,
    moduleId: "digital-payments",
    title: "Setting Transaction Limits & Two-Factor Security",
    summary: "Daily UPI, net banking, and card caps that shrink your maximum fraud exposure.",
    category: "Safety",
    level: "Intermediate",
    readMinutes: 3,
    icon: "Sliders",
    overview: "Most modern banking apps let you customize daily spending limits separately for ATM cash, online shopping, domestic taps, and international use. Lower limits act as a built-in safety brake.",
    whyItMatters: "Even if a card number leaks, a sensible \u20B95,000 daily online cap prevents a catastrophic \u20B91,00,000 drain.",
    example: "After helping his father set up mobile banking, Arun locks international card usage off, sets daily debit limit to \u20B910,000, and enables biometric app lock on both phone and UPI app.",
    steps: [
      "Enable device lock + separate app lock on every banking and UPI app.",
      "Set daily card and net-banking limits to match your normal monthly spend.",
      "Turn off unused international or tap-and-pay channels by default.",
      "Keep SMS and email alerts enabled for every rupee (not just \u20B91,000+)."
    ],
    mistakes: [
      "Leaving maximum \u20B92 lakh/day default limits enabled when you rarely spend \u20B95,000.",
      'Turning off low-value transaction alerts to "reduce notifications".'
    ],
    safetyTip: "Scammers often test a stolen card with \u20B910\u2013\u20B950 debits first\u2014instant alerts let you freeze the card before big hits.",
    keyTakeaways: [
      "Custom limits cap potential loss even during a breach.",
      "Small test alerts are your earliest warning signal.",
      "Never share OTPs or approve unexpected 2FA prompts."
    ],
    references: [rbi, npci]
  },
  // MODULE 3: SAVING & SMART BUDGETING (21–30)
  {
    id: "needs-vs-wants",
    number: 21,
    moduleId: "saving-budgeting",
    title: "Needs vs Wants: Smart Spending Clarity",
    summary: "Separate essential living costs from lifestyle upgrades without feeling deprived.",
    category: "Mindset",
    level: "Beginner",
    readMinutes: 3,
    icon: "Scale",
    overview: 'A "Need" is required for health, shelter, work, or safety (rent, basic groceries, electricity, school fees). A "Want" improves comfort or fun (eating out, upgraded phones, weekend trips).',
    whyItMatters: "Budgeting isn\u2019t about banning fun\u2014it\u2019s about funding needs and savings first so wants never push you into debt.",
    example: "A simple commuter phone or modest pair of shoes is a need; upgrading to a \u20B970,000 flagship phone on EMI purely for status is a want.",
    steps: [
      "List last month\u2019s expenses and label every item N (Need) or W (Want).",
      'Spot "grey-zone" upgrades (e.g., cooking gas = Need; food delivery 5 times/week = Want).',
      "Use the 48-hour rule before buying any non-essential item above \u20B91,000."
    ],
    mistakes: [
      'Calling convenience upgrades or peer-pressure purchases "needs".',
      "Making a budget so strict that you abandon it after two weeks."
    ],
    safetyTip: 'Be wary of "Zero-Cost EMI" labels\u2014they make wants feel cheap even when they eat future savings.',
    keyTakeaways: [
      "Needs keep life running; wants make life enjoyable.",
      "Pausing 48 hours removes most impulse purchases.",
      "Planned guilt-free fun keeps a budget sustainable."
    ],
    references: [ncfe]
  },
  {
    id: "50-30-20-budget-rule",
    number: 22,
    moduleId: "saving-budgeting",
    title: "The 50 / 30 / 20 Budgeting Rule",
    summary: "Divide monthly take-home pay into Needs, Wants, and Savings effortlessly.",
    category: "Budgeting",
    level: "Beginner",
    readMinutes: 4,
    icon: "PieChart",
    overview: "The 50/30/20 rule is the simplest starting framework for monthly income: 50% for Needs (rent, groceries, bills, EMIs), 30% for Wants (dining, hobbies, travel), and 20% for Savings & Debt Repayment.",
    whyItMatters: "Gives instant clarity without tracking 50 micro-categories. If rent is high in a metro city, adjust to 60/20/20\u2014what matters is protecting your savings share first.",
    example: "On a \u20B940,000 take-home salary: \u20B920,000 goes to essentials, \u20B912,000 to lifestyle & family fun, and \u20B98,000 goes automatically to savings/SIP on payday.",
    steps: [
      "Calculate your true monthly take-home income after taxes and PF.",
      "Automate the 20% savings transfer on the 2nd of every month.",
      "Adjust ratios realistically for low-income or high-rent cities (e.g., 65/15/20).",
      "Review actual totals at month-end and tweak once."
    ],
    formula: "Savings = Take-Home Income \u2212 (Needs + Wants) \u2014 Best done FIRST!",
    mistakes: [
      'Saving only "whatever is left over" at the end of the month.',
      "Forgetting irregular annual bills (insurance, festivals, school fees)."
    ],
    safetyTip: "Never share your full monthly budget spreadsheet or bank balance publicly on social media.",
    keyTakeaways: [
      "Pay yourself first by automating savings right after payday.",
      "Ratios are starting guides, not rigid laws\u2014adjust to your life stage.",
      "Even 10% saved consistently builds powerful momentum."
    ],
    references: [ncfe],
    relatedCalculatorId: "budget"
  },
  {
    id: "zero-based-and-envelope",
    number: 23,
    moduleId: "saving-budgeting",
    title: "Zero-Based & Envelope Budgeting Methods",
    summary: "Give every single rupee a clear job before the month begins.",
    category: "Budgeting",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Layers",
    overview: "In zero-based budgeting, Income minus every planned category (including savings and fun money) equals zero\u2014every rupee has a purpose. The Envelope Method pairs this with separate digital buckets or cash envelopes for groceries, fuel, and outings.",
    whyItMatters: 'Especially powerful for households with variable incomes, freelance earnings, or small shopkeepers who otherwise wonder "Where did all the cash go?"',
    example: "A family earmarks separate envelopes: \u20B96,000 groceries, \u20B92,500 utilities, \u20B92,000 school supplies, \u20B93,000 emergencies, \u20B91,500 outings. When the outings envelope is empty, dining out pauses until next month.",
    steps: [
      "Start with your guaranteed base income (use your lowest recent month if variable).",
      "Assign fixed costs, savings goals, and variable envelopes until \u20B90 remains unassigned.",
      "Move surplus from extra good months into an Income Buffer envelope.",
      "Track envelope balances once a week\u2014takes under 5 minutes."
    ],
    mistakes: [
      'Thinking "zero-based" means spending your balance down to zero.',
      "Constantly borrowing from the Emergency envelope for weekend treats."
    ],
    safetyTip: "Prefer separate bank accounts or sweep buckets over keeping huge sums of physical cash envelopes at home.",
    keyTakeaways: [
      "Every rupee receives a job\u2014saving, spending, or investing.",
      "Works brilliantly for irregular/freelance cash flow.",
      "Weekly 5-minute check-ins beat stressful month-end regret."
    ],
    references: [ncfe],
    relatedCalculatorId: "budget"
  },
  {
    id: "building-emergency-fund",
    number: 24,
    moduleId: "saving-budgeting",
    title: "Building Your 3\u20136 Month Emergency Fund",
    summary: "Protect yourself against job loss, medical bills, or urgent repairs without debt.",
    category: "Safety Net",
    level: "Beginner",
    readMinutes: 5,
    icon: "Umbrella",
    overview: "An emergency fund is safe, quickly accessible money kept solely for real emergencies\u2014sudden illness, job loss, urgent home repair, or family travel. Aim for 3 months of essential expenses (6+ months if self-employed or sole earner).",
    whyItMatters: "Without an emergency cushion, one surprise \u20B930,000 hospital bill forces people onto 36% APR credit cards or predatory loan apps.",
    example: "If essential monthly expenses are \u20B920,000, a starter goal is \u20B920,000 (1 month), then \u20B960,000 (3 months), and finally \u20B91,20,000 (6 months) split between savings and sweep-in FD/liquid funds.",
    steps: [
      "Add up ONLY essential monthly survival costs (rent, food, bills, EMIs, school fees).",
      "Start with a realistic mini-goal of \u20B910,000\u2013\u20B925,000 first.",
      "Keep it separate from your daily UPI spending account so you aren\u2019t tempted.",
      "Refill the fund immediately after using it for a real emergency."
    ],
    formula: "Target Emergency Fund = Monthly Essential Expenses \xD7 3 to 6",
    mistakes: [
      "Investing your emergency fund in volatile stocks or crypto.",
      "Dipping into it for festival sales, vacations, or phone upgrades."
    ],
    safetyTip: "Liquidity and safety matter far more than chasing an extra 2% return on your emergency fund.",
    keyTakeaways: [
      "Emergency funds are insurance against high-interest debt.",
      "Build in layers: 1 month \u2192 3 months \u2192 6 months.",
      "Store in safe, instant-access places (savings account, FD, liquid fund)."
    ],
    references: [ncfe, rbi],
    relatedCalculatorId: "savings-goal"
  },
  {
    id: "pay-yourself-first",
    number: 25,
    moduleId: "saving-budgeting",
    title: 'Automating Savings ("Pay Yourself First")',
    summary: "Remove willpower from the equation with payday auto-transfers.",
    category: "Habits",
    level: "Beginner",
    readMinutes: 3,
    icon: "CalendarCheck",
    overview: 'Humans naturally spend whatever balance looks visible in their account. "Pay Yourself First" flips the habit: automate your savings transfer on the day income arrives, then live comfortably on the remaining amount.',
    whyItMatters: 'Consistency beats occasional big bursts. Automated \u20B92,000/month beats sporadic promises to save \u20B910,000 "next month."',
    example: "Rohan\u2019s salary lands on the 1st. On the 2nd, an automatic RD/SIP transfers \u20B95,000 to a second bank account\u2014so he effortlessly saves \u20B960,000 a year without feeling stressed.",
    steps: [
      "Set auto-debit date 2\u20133 days after your regular salary or income credit date.",
      "Start small (even 5%\u201310%) so auto-debits never bounce.",
      "Increase your auto-savings by 5%\u201310% every year when income rises."
    ],
    mistakes: [
      "Setting the auto-debit date on the 1st when salary sometimes arrives on the 3rd (causes bounce fees).",
      "Keeping daily spending and long-term savings in the exact same account."
    ],
    safetyTip: "Keep a small \u20B92,000\u2013\u20B95,000 cushion in the source account to prevent ECS/auto-debit return penalties.",
    keyTakeaways: [
      "Automation removes daily decision fatigue.",
      "Out of sight really helps savings stay untouched.",
      "Step up savings automatically after every raise."
    ],
    references: [ncfe],
    relatedCalculatorId: "savings-goal"
  },
  {
    id: "tracking-daily-expenses",
    number: 26,
    moduleId: "saving-budgeting",
    title: "Simple Ways to Track Daily Expenses",
    summary: "Pocket notebooks, weekly SMS reviews, and category buckets without burnout.",
    category: "Tracking",
    level: "Beginner",
    readMinutes: 3,
    icon: "ClipboardList",
    overview: "Most people underestimate small cash and UPI spends like tea, snacks, autos, and delivery fees by 30%\u201340%. Tracking doesn\u2019t require complicated spreadsheets\u2014just a quick daily or weekly log.",
    whyItMatters: "A \u20B9120/day unnoticed habit adds up to \u20B943,800 in a single year\u2014more than enough for a family holiday or emergency buffer.",
    example: "By logging only UPI transactions every Sunday evening into 4 categories (Food, Travel, Bills, Other), Sneha discovers she spent \u20B94,600 on food delivery alone last month.",
    steps: [
      "Choose one friction-free tool: small diary, phone notes, or bank statement export.",
      "Use just 4\u20136 broad categories so you don\u2019t quit.",
      'Set a 10-minute "Money Sunday" review every week.'
    ],
    mistakes: [
      "Creating 25 tiny categories and quitting by Day 4.",
      "Feeling guilty about past spending instead of adjusting next week."
    ],
    safetyTip: "Avoid third-party expense apps that demand your SMS inbox permission or bank login passwords.",
    keyTakeaways: [
      "Awareness naturally reduces wasteful spending by 10%\u201320%.",
      "Broad categories are easier to stick with long-term.",
      "Never hand bank passwords to expense-tracker apps."
    ],
    references: [ncfe]
  },
  {
    id: "sinking-funds-irregular-expenses",
    number: 27,
    moduleId: "saving-budgeting",
    title: "Sinking Funds for Planned Big Expenses",
    summary: "Save monthly for school fees, festivals, repairs, and insurance renewals.",
    category: "Planning",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Target",
    overview: "A sinking fund is money set aside gradually each month for a KNOWN upcoming expense\u2014not a surprise emergency. Think Diwali gifts, annual car insurance, laptop replacement, or college tuition.",
    whyItMatters: "Stops predictable annual bills from feeling like sudden crises or forcing you onto loans.",
    example: "Knowing her scooter insurance (\u20B92,400) and sister\u2019s wedding gift (\u20B99,600) total \u20B912,000 in 12 months, Maya sets aside \u20B91,000/month in an RD so the full cash is ready stress-free.",
    steps: [
      "List all non-monthly costs coming in the next 12 months.",
      "Divide each cost by the months remaining until it\u2019s due.",
      "Add that monthly figure into your budget as a regular line item."
    ],
    formula: "Monthly Sinking Fund = Expected Expense \xF7 Months Remaining",
    mistakes: [
      'Calling annual insurance renewals or festival shopping "emergencies".',
      "Forgetting annual maintenance, property tax, or school admission dates."
    ],
    safetyTip: "Short-term RDs or bank sub-accounts keep sinking funds separate from impulse spending.",
    keyTakeaways: [
      "Expected \u2260 Emergency. Plan for predictable irregular bills.",
      "Small monthly contributions feel far lighter than one huge bill.",
      "Protects your real emergency fund from getting drained."
    ],
    references: [ncfe],
    relatedCalculatorId: "savings-goal"
  },
  {
    id: "cutting-silent-money-leaks",
    number: 28,
    moduleId: "saving-budgeting",
    title: "Spotting Silent Money Leaks & Impulse Traps",
    summary: "Beat flash sales, unused subscriptions, late fees, and delivery markups.",
    category: "Smart Spending",
    level: "Beginner",
    readMinutes: 3,
    icon: "Scissors",
    overview: 'Silent leaks are tiny, repeated charges that don\u2019t feel painful individually\u2014convenience fees, overlapping OTT apps, ATM non-network charges, late bill penalties, and "free delivery" top-up items.',
    whyItMatters: "Plugging \u20B92,500/month in silent leaks frees up \u20B930,000/year without reducing your actual happiness or standard of living.",
    example: "Unsubscribing from 3 unused apps, paying bills 3 days early, and checking grocery prices saves the Verma household \u20B92,850 every month.",
    steps: [
      "Cancel any recurring subscription you haven\u2019t used in the past 30 days.",
      "Remove saved cards from shopping apps to add healthy buying friction.",
      "Unsubscribe from promotional sale emails and disable flash-sale notifications.",
      "Compare total cart cost (including platform and delivery fees) before ordering."
    ],
    mistakes: [
      'Spending \u20B9400 extra just to unlock a "free delivery" coupon.',
      'Ignoring \u20B920\u2013\u20B950 recurring charges as "too small to bother".'
    ],
    safetyTip: 'Never click urgency timers ("Only 2 left! 90% off!") from unknown stores.',
    keyTakeaways: [
      "Small recurring leaks compound into huge annual losses.",
      "Adding 10 seconds of friction stops impulse taps.",
      "Audit subscriptions every 90 days."
    ],
    references: [ncfe]
  },
  {
    id: "setting-smart-financial-goals",
    number: 29,
    moduleId: "saving-budgeting",
    title: "Setting SMART Financial Goals (Short, Mid, Long)",
    summary: "Turn vague wishes into dated rupee targets matched with the right product.",
    category: "Goals",
    level: "Beginner",
    readMinutes: 4,
    icon: "Flag",
    overview: '"I want to save more" rarely works. A SMART goal is Specific, Measurable, Achievable, Relevant, and Time-bound\u2014and splits cleanly into Short-term (<3 yrs), Medium-term (3\u20137 yrs), and Long-term (7+ yrs).',
    whyItMatters: "Your time horizon tells you WHERE to put the money: safe FDs/RDs for short goals, balanced options for mid-term, and growth investments like equity index funds for long-term.",
    example: 'Instead of "buy a bike someday," Kiran writes: "Save \u20B990,000 for a commuter bike down payment in 18 months by putting \u20B94,800/month in an RD."',
    steps: [
      "Write down 1 short-term, 1 medium-term, and 1 long-term goal.",
      "Attach a realistic rupee amount and target month/year.",
      "Adjust the target amount for inflation if the goal is 5+ years away.",
      "Use a Savings Goal or SIP calculator to find the exact monthly contribution."
    ],
    mistakes: [
      "Putting money for next year\u2019s wedding into volatile stocks.",
      "Leaving a 15-year retirement goal solely in a 3% savings account."
    ],
    safetyTip: "Review goals once a year\u2014life changes, and your plan should bend rather than break.",
    keyTakeaways: [
      "Short-term goals need safety; long-term goals need inflation-beating growth.",
      "Clear deadlines turn saving into a motivating game.",
      "Adjust goals 5+ years out for inflation."
    ],
    references: [ncfe, sebi],
    relatedCalculatorId: "savings-goal"
  },
  {
    id: "family-money-conversations",
    number: 30,
    moduleId: "saving-budgeting",
    title: "Monthly Family Money Check-In Routine",
    summary: "Align partners, parents, and teens openly around shared goals and emergency info.",
    category: "Family",
    level: "Intermediate",
    readMinutes: 3,
    icon: "Home",
    overview: "Money stress drops sharply when everyone in the household understands the monthly priorities, upcoming bills, and location of essential records. A calm 20-minute monthly chat prevents last-minute surprises.",
    whyItMatters: "Many families keep finances secret until an emergency strikes, leaving loved ones scrambling for account details, insurance papers, or passwords.",
    example: "On the 1st Sunday evening each month, Anita and her husband review savings progress, upcoming school fees, and festival plans\u2014keeping everyone calm and aligned.",
    steps: [
      "Pick a calm time each month (never discuss money during an argument).",
      "Celebrate one small win (e.g., paid off a card, crossed \u20B925k emergency reserve).",
      "Maintain a single offline emergency binder listing bank names, policies, and nominees.",
      "Involve teenagers with a small monthly pocket-money budget to teach early habits."
    ],
    mistakes: [
      "Hiding loans or credit-card balances from a spouse until collection calls begin.",
      "Keeping zero written record of insurance policies or bank accounts."
    ],
    safetyTip: "Write policy numbers and bank names in your family binder\u2014NEVER write ATM PINs, UPI PINs, or net-banking passwords on open paper.",
    keyTakeaways: [
      "Shared visibility lowers family money arguments.",
      "An offline emergency folder protects loved ones during crises.",
      "Teaching kids small budgets builds lifelong confidence."
    ],
    references: [ncfe]
  },
  // MODULE 4: LOANS, CREDIT & DEBT (31–40)
  {
    id: "how-loans-and-interest-work",
    number: 31,
    moduleId: "loans-credit",
    title: "How Loans, Principal, Tenure & Interest Work",
    summary: "Understand total repayment cost, flat vs reducing-balance rates, and hidden fees.",
    category: "Fundamentals",
    level: "Beginner",
    readMinutes: 4,
    icon: "Percent",
    overview: 'When you borrow money, you repay both the Principal (amount borrowed) and Interest (the cost of borrowing). Always check whether a lender quotes a "reducing balance" rate or a misleading "flat" rate.',
    whyItMatters: "A 10% flat rate actually costs roughly 18%\u201319% on a reducing-balance basis\u2014nearly double what it sounds like!",
    example: 'Borrowing \u20B91,00,000 for 2 years at 12% reducing balance costs ~\u20B912,976 in interest. The same \u20B91,00,000 at 12% "flat rate" costs \u20B924,000 in interest.',
    steps: [
      "Always ask the lender for the Annual Percentage Rate (APR) and Key Fact Statement (KFS).",
      "Check processing fees, GST on fees, stamp duty, and prepayment penalties.",
      "Compare total rupee payout (EMI \xD7 number of months + fees), not just the monthly EMI."
    ],
    formula: "Total Cost = (EMI \xD7 Total Months) + Processing & Other Fees",
    mistakes: [
      'Focusing only on "low monthly EMI" while stretching tenure and doubling total interest.',
      "Comparing a flat interest quote directly against a bank\u2019s reducing-balance quote."
    ],
    safetyTip: "RBI mandates banks and NBFCs to provide a clear Key Fact Statement (KFS) showing all-in cost before you sign.",
    keyTakeaways: [
      "Longer tenure lowers EMI but raises total interest dramatically.",
      "A flat rate is far costlier than the same reducing-balance rate.",
      "Read the Key Fact Statement (KFS) before accepting any loan."
    ],
    references: [rbi],
    relatedCalculatorId: "emi"
  },
  {
    id: "understanding-emi",
    number: 32,
    moduleId: "loans-credit",
    title: "Understanding EMI & Safe Debt-to-Income Ratio",
    summary: "How each EMI splits into interest and principal, and the 35% safety ceiling.",
    category: "EMIs",
    level: "Beginner",
    readMinutes: 4,
    icon: "Calculator",
    overview: "EMI (Equated Monthly Installment) keeps your monthly payment constant throughout a loan. Early EMIs pay mostly interest; later EMIs pay mostly principal.",
    whyItMatters: "Keeping total EMIs below 30%\u201335% of take-home income protects your savings and prevents monthly stress if an unexpected expense arises.",
    example: "On a \u20B950,000 monthly take-home pay, safe total EMIs should stay below \u20B915,000\u2013\u20B917,500 combined (home, bike, education, consumer EMIs).",
    steps: [
      "Add up all existing EMIs before taking a new loan or phone installment.",
      "Use an EMI calculator to see how much total interest goes out over the full tenure.",
      "Whenever you get a bonus, check if a small partial prepayment cuts years off your loan."
    ],
    formula: "EMI = [P \xD7 r \xD7 (1+r)^n] \xF7 [(1+r)^n \u2212 1]",
    mistakes: [
      'Stacking multiple "small" \u20B92,000\u2013\u20B93,000 EMIs until half your salary disappears.',
      "Assuming prepayment penalties apply on floating-rate individual home loans (RBI bans them)."
    ],
    safetyTip: "Keep every EMI auto-debit account funded 2 days early to avoid bounce charges and credit score hits.",
    keyTakeaways: [
      "Early loan years are interest-heavy; prepaying early saves the most.",
      "Aim for total EMIs under 30%\u201335% of monthly take-home pay.",
      "Floating-rate individual loans carry zero foreclosure fee under RBI rules."
    ],
    references: [rbi],
    relatedCalculatorId: "emi"
  },
  {
    id: "credit-score-explained",
    number: 33,
    moduleId: "loans-credit",
    title: "Credit Scores (CIBIL, Experian, CRIF, Equifax)",
    summary: "What builds a 750+ score, what hurts it, and how to check reports free.",
    category: "Credit Score",
    level: "Beginner",
    readMinutes: 4,
    icon: "Gauge",
    overview: "A credit score is a 3-digit number (300 to 900) summarizing how reliably you repay loans and credit cards. Lenders look at scores from RBI-licensed bureaus (CIBIL, Experian, Equifax, CRIF High Mark).",
    whyItMatters: "A score of 750+ helps you qualify for faster approvals and lower home/car loan interest rates\u2014saving lakhs of rupees over long tenures.",
    example: "Two borrowers taking a \u20B930 lakh home loan for 20 years: a 0.5% lower rate earned by a strong score saves over \u20B92 lakh in total interest.",
    steps: [
      "Pay EVERY EMI and credit-card bill in full before the due date (35% weight).",
      "Keep credit-card utilization below 30% of your total credit limit.",
      "Avoid applying for 4\u20135 loans or cards at once (each triggers a hard inquiry).",
      "Download your free annual credit report from each bureau to check for errors."
    ],
    mistakes: [
      'Paying only the "Minimum Amount Due" on credit cards.',
      "Checking your score once and never spotting an identity-theft loan opened in your name."
    ],
    safetyTip: 'Checking your OWN score (soft inquiry) NEVER reduces it\u2014don\u2019t pay shady "score-fix" agents.',
    keyTakeaways: [
      "750+ is generally treated as a strong score by Indian banks.",
      "Timely repayment and low utilization matter most.",
      "You are entitled to one free credit report every year from each bureau."
    ],
    references: [rbi, cms]
  },
  {
    id: "good-debt-vs-bad-debt",
    number: 34,
    moduleId: "loans-credit",
    title: "Good Debt vs Bad Debt",
    summary: "Distinguish asset-building, income-boosting loans from high-interest traps.",
    category: "Debt Strategy",
    level: "Beginner",
    readMinutes: 3,
    icon: "Scale",
    overview: 'Not all loans are equal. "Good debt" funds something that grows your future earning power or builds a durable asset at reasonable interest (e.g., education, modest home, business tool). "Bad debt" funds depreciating lifestyle items at 18%\u201342% interest.',
    whyItMatters: "Borrowing \u20B91 lakh to buy a sewing machine for tailoring income differs completely from borrowing \u20B91 lakh on a credit card for a holiday.",
    example: "An education loan at 9% that boosts annual salary by \u20B92 lakh pays for itself; a 36% APR personal loan for a wedding party burdens you for years.",
    steps: [
      'Ask: "Will this loan earn income, save rent, or raise skills\u2014or just depreciate?"',
      "Compare the loan interest rate against your expected benefit or savings return.",
      "Always save up in advance for vacations, gadgets, and weddings when possible."
    ],
    mistakes: [
      'Over-borrowing even on "good debt" (a house EMI that leaves zero room to breathe).',
      "Using personal loans to speculate in the stock market or crypto."
    ],
    safetyTip: 'Even "good debt" becomes harmful if the EMI exceeds what your income can comfortably carry.',
    keyTakeaways: [
      "Good debt builds income or durable assets at sensible rates.",
      "Bad debt funds short-lived wants at high interest.",
      "Never borrow money to chase risky market tips."
    ],
    references: [ncfe, rbi]
  },
  {
    id: "credit-cards-smart-use",
    number: 35,
    moduleId: "loans-credit",
    title: "Using Credit Cards Without Falling Into Debt",
    summary: "Interest-free grace period, statement vs due date, and minimum-due danger.",
    category: "Credit Cards",
    level: "Intermediate",
    readMinutes: 5,
    icon: "CreditCard",
    overview: "A credit card is a short-term loan\u2014NOT free extra income. If you pay the Total Amount Due before the due date every month, you get up to 45\u201350 days interest-free. If you leave even \u20B9100 unpaid, interest jumps to 30%\u201342% per year.",
    whyItMatters: 'Paying only the "Minimum Amount Due" keeps your account from defaulting but triggers massive compounding finance charges plus 18% GST on interest.',
    example: "Spend \u20B920,000 on a card with 3.5%/month interest (~42%/year). Paying only the 5% minimum due each month can take years and cost more than the original purchase in interest.",
    steps: [
      "Treat a credit card like a debit card: spend only what is already in your bank.",
      'Turn on Auto-Pay for "Total Amount Due" (never Minimum Due).',
      "Keep monthly usage under 30% of your credit limit.",
      "Never withdraw ATM cash using a credit card (interest starts from day 1!)."
    ],
    mistakes: [
      'Mistaking the "Minimum Amount Due" for an interest-free option.',
      "Chasing reward points by spending extra money you didn\u2019t plan to spend."
    ],
    safetyTip: "Disable international usage and set a sensible per-transaction cap inside your card app.",
    keyTakeaways: [
      "Pay Total Amount Due in full every month\u2014always.",
      "ATM cash withdrawals on credit cards trigger instant high interest + fees.",
      "Rewards only win if you pay zero interest and zero late fees."
    ],
    references: [rbi, ncfe]
  },
  {
    id: "education-loans-guide",
    number: 36,
    moduleId: "loans-credit",
    title: "Education Loans & Moratorium Rules",
    summary: "Co-applicants, collateral rules, interest during study, and Section 80E.",
    category: "Loans",
    level: "Intermediate",
    readMinutes: 4,
    icon: "GraduationCap",
    overview: "Education loans fund higher studies in India or abroad. Most include a moratorium period (course duration + 6\u201312 months) before EMIs start\u2014though simple interest typically keeps accruing during the study years.",
    whyItMatters: "Paying even just the interest during college (if affordable) prevents compounding jump when you graduate.",
    example: "Check if your family qualifies for central government interest-subsidy schemes (like CSIS for eligible EWS students) on the official Vidya Lakshmi portal.",
    steps: [
      "Compare banks through official portals like Vidya Lakshmi before choosing a lender.",
      "Check collateral thresholds and whether a parent co-applicant is required.",
      "Remember Section 80E allows deduction on education-loan interest for up to 8 years (Old Regime)."
    ],
    mistakes: [
      "Assuming moratorium means interest stops adding up.",
      "Ignoring total repayment size compared to realistic starting salary in your field."
    ],
    safetyTip: "Borrow strictly for tuition and essential study expenses\u2014not lifestyle upgrades during college.",
    keyTakeaways: [
      "Interest continues accruing during the study moratorium.",
      "Simple rule: aim for total loan \u2264 your expected first-year gross salary.",
      "Keep sanction letters and interest certificates safe for tax deductions."
    ],
    references: [rbi, ncfe],
    relatedCalculatorId: "emi"
  },
  {
    id: "home-loan-basics",
    number: 37,
    moduleId: "loans-credit",
    title: "Home Loan Basics: Fixed vs Floating & Prepayment",
    summary: "Down payments, repo-linked rates, stamp duty, and saving lakhs via extra EMIs.",
    category: "Loans",
    level: "Intermediate",
    readMinutes: 5,
    icon: "Home",
    overview: "A home loan is usually a family\u2019s largest financial commitment (15\u201325 years). Banks generally lend 75%\u201390% of property value, meaning you need a down payment plus registration/stamp duty saved upfront.",
    whyItMatters: "Paying just 1 extra EMI per year on a 20-year floating home loan often cuts 3\u20134 years off the loan and saves lakhs in interest.",
    example: "On a \u20B940 lakh loan at 8.75% for 20 years, total interest paid is ~\u20B944.9 lakh\u2014more than the loan itself! Regular small prepayments shrink that steeply.",
    steps: [
      "Save 20% down payment + 7%\u201310% extra for registration, interiors, and moving.",
      "Prefer Repo-Linked (EBLR) floating rates for transparent rate resets.",
      'Choose "Reduce Tenure" rather than "Reduce EMI" when prepaying to save maximum interest.',
      "Check legal title clearance independently before paying booking advances."
    ],
    mistakes: [
      "Draining your entire emergency fund for the down payment.",
      "Buying optional overpriced loan-protection insurance blindly bundled by agents."
    ],
    safetyTip: "You are never forced to buy insurance from the same bank issuing your home loan.",
    keyTakeaways: [
      "Always compare EBLR floating rates and total interest payable.",
      "1 extra EMI a year dramatically slashes total tenure.",
      "Protect your emergency fund even after buying a home."
    ],
    references: [rbi],
    relatedCalculatorId: "emi"
  },
  {
    id: "debt-repayment-methods",
    number: 38,
    moduleId: "loans-credit",
    title: "Snowball vs Avalanche Debt Repayment",
    summary: "Two proven step-by-step frameworks to clear multiple loans systematically.",
    category: "Debt Strategy",
    level: "Intermediate",
    readMinutes: 4,
    icon: "TrendingDown",
    overview: "When juggling multiple debts, pay minimums on all of them first, then throw every extra rupee at ONE target loan. Avalanche targets the highest interest rate (saves most money); Snowball targets the smallest balance (builds fastest motivation).",
    whyItMatters: "Having one clear target stops scattered partial payments and gets you debt-free faster.",
    example: "With a 38% credit card (\u20B915k), 18% personal loan (\u20B940k), and 10% bike loan (\u20B930k), Avalanche attacks the 38% card first\u2014stopping the heaviest interest bleed.",
    steps: [
      "Write down every debt: lender, remaining balance, interest rate, and minimum EMI.",
      "Commit to zero new borrowing while clearing existing high-interest debt.",
      "Pick Avalanche for maximum rupee savings or Snowball if you need a quick psychological win.",
      "Once Loan #1 ends, roll its entire EMI amount into Loan #2."
    ],
    mistakes: [
      "Paying extra on a low-interest home loan while carrying 36% credit-card debt.",
      "Closing a paid loan without collecting the official No Objection Certificate (NOC)."
    ],
    safetyTip: "Always download and archive the official Loan Closure Letter / NOC after final payment.",
    keyTakeaways: [
      "Avalanche = mathematically cheapest (highest interest rate first).",
      "Snowball = emotionally motivating (smallest balance first).",
      "Roll each finished EMI into the next loan for unstoppable speed."
    ],
    references: [ncfe]
  },
  {
    id: "personal-loans-bnpl-risks",
    number: 39,
    moduleId: "loans-credit",
    title: "Personal Loans & Buy-Now-Pay-Later (BNPL) Risks",
    summary: "Why instant credit apps and split-payment buttons quietly overload budgets.",
    category: "Caution",
    level: "Intermediate",
    readMinutes: 4,
    icon: "AlertTriangle",
    overview: 'BNPL ("Pay in 3 parts" or "Pay next month") and instant personal loans feel frictionless, encouraging overspending. Late fees are steep, and missed BNPL dues appear on your credit report just like loans.',
    whyItMatters: "Using multiple BNPL services across food, clothes, and gadgets creates stacked repayment dates and accidental defaults.",
    example: 'Four "tiny" \u20B91,500 BNPL orders across different apps turn into a sudden \u20B96,000 shortfall next month plus late penalties and a dropped credit score.',
    steps: [
      "Check if an instant credit app is partnered with an RBI-registered bank/NBFC.",
      "Count BNPL repayments inside your monthly budget immediately upon ordering.",
      'Avoid "Zero-Cost EMI" if the lender secretly embeds a processing fee + GST.'
    ],
    mistakes: [
      "Thinking BNPL accounts don\u2019t count toward your CIBIL credit report.",
      "Taking a second instant loan to pay off the first instant loan."
    ],
    safetyTip: "Never grant camera, contacts, or photo-gallery permissions to any loan app\u2014legitimate lenders don\u2019t need your contacts.",
    keyTakeaways: [
      "BNPL is real debt that affects your credit score.",
      'Watch hidden processing fees even inside "zero-cost" offers.',
      "Never borrow from one app to repay another."
    ],
    references: [rbi, sachet]
  },
  {
    id: "avoiding-illegal-loan-apps",
    number: 40,
    moduleId: "loans-credit",
    title: "Spotting Illegal Loan Apps & Harassment Rules",
    summary: "Verify RBI-regulated lenders, understand recovery limits, and report abuse.",
    category: "Safety",
    level: "Beginner",
    readMinutes: 4,
    icon: "ShieldAlert",
    overview: 'Illegal loan apps trap urgent borrowers with 7-day repayment demands, deducted upfront "fees", and blackmail threats using stolen phone contacts. Only RBI-regulated banks and registered NBFCs are legally allowed to lend digitally.',
    whyItMatters: "Knowing RBI\u2019s Fair Practices Code protects your dignity, privacy, and family from abusive recovery agents.",
    example: 'A borrower clicks an SMS loan link and receives only \u20B93,200 after \u20B91,800 is cut as "service fees" on a \u20B95,000 loan\u2014classic red flag of an illegal loan shark app.',
    steps: [
      "Verify every digital lender\u2019s registered NBFC name on RBI\u2019s official website.",
      "Download apps only from official app stores, never APK files shared on WhatsApp.",
      "Know RBI rules: recovery agents cannot call before 8 AM or after 7 PM, threaten you, or message your contacts.",
      "Report illegal apps and harassment immediately on cybercrime.gov.in (1930) and RBI Sachet."
    ],
    mistakes: [
      "Paying extra blackmail demands out of fear\u2014scammers usually keep asking for more.",
      "Allowing unknown loan apps access to contacts, gallery, or SMS."
    ],
    safetyTip: "Keep screenshots of threats and transaction receipts, notify your bank, and file a report at 1930 or sachet.rbi.org.in.",
    keyTakeaways: [
      "Genuine lenders disclose full interest, tenure, and NBFC partner name upfront.",
      "Harassment and contact-list shaming are illegal.",
      "Report immediately to 1930 and RBI Sachet."
    ],
    references: [rbi, OFFICIAL_REFS.cybercrime, OFFICIAL_REFS.sachet]
  },
  // MODULE 5: INVESTING FOUNDATIONS (41–50)
  {
    id: "saving-vs-investing",
    number: 41,
    moduleId: "investing-foundations",
    title: "Saving vs Investing: When to Use Each",
    summary: "Know why savings protect today while investments grow tomorrow.",
    category: "Foundations",
    level: "Beginner",
    readMinutes: 3,
    icon: "Sprout",
    overview: "Saving sets aside money safely for near-term needs and emergencies (low risk, lower return). Investing puts money to work in productive assets\u2014like equity funds, bonds, or gold\u2014to outpace inflation over longer timelines.",
    whyItMatters: "Saving alone leaves you vulnerable to rising prices over 10\u201320 years; investing money you need in 6 months exposes you to sudden market dips.",
    example: "A \u20B960,000 emergency reserve stays in a safe bank savings/FD (saving). \u20B95,000/month for a child\u2019s college 12 years away grows in diversified funds (investing).",
    steps: [
      "Build your emergency fund and essential insurance FIRST.",
      "Keep money needed within 0\u20133 years in safe savings, FDs, or liquid debt options.",
      "Invest money needed in 5+ years in inflation-beating assets."
    ],
    mistakes: [
      "Starting high-risk stock trading before having even 1 month of emergency savings.",
      "Keeping retirement money in a 3% savings account for 25 years."
    ],
    safetyTip: "Always verify any investment platform is registered with SEBI, RBI, or PFRDA.",
    keyTakeaways: [
      "Saving = safety & liquidity for short horizons.",
      "Investing = long-term growth to beat inflation.",
      "You need both working together."
    ],
    references: [sebi, ncfe]
  },
  {
    id: "power-of-compounding",
    number: 42,
    moduleId: "investing-foundations",
    title: "Power of Compounding & Time in the Market",
    summary: "How earning returns on past returns turns small habits into large wealth.",
    category: "Growth",
    level: "Beginner",
    readMinutes: 4,
    icon: "TrendingUp",
    overview: "Compounding means your returns begin generating their own returns. Early on it feels slow\u2014but after 10\u201315 years, growth accelerates sharply like a rolling snowball.",
    whyItMatters: "Starting 5\u201310 years earlier with a small amount often beats starting late with double the monthly deposit.",
    example: "Investing \u20B93,000/month at an illustrative 12% annual return: after 10 years you have ~\u20B96.97 lakh (invested \u20B93.6L); after 20 years you have ~\u20B929.97 lakh (invested \u20B97.2L); after 30 years you have ~\u20B91.05 crore (invested \u20B910.8L)!",
    steps: [
      "Start with whatever small amount fits today\u2014even \u20B9500\u2013\u20B91,000/month.",
      "Avoid breaking long-term compounding early unless there is a true crisis.",
      "Test different tenures inside our Compound Interest & SIP calculators."
    ],
    formula: "A = P \xD7 (1 + r/n)^(n \xD7 t)",
    mistakes: [
      'Waiting until your salary is "big enough" to begin investing.',
      "Withdrawing profits every 2 years and resetting the snowball."
    ],
    safetyTip: "Note: Illustrative 12% examples show mathematical compounding\u2014market returns vary and are not guaranteed.",
    keyTakeaways: [
      "Time matters even more than big starting capital.",
      "Use the Rule of 72: 72 \xF7 annual return \u2248 years to double money.",
      "Stay patient through normal ups and downs."
    ],
    references: [ncfe, sebi],
    relatedCalculatorId: "compound-interest"
  },
  {
    id: "inflation-purchasing-power",
    number: 43,
    moduleId: "investing-foundations",
    title: "Inflation & Real Rate of Return",
    summary: "Why \u20B91,00,000 today buys much less in 10 years and how to calculate real growth.",
    category: "Economics",
    level: "Beginner",
    readMinutes: 4,
    icon: "Flame",
    overview: "Inflation is the gradual rise in prices over time. If your investment earns 6% while prices rise 6%, your real return is 0%\u2014your money didn\u2019t grow in buying power.",
    whyItMatters: 'Healthcare and college education often inflate faster than general groceries (8%\u201310%/year). Planning in "today\u2019s prices" underfunds future goals.',
    example: "A family monthly budget of \u20B930,000 today costs roughly \u20B953,700 in 10 years at 6% annual inflation, and ~\u20B996,200 in 20 years.",
    steps: [
      "Estimate future goals with 6%\u20137% inflation (8%+ for higher education/health).",
      "Compare after-tax investment returns against inflation to see your real return.",
      "Include long-term growth assets alongside FDs to stay ahead of rising prices."
    ],
    formula: "Future Cost = Present Cost \xD7 (1 + Inflation Rate)^Years",
    mistakes: [
      "Targeting \u20B950 lakh for retirement in 25 years forgetting what \u20B950 lakh will actually buy then.",
      "Judging returns only before tax and inflation."
    ],
    safetyTip: 'Be skeptical of "guaranteed 100% safe" products claiming double inflation returns with zero risk.',
    keyTakeaways: [
      "Inflation silently shrinks idle cash every single year.",
      "Real Return \u2248 Investment Return \u2212 Tax \u2212 Inflation.",
      "Use the Inflation Calculator before locking long-term targets."
    ],
    references: [rbi, ncfe],
    relatedCalculatorId: "inflation"
  },
  {
    id: "risk-and-return-relationship",
    number: 44,
    moduleId: "investing-foundations",
    title: "Risk vs Return & Your Risk Profile",
    summary: "Match investment volatility to your age, income stability, and sleep quality.",
    category: "Risk",
    level: "Beginner",
    readMinutes: 4,
    icon: "Activity",
    overview: "Higher potential returns come with higher short-term uncertainty (risk). Safe options like FDs or PPF move smoothly; equities move up and down in the short run while rewarding patience over long horizons.",
    whyItMatters: "Taking too much risk causes panic-selling at a loss; taking too little risk causes inflation to eat away long-term goals.",
    example: "If a temporary 15% drop in portfolio value makes you lose sleep and sell everything immediately, a heavy 100% equity allocation does not match your true risk tolerance.",
    steps: [
      "Measure BOTH your ability to take risk (time horizon, stable income) and willingness (comfort with dips).",
      "Never invest money required in the next 3 years into high-volatility assets.",
      "Keep your asset mix calm enough to hold through a market downturn."
    ],
    mistakes: [
      "Copying a friend\u2019s aggressive portfolio without sharing their income or timeline.",
      'Believing anyone who promises "high returns with zero risk".'
    ],
    safetyTip: 'No risk = lower return. High promised return + "zero risk" is the classic hallmark of a scam.',
    keyTakeaways: [
      "Risk and potential return always move together.",
      "Time horizon reduces equity volatility risk significantly.",
      "Choose a mix that lets you sleep peacefully."
    ],
    references: [sebi, ncfe]
  },
  {
    id: "diversification-asset-allocation",
    number: 45,
    moduleId: "investing-foundations",
    title: "Diversification & Asset Allocation",
    summary: "Don\u2019t put all eggs in one basket\u2014balance equity, debt, gold, and cash.",
    category: "Strategy",
    level: "Intermediate",
    readMinutes: 4,
    icon: "PieChart",
    overview: "Asset allocation decides how you split wealth across major buckets: Equity (growth), Debt/FDs/PPF (stability), Gold (crisis hedge), and Cash (liquidity). Diversification spreads risk inside each bucket.",
    whyItMatters: "Research consistently shows asset allocation drives most of your portfolio\u2019s stability and smoothness\u2014far more than picking one lucky stock.",
    example: "A moderate 30-year-old earning steadily might hold 60% diversified equity funds, 30% EPF/PPF/debt, and 10% gold\u2014rebalancing once a year.",
    steps: [
      "Pick a simple target mix matching your horizon (e.g., 60/30/10).",
      "Spread equity across broad index/diversified funds rather than 1\u20132 company tips.",
      "Rebalance once a year if one asset grows far above its target share."
    ],
    mistakes: [
      "Putting 100% of family savings into land/real estate or one company\u2019s shares.",
      'Buying 15 overlapping funds thinking "more funds = more diversification".'
    ],
    safetyTip: "Avoid keeping more than 10%\u201315% of net worth in any single speculative theme or single company stock.",
    keyTakeaways: [
      "Different assets shine in different economic seasons.",
      "Simple 3\u20134 bucket portfolios outperform messy overlapping lists.",
      "Rebalance calmly once a year."
    ],
    references: [sebi, ncfe]
  },
  {
    id: "ppf-and-small-savings",
    number: 46,
    moduleId: "investing-foundations",
    title: "PPF, NSC & Post Office Small Savings Schemes",
    summary: "Government-backed safe options with EEE tax benefits and steady compounding.",
    category: "Govt Schemes",
    level: "Beginner",
    readMinutes: 4,
    icon: "Landmark",
    overview: "Public Provident Fund (PPF), National Savings Certificate (NSC), Senior Citizen Savings Scheme (SCSS), and Post Office MIS are sovereign-backed schemes managed by the Government of India with rates reviewed quarterly.",
    whyItMatters: "PPF offers EEE (Exempt-Exempt-Exempt) status\u2014contributions qualify under 80C (Old Regime), interest is tax-free, and maturity payout is tax-free.",
    example: "Putting \u20B92,500/month (\u20B930,000/yr) into PPF for 15 years at an illustrative 7.1% builds roughly \u20B98.14 lakh\u2014completely tax-free on maturity.",
    steps: [
      "Open PPF at a post office or authorized bank; minimum \u20B9500/year, maximum \u20B91.5 lakh/year.",
      "Deposit before the 5th of each month to earn interest for that full month.",
      "Remember PPF has a 15-year tenure (extendable in 5-year blocks)."
    ],
    mistakes: [
      "Depositing after the 5th and losing an entire month of PPF interest.",
      "Forgetting the \u20B9500 minimum yearly deposit (causes account deactivation)."
    ],
    safetyTip: "Verify current quarterly interest rates on the official India Post / Ministry of Finance notifications.",
    keyTakeaways: [
      "Backed directly by the Government of India.",
      "PPF combines long-term safety with tax-free compounding.",
      "Deposit between the 1st and 5th of the month for best interest."
    ],
    references: [ncfe, rbi],
    relatedCalculatorId: "compound-interest"
  },
  {
    id: "sukanya-samriddhi-yojana",
    number: 47,
    moduleId: "investing-foundations",
    title: "Sukanya Samriddhi Yojana (SSY)",
    summary: "Dedicated sovereign-backed savings scheme for a girl child\u2019s education & future.",
    category: "Govt Schemes",
    level: "Beginner",
    readMinutes: 3,
    icon: "Heart",
    overview: "SSY is a government-backed account parents/guardians can open for a girl child aged below 10 years. It generally offers one of the highest interest rates among small savings schemes with full EEE tax-free growth.",
    whyItMatters: "Creates a disciplined, dedicated education reserve insulated from household spending temptations.",
    example: "Deposits can run for 15 years (min \u20B9250, max \u20B91.5 lakh/year) and the account matures 21 years from opening, with partial withdrawal (up to 50%) allowed after age 18 for higher education.",
    steps: [
      "Open at a post office or participating bank with the girl child\u2019s birth certificate and parent KYC.",
      "Limit: maximum 2 accounts per family (exceptions for twins/triplets).",
      "Deposit before the 5th of the month for full-month interest."
    ],
    mistakes: [
      "Putting 100% of a child\u2019s 15-year education fund only in SSY when inflation-beating equity funds may also help.",
      "Waiting past age 10 to open the account."
    ],
    safetyTip: "Always open SSY directly at authorized banks/post offices\u2014never via commission agents.",
    keyTakeaways: [
      "Must be opened before the girl child turns 10.",
      "Tax-free interest and maturity with sovereign safety.",
      "Pair with a diversified fund for long horizons if comfortable with moderate risk."
    ],
    references: [ncfe, rbi]
  },
  {
    id: "gold-investment-options",
    number: 48,
    moduleId: "investing-foundations",
    title: "Ways to Hold Gold: Jewellery, ETFs & Digital",
    summary: "Compare making charges, purity, liquidity, storage risks, and portfolio role.",
    category: "Commodities",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Coins",
    overview: "Gold acts as a traditional hedge against currency weakness and crises\u2014not a high-growth engine. You can hold it as physical jewellery/coins, Gold ETFs/Mutual Funds, or legacy Sovereign Gold Bonds (traded secondary).",
    whyItMatters: "Jewellery carries 10%\u201325% making charges plus 3% GST and storage risk, meaning gold prices must rise sharply just to break even.",
    example: "On \u20B91,00,000 of gold jewellery with 15% making charges + GST, you hold roughly \u20B984,000 worth of actual gold value. Gold ETFs hold 99.5%+ pure gold with zero making charges.",
    steps: [
      "Limit total gold to ~5%\u201310% of your overall long-term portfolio.",
      "Buy physical jewellery only for wearing\u2014check BIS Hallmark (HUID 6-digit code).",
      "Use regulated Gold ETFs or Gold Mutual Funds for pure financial exposure."
    ],
    mistakes: [
      'Buying jewellery purely as an "investment" expecting full resale value.',
      'Using unregulated "digital gold" apps without understanding custodian backing.'
    ],
    safetyTip: "Always verify the BIS Hallmark HUID code on gold jewellery through the official BIS Care app.",
    keyTakeaways: [
      "Gold protects purchasing power during uncertainty; keep allocation modest (5%\u201310%).",
      "Jewellery making charges erode investment returns immediately.",
      "Gold ETFs/funds give transparent pricing and easy liquidity."
    ],
    references: [sebi, rbi]
  },
  {
    id: "government-bonds-tbills",
    number: 49,
    moduleId: "investing-foundations",
    title: "Government Bonds, T-Bills & RBI Retail Direct",
    summary: "Lend directly to the Government of India safely for short or long terms.",
    category: "Fixed Income",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Building2",
    overview: "Treasury Bills (T-Bills: 91, 182, 364 days) and Government Securities (G-Secs: 5\u201340 years) are debt instruments issued by the Government of India. Everyday individuals can buy them directly with zero brokerage via RBI Retail Direct.",
    whyItMatters: "Offer sovereign safety (zero default risk) and predictable yields, often competitive with or higher than major bank FDs.",
    example: "A 91-day T-Bill is bought at a slight discount (say \u20B99,835) and repays \u20B910,000 at maturity\u2014your gain is \u20B9165 safely in 3 months.",
    steps: [
      "Use T-Bills for short 3\u201312 month goals.",
      "Hold long-term G-Secs to maturity to avoid market price swings.",
      "Explore the official rbiretaildirect.org.in portal to learn auction calendars."
    ],
    mistakes: [
      "Assuming long-term G-Sec market prices never dip if sold before maturity (interest-rate risk).",
      "Confusing corporate high-yield bonds with sovereign government bonds."
    ],
    safetyTip: 'Never trust private bond platforms advertising "government-like safety" for low-rated private corporate debt.',
    keyTakeaways: [
      "T-Bills suit short-term parking; G-Secs suit long-term fixed income.",
      "Zero credit default risk when backed by Govt. of India.",
      "RBI Retail Direct offers direct access with no middleman fees."
    ],
    references: [rbi]
  },
  {
    id: "avoiding-get-rich-quick",
    number: 50,
    moduleId: "investing-foundations",
    title: "Reality Check: Avoiding Get-Rich-Quick Traps",
    summary: "Why realistic compounding (8%\u201312%) beats doubling-money promises every time.",
    category: "Investor Wisdom",
    level: "Beginner",
    readMinutes: 3,
    icon: "AlertOctagon",
    overview: 'Legitimate wealth building is steady and sometimes boring. Any scheme promising "double your money in 6 months," "daily 2% guaranteed profit," or "secret AI trading bot" is mathematically unsustainable.',
    whyItMatters: "One scam loss can wipe out 5 years of hard-earned savings in a single afternoon.",
    example: 'A "2% daily return" sounds tiny\u2014yet compounded for 250 days it would turn \u20B910,000 into \u20B914,00,000+. No honest business can produce that reliably.',
    steps: [
      "Benchmark any pitch against realistic Indian returns: FD ~6%\u20137.5%, long-term diversified equity historically ~10%\u201313% (not guaranteed).",
      'Pause immediately if pressured to decide "before midnight" or recruit friends for bonuses.',
      "Verify SEBI / RBI registration before sending even \u20B9100."
    ],
    mistakes: [
      'Chasing big returns after receiving a tiny "test profit" payout (classic pig-butchering scam).',
      "Investing borrowed money into speculative tips or Telegram groups."
    ],
    safetyTip: "If you cannot explain in two sentences how the product earns profits legally, walk away.",
    keyTakeaways: [
      "Guaranteed high return is the #1 universal fraud red flag.",
      'Early "profit withdrawals" are bait used in Ponzi scams.',
      "Slow, steady, regulated investing wins permanently."
    ],
    references: [sebi, OFFICIAL_REFS.sachet]
  }
];

// src/data/featuresPart2.ts
var { sebi: sebi2, ncfe: ncfe2, rbi: rbi2, irdai, incometax, gst, cybercrime, sachet: sachet2, cms: cms2, pfrda } = OFFICIAL_REFS;
var FEATURES_PART_2 = [
  // MODULE 6: MUTUAL FUNDS, SIP & MARKETS (51–60)
  {
    id: "what-are-mutual-funds",
    number: 51,
    moduleId: "mutual-funds-markets",
    title: "How Mutual Funds Work (Pooling & NAV)",
    summary: "Pool money with thousands of investors to own diversified baskets managed professionally.",
    category: "Mutual Funds",
    level: "Beginner",
    readMinutes: 4,
    icon: "Layers",
    overview: 'A mutual fund collects money from many investors and invests it across dozens of stocks, bonds, or gold according to a written objective. Your share is measured in "units," priced daily at the Net Asset Value (NAV).',
    whyItMatters: "Lets beginners diversify across 30\u201350 top companies with just \u20B9500 instead of needing lakhs to buy every share individually.",
    example: "If a fund holds \u20B9100 crore of shares across 1 crore units, its NAV is \u20B9100. Investing \u20B92,000 buys 20 units.",
    steps: [
      "Understand the 3 main families: Equity (growth), Debt (stability), and Hybrid (mix).",
      'Remember a low NAV (\u20B910 NFO) is NOT "cheaper" than a \u20B9100 NAV\u2014returns depend on percentage growth.',
      "Check the fund\u2019s SEBI-regulated riskometer (Low to Very High) before investing."
    ],
    formula: "NAV = (Total Fund Assets \u2212 Liabilities & Expenses) \xF7 Total Units",
    mistakes: [
      "Thinking a \u20B910 New Fund Offer (NFO) is cheaper than an established \u20B9150 NAV fund.",
      "Buying a mutual fund purely because it topped last year\u2019s chart."
    ],
    safetyTip: "Invest only in SEBI-registered Asset Management Companies (AMCs) through verified portals.",
    keyTakeaways: [
      "NAV reflects unit price, not whether a fund is expensive or cheap.",
      "Mutual funds are market-linked and carry zero guaranteed returns.",
      "Diversification inside a single fund spreads company-specific risk."
    ],
    references: [sebi2, ncfe2],
    relatedCalculatorId: "sip"
  },
  {
    id: "sip-and-rupee-cost-averaging",
    number: 52,
    moduleId: "mutual-funds-markets",
    title: "SIP & Rupee-Cost Averaging",
    summary: "Invest a fixed sum monthly to buy more units when markets dip and less when high.",
    category: "SIP",
    level: "Beginner",
    readMinutes: 4,
    icon: "Repeat",
    overview: "A Systematic Investment Plan (SIP) invests a fixed amount automatically every month. When markets fall, your same rupee amount buys MORE units; when markets rise, it buys fewer\u2014averaging out your purchase cost over time.",
    whyItMatters: 'Removes the impossible stress of trying to guess the "perfect day" to invest in the market.',
    example: "Investing \u20B95,000/month when NAV moves \u20B9100 \u2192 \u20B980 \u2192 \u20B9100 buys 50 + 62.5 + 50 = 162.5 units (average cost ~\u20B992.3), beating a lump sum bought at \u20B9100.",
    steps: [
      "Link your SIP to a long-term goal (5\u20137+ years for equity funds).",
      "Automate the SIP debit date 2\u20133 days after salary credit.",
      'Use "Step-Up SIP" to increase contribution by 5%\u201310% every year as income grows.',
      "Keep SIPs running calmly during market drops\u2014that is when you accumulate cheap units."
    ],
    mistakes: [
      "Pausing or stopping SIPs in panic right when markets fall 15%\u201320%.",
      "Expecting smooth FD-like returns in year 1 of an equity SIP."
    ],
    safetyTip: "SIP is a method of investing, NOT a separate guaranteed-return product.",
    keyTakeaways: [
      "SIP builds consistency and removes timing guesswork.",
      "Down markets are discount seasons for long-term SIP accumulators.",
      "Pair equity SIPs with a minimum 5\u20137 year time horizon."
    ],
    references: [sebi2, ncfe2],
    relatedCalculatorId: "sip"
  },
  {
    id: "direct-vs-regular-expense-ratio",
    number: 53,
    moduleId: "mutual-funds-markets",
    title: "Direct vs Regular Plans & Expense Ratio",
    summary: "Understand commission costs that quietly compound into lakhs over 15\u201320 years.",
    category: "Costs",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Percent",
    overview: 'Every mutual fund charges an annual management fee called the Expense Ratio (TER), already deducted daily from NAV. "Regular" plans include distributor commissions; "Direct" plans skip commissions and cost less.',
    whyItMatters: "Even a 1% lower annual fee on a 20-year SIP can leave you with 12%\u201315% MORE wealth at retirement!",
    example: "\u20B910,000/month SIP for 20 years at 11% (Regular) grows to ~\u20B987 lakh; at 12% (Direct, 1% lower fee) it grows to ~\u20B999.9 lakh\u2014nearly \u20B913 lakh difference.",
    steps: [
      'Check the word "Direct" or "Regular" in your fund name on your CAS statement.',
      "Prefer low-cost Direct plans if you research independently or pay a flat fee-only SEBI RIA.",
      "Regular plans make sense only if you genuinely need active ongoing advice from a trusted distributor."
    ],
    mistakes: [
      'Assuming "Direct" and "Regular" hold different stocks\u2014they hold the exact same portfolio.',
      "Ignoring exit loads when redeeming units within 1 year."
    ],
    safetyTip: "Always verify an advisor\u2019s SEBI Registration Number (INA) before paying advisory fees.",
    keyTakeaways: [
      "Direct = zero distributor commission, lower Expense Ratio.",
      "Fees compound against you over long periods\u2014keep them lean.",
      "Check exit load clauses before selling units early."
    ],
    references: [sebi2],
    relatedCalculatorId: "sip"
  },
  {
    id: "index-funds-and-etfs",
    number: 54,
    moduleId: "mutual-funds-markets",
    title: "Index Funds & ETFs (Passive Investing)",
    summary: "Own the top 50 or 500 companies at ultra-low cost without guessing winners.",
    category: "Passive Investing",
    level: "Intermediate",
    readMinutes: 4,
    icon: "BarChart3",
    overview: "An index fund simply copies a broad market index (like Nifty 50 or Sensex) automatically in the exact same weights. An ETF (Exchange-Traded Fund) works similarly but trades live on the stock exchange inside a demat account.",
    whyItMatters: "Most actively managed large-cap funds struggle to beat simple index funds over 10+ years after charging higher fees.",
    example: "Instead of worrying which single IT or bank stock will survive 15 years, a Nifty 50 Index Fund automatically keeps the top 50 Indian leaders and replaces laggards.",
    steps: [
      'Compare "Tracking Error" and "Expense Ratio" when selecting an index fund.',
      "If you do NOT have a demat account, Index Mutual Funds are simpler than ETFs.",
      "If buying an ETF, always place a Limit Order near the iNAV (indicative NAV) to avoid overpaying."
    ],
    mistakes: [
      "Buying niche thematic ETFs (e.g., narrow sector hype) without understanding cycles.",
      "Placing market orders on low-volume ETFs during opening minutes."
    ],
    safetyTip: "Broad market indices reduce single-company blowup risk but still swing during whole-market downturns.",
    keyTakeaways: [
      "Index funds offer instant diversification at minimal fees.",
      "No demat account is needed for index mutual funds.",
      "Check tracking error and liquidity before choosing ETFs."
    ],
    references: [sebi2],
    relatedCalculatorId: "sip"
  },
  {
    id: "equity-vs-debt-vs-hybrid",
    number: 55,
    moduleId: "mutual-funds-markets",
    title: "Equity, Debt & Hybrid Mutual Funds",
    summary: "Match fund categories cleanly to 1-year, 3\u20135 year, and 7+ year goals.",
    category: "Categories",
    level: "Beginner",
    readMinutes: 4,
    icon: "Layers",
    overview: "Equity funds invest in company shares (higher long-term growth, higher swings). Debt funds invest in bonds and treasury bills (steadier income, moderate risk). Hybrid funds blend both inside one automatic portfolio.",
    whyItMatters: "Picking a Debt Liquid Fund for a 1-year goal and an Equity Index Fund for a 10-year goal aligns risk properly with time.",
    example: "House down payment in 18 months \u2192 Short-duration Debt / FD. Retirement in 20 years \u2192 Equity Index Fund. Child\u2019s college in 5 years \u2192 Conservative Hybrid mix.",
    steps: [
      "Start with your GOAL TIMEFRAME before browsing fund names.",
      "Use Liquid/Ultra-short Debt funds only from high credit-quality portfolios.",
      "Use Hybrid Aggressive/Balanced Advantage funds if you prefer smoother rides."
    ],
    mistakes: [
      "Putting short-term money into small-cap equity funds.",
      'Assuming all "debt funds" are completely risk-free like bank FDs.'
    ],
    safetyTip: "Check credit-rating quality of debt funds\u2014chasing high yield often hides low-rated corporate default risk.",
    keyTakeaways: [
      "Short goals (0\u20133 yrs): Cash / FD / Liquid Debt.",
      "Medium goals (3\u20136 yrs): Hybrid / Balanced mix.",
      "Long goals (7+ yrs): Diversified Equity funds."
    ],
    references: [sebi2, ncfe2]
  },
  {
    id: "how-stock-market-works",
    number: 56,
    moduleId: "mutual-funds-markets",
    title: "How the Stock Market Works (NSE, BSE, Shares)",
    summary: "What owning a share really means, primary vs secondary markets, and dividends.",
    category: "Stock Market",
    level: "Beginner",
    readMinutes: 4,
    icon: "TrendingUp",
    overview: "A stock (share) represents partial ownership in a real company. Companies list on exchanges like NSE and BSE to raise capital (IPO / primary market); investors then buy and sell those shares with each other on the secondary market.",
    whyItMatters: "Seeing shares as real businesses\u2014not lottery tickets\u2014changes how calmly you handle daily price movements.",
    example: "Over 10 years, a business that steadily grows profits, serves customers honestly, and pays low debt tends to grow share value\u2014daily headlines create temporary noise.",
    steps: [
      "Learn basic terms first: Market Cap, P/E Ratio, Revenue, Profit, and Debt.",
      "Stick to broad mutual funds or index funds while learning individual stock analysis.",
      "Verify official exchange announcements on NSE/BSE websites instead of social rumours."
    ],
    mistakes: [
      "Treating stock tickers like a casino or guessing based on WhatsApp forwards.",
      "Buying penny stocks simply because the share price is \u20B95."
    ],
    safetyTip: "SEBI regulates NSE, BSE, brokers, and depositories (CDSL/NSDL) to protect investor ownership.",
    keyTakeaways: [
      "A share price alone (\u20B910 vs \u20B95,000) does NOT tell you if a company is cheap.",
      "Long-term share prices follow real business earnings.",
      "Beginners usually build wealth faster with diversified index funds."
    ],
    references: [sebi2]
  },
  {
    id: "demat-and-trading-accounts",
    number: 57,
    moduleId: "mutual-funds-markets",
    title: "Demat & Trading Accounts (CDSL & NSDL)",
    summary: "How your shares stay safely held in electronic lockers separate from your broker.",
    category: "Infrastructure",
    level: "Intermediate",
    readMinutes: 4,
    icon: "FolderLock",
    overview: "A Trading Account places buy/sell orders on exchanges. A Demat Account (held with depositories CDSL or NSDL) stores your electronic shares securely\u2014meaning even if a broker shuts down, your shares remain registered to your PAN.",
    whyItMatters: "Separating custody from brokerage protects investors and lets you check your Consolidated Account Statement (CAS) directly from depositories.",
    example: "Every month, check your free NSDL/CDSL email CAS statement to confirm your actual shares and mutual funds match what your broker app displays.",
    steps: [
      "Choose a SEBI-registered broker with transparent brokerage & zero hidden AMC surprises.",
      "Add a nominee to your Demat account immediately upon opening.",
      "Enable TPIN/DDPI safely and never share trading login or OTP with anyone.",
      "Verify monthly CDSL/NSDL SMS & CAS holding alerts."
    ],
    mistakes: [
      'Handing your broker login/password to a "portfolio handler" promising profits.',
      "Keeping huge idle cash balances sitting unused inside a trading wallet."
    ],
    safetyTip: "Verify every broker\u2019s SEBI registration number and never transfer funds to a personal bank account for investing.",
    keyTakeaways: [
      "Shares live safely inside CDSL/NSDL\u2014not on the broker\u2019s private balance sheet.",
      "Review monthly CAS statements from NSDL/CDSL.",
      "Always add a nominee to your Demat account."
    ],
    references: [sebi2]
  },
  {
    id: "ipos-and-reading-drhp",
    number: 58,
    moduleId: "mutual-funds-markets",
    title: "IPOs, GMP Myths & Reading Basics",
    summary: "Understand Offer for Sale, Fresh Issue, valuation, and listing-day hype.",
    category: "Primary Market",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Sparkles",
    overview: "An IPO (Initial Public Offering) is when a private company sells shares to the public for the first time. Money raised may go to the company (Fresh Issue) or existing owners cashing out (Offer for Sale).",
    whyItMatters: "Hyped IPOs often list high and then fall heavily once media excitement fades, burning rushed retail buyers.",
    example: 'Applying via ASBA (UPI mandate) blocks money in your bank safely until allotment\u2014never send UPI cash directly to any Telegram seller claiming "guaranteed allotment."',
    steps: [
      "Check revenue, profit consistency, and debt in the summary prospectus.",
      'Ignore unofficial "Grey Market Premium (GMP)" rumours.',
      "Distinguish whether the IPO funds business growth (Fresh Issue) or just exits early investors (OFS)."
    ],
    mistakes: [
      "Borrowing money to apply for IPOs on listing-day hope.",
      'Paying strangers promising "confirmed pre-IPO shares".'
    ],
    safetyTip: "All legitimate Indian IPO applications work strictly through ASBA/UPI block inside your official broker or bank app.",
    keyTakeaways: [
      "Check Fresh Issue vs OFS and real profitability before applying.",
      'Never trust "guaranteed allotment" messages.',
      "Sometimes waiting 6\u201312 months after listing reveals truer value."
    ],
    references: [sebi2]
  },
  {
    id: "rebalancing-and-exit-strategy",
    number: 59,
    moduleId: "mutual-funds-markets",
    title: "Rebalancing & Safe Withdrawal (Goal Approach)",
    summary: "Protect accumulated gains by shifting to safer assets 2\u20133 years before your goal.",
    category: "Strategy",
    level: "Advanced",
    readMinutes: 4,
    icon: "Scale",
    overview: "Even a great equity plan can disappoint if the market crashes 25% right the month before your child\u2019s tuition or home purchase. De-risking gradually over the final 2\u20133 years locks in your hard-earned gains.",
    whyItMatters: "Rebalancing forces you to trim overpriced winners and buy underperforming assets calmly without emotion.",
    example: "When Rajesh\u2019s target \u20B915 lakh college fund is 3 years away, he slowly shifts money from equity funds into safe FDs/short-term debt so a sudden market dip can\u2019t derail admissions.",
    steps: [
      "Check your equity/debt mix once a year on a fixed date (e.g., birthday or April).",
      "If equity drifted 5%\u201310% above target, direct new SIPs or rebalance gently back to target.",
      "Start shifting goal money to safe FDs/liquid funds 24\u201336 months prior to withdrawal.",
      "Check capital-gains tax implications before redeeming units."
    ],
    mistakes: [
      "Holding 100% equity right up until the day you need to pay a wedding or tuition bill.",
      "Rebalancing every week and triggering unnecessary taxes and exit loads."
    ],
    safetyTip: "Understand LTCG and STCG tax rules in the Taxes module before executing large redemptions.",
    keyTakeaways: [
      "Protect near-term goals by shifting to safer assets 2\u20133 years early.",
      "Annual calm rebalancing beats constant tinkering.",
      "Always factor exit load and capital-gains taxes."
    ],
    references: [sebi2, incometax]
  },
  {
    id: "avoiding-tips-fo-traps",
    number: 60,
    moduleId: "mutual-funds-markets",
    title: "Avoiding Trading Tips, Pump-and-Dump & F&O Traps",
    summary: "Why SEBI studies show most retail F&O traders lose money\u2014and how to stay safe.",
    category: "Protection",
    level: "Intermediate",
    readMinutes: 4,
    icon: "ShieldAlert",
    overview: "Futures & Options (F&O) and intraday leverage amplify small price swings into huge losses. SEBI\u2019s own published studies show over 9 out of 10 individual retail traders in F&O lose money.",
    whyItMatters: 'Paid Telegram groups and fake "screenshot millionaires" earn from selling courses or dumping illiquid stocks onto beginners.',
    example: "A flashy influencer posts edited profit screenshots pushing a tiny illiquid stock\u2014followers buy in, promoters sell out, and the stock crashes 60% in a week.",
    steps: [
      "Keep core long-term savings completely away from intraday leverage and F&O.",
      'Mute "guaranteed daily income" stock-tip groups on Telegram/WhatsApp.',
      'If you ever study active trading, risk strictly tiny "learning capital" you can afford to lose.'
    ],
    mistakes: [
      'Quitting a steady job or using family savings to "make back" F&O losses.',
      "Trusting unverified screenshots or celebrity deepfake ads endorsing trading apps."
    ],
    safetyTip: "Always verify any paid stock advisor on SEBI\u2019s official Registered Intermediaries portal.",
    keyTakeaways: [
      "SEBI data confirms the vast majority of retail F&O traders lose money.",
      "Edited profit screenshots are the oldest marketing bait.",
      "Boring diversified compounding builds lasting wealth."
    ],
    references: [sebi2, cybercrime]
  },
  // MODULE 7: INSURANCE & RISK PROTECTION (61–69)
  {
    id: "why-insurance-is-not-investment",
    number: 61,
    moduleId: "insurance-protection",
    title: "Insurance vs Investment: Why Mixing Costs You",
    summary: "Keep pure protection separate from wealth creation for better cover and growth.",
    category: "Foundations",
    level: "Beginner",
    readMinutes: 4,
    icon: "ShieldCheck",
    overview: "Insurance exists strictly to protect you financially from rare, catastrophic events (death of an earner, big hospital bills, fire, accident). Bundled insurance-plus-savings plans often give BOTH inadequate cover AND low returns (~4%\u20135%).",
    whyItMatters: "Separating Term Insurance + Health Insurance from simple savings/SIPs gives families 10\xD7 more protection while growing wealth faster.",
    example: "Paying \u20B950,000/yr into a bundled endowment plan might give only \u20B95\u20137 lakh life cover. A pure Term plan can provide \u20B91 crore cover for roughly \u20B910,000\u2013\u20B915,000/yr (varies by age/health), leaving \u20B935,000+ to compound separately.",
    steps: [
      'Ask: "If a big loss happens tomorrow, how much payout actually protects my family?"',
      "Buy pure protection policies separately; invest surplus in transparent funds/PPF.",
      "Never buy a policy hurriedly in March purely to save tax."
    ],
    mistakes: [
      "Buying policies from relatives out of politeness without reading coverage limits.",
      'Expecting "money back" on pure risk protection policies.'
    ],
    safetyTip: 'IRDAI provides a 15\u201330 day "free-look period" to cancel and refund a new policy if terms don\u2019t match what was promised.',
    keyTakeaways: [
      "Insurance transfers catastrophic risk; investments grow wealth.",
      "Don\u2019t confuse low-return bundled policies with smart investing.",
      "Use the IRDAI free-look period to read policy documents carefully."
    ],
    references: [irdai, ncfe2]
  },
  {
    id: "term-life-insurance",
    number: 62,
    moduleId: "insurance-protection",
    title: "Term Life Insurance Essentials",
    summary: "Who needs it, how much cover (10\u201315\xD7 annual income), and honest disclosures.",
    category: "Life Cover",
    level: "Beginner",
    readMinutes: 4,
    icon: "HeartHandshake",
    overview: "Term life insurance pays a large tax-free lump sum to your nominee if you pass away during the policy term. If you survive the term, there is no maturity payout\u2014that is why it is affordable and offers real protection.",
    whyItMatters: "If parents, a spouse, or children depend on your income, term cover keeps them housed, educated, and debt-free if anything happens to you.",
    example: "A 28-year-old earning \u20B98 lakh/year with dependents typically evaluates \u20B91 crore to \u20B91.2 crore cover (12\u201315\xD7 income + unpaid loans) until retirement age (~60).",
    steps: [
      "Buy only if someone financially depends on your income (skip if zero dependents).",
      "Disclose smoking, medical history, and occupation 100% honestly to avoid claim rejection.",
      "Skip unnecessary riders unless they genuinely fit your risk.",
      "Inform your nominee exactly where the policy copy and insurer contact live."
    ],
    formula: "Suggested Cover \u2248 (10 to 15 \xD7 Annual Income) + Unpaid Debts \u2212 Liquid Assets",
    mistakes: [
      "Hiding smoking or pre-existing illnesses on the application form.",
      "Over-insuring till age 85 when dependents will already be financially independent by 60."
    ],
    safetyTip: "Check the insurer\u2019s Claim Settlement Ratio AND Amount Settlement Ratio on IRDAI\u2019s annual report.",
    keyTakeaways: [
      "Pure term cover protects dependents at the lowest cost.",
      "100% honest disclosures are mandatory for guaranteed claim payouts.",
      "Cover till retirement age (typically 60\u201365) is usually sufficient."
    ],
    references: [irdai]
  },
  {
    id: "health-insurance-basics",
    number: 63,
    moduleId: "insurance-protection",
    title: "Health Insurance: Family Floater & Key Clauses",
    summary: "Room-rent caps, waiting periods, co-pay, and super top-ups decoded simply.",
    category: "Health Cover",
    level: "Beginner",
    readMinutes: 5,
    icon: "Stethoscope",
    overview: "One major hospitalization can easily cost \u20B94 lakh\u2013\u20B915 lakh and wipe out years of savings. Health insurance pays eligible hospital bills directly (cashless) or reimburses you after treatment.",
    whyItMatters: "Even if your employer provides cover, that policy ends the day you switch or lose your job\u2014holding a personal policy keeps your family continuously protected.",
    example: "A policy with a \u20B93,000/day room-rent cap causes proportionate deductions on doctor and surgery fees if you stay in a \u20B96,000 room\u2014leaving you paying 50% of the total bill out of pocket!",
    steps: [
      "Prefer policies with NO room-rent cap and NO unnecessary co-payment clauses.",
      "Check waiting periods for pre-existing diseases (typically 2\u20133 years) and specific procedures.",
      "Buy separate coverage for elderly parents rather than bundling them into a young family floater.",
      "Consider an affordable Super Top-Up plan to extend cover from \u20B95L/\u20B910L up to \u20B925L+."
    ],
    mistakes: [
      "Relying solely on employer group health insurance.",
      "Choosing the cheapest premium without checking room-rent limits and exclusions."
    ],
    safetyTip: "Disclose every past surgery, BP, diabetes, or medication truthfully\u2014never let an agent leave medical boxes blank.",
    keyTakeaways: [
      "Check room-rent limits, co-pay, restoration, and waiting periods.",
      "Keep senior parents on a dedicated policy.",
      "Maintain a personal health cover independent of your job."
    ],
    references: [irdai, ncfe2]
  },
  {
    id: "cashless-and-reimbursement-claims",
    number: 64,
    moduleId: "insurance-protection",
    title: "How Cashless & Reimbursement Claims Work",
    summary: "Exact documents, pre-authorization deadlines, and keeping digital copies ready.",
    category: "Claims",
    level: "Intermediate",
    readMinutes: 4,
    icon: "FileCheck2",
    overview: "In a Cashless claim at a network hospital, the insurer settles approved bills directly with the hospital. In a Reimbursement claim, you pay first and submit bills for repayment afterward.",
    whyItMatters: "Knowing timelines avoids frantic paperwork and unexpected rejections during stressful family emergencies.",
    example: "For a planned surgery, notify the hospital insurance desk 48\u201372 hours early. For emergencies, inform the TPA/insurer within 24 hours of admission.",
    steps: [
      "Carry your health e-card (or policy number) and patient photo ID.",
      "Verify the hospital is currently on the insurer\u2019s cashless network list.",
      "Collect ALL original itemized bills, pharmacy receipts, lab reports, and discharge summary.",
      "Photograph every document before submitting originals for reimbursement."
    ],
    mistakes: [
      "Missing the 24-hour emergency intimation window.",
      "Losing original discharge summaries or doctor prescriptions required by TPAs."
    ],
    safetyTip: "Review the final hospital bill line by line\u2014insurers won\u2019t cover non-medical consumables unless you hold a consumables rider.",
    keyTakeaways: [
      "Notify planned stays 48\u201372 hours ahead; emergencies within 24 hours.",
      "Always keep photocopies/scans of submitted originals.",
      "Use official insurer portals/app for claim status tracking."
    ],
    references: [irdai]
  },
  {
    id: "motor-and-two-wheeler-insurance",
    number: 65,
    moduleId: "insurance-protection",
    title: "Motor Insurance: Third-Party vs Comprehensive",
    summary: "IDV, No-Claim Bonus (NCB), Zero-Dep add-on, and mandatory road rules.",
    category: "General Cover",
    level: "Beginner",
    readMinutes: 4,
    icon: "Car",
    overview: "Third-Party motor insurance is legally mandatory in India\u2014it covers injuries or property damage you cause to OTHERS, not your own vehicle. Comprehensive cover protects BOTH third parties and your own car/bike.",
    whyItMatters: "Driving without valid Third-Party cover brings heavy traffic fines and unlimited personal liability if an accident injures someone.",
    example: "A scooter owner skips renewal for 2 months to save \u20B9900; after a minor crash, repairs cost \u20B914,000 plus loss of No-Claim Bonus (NCB) discount.",
    steps: [
      "Renew before expiry date to keep your No-Claim Bonus (up to 50% discount on OD premium).",
      "Set a realistic Insured Declared Value (IDV)\u2014don\u2019t artificially cut IDV just to lower premium.",
      "For newer cars/bikes (0\u20135 yrs), check Zero-Depreciation and Roadside Assistance add-ons."
    ],
    mistakes: [
      "Claiming a \u20B91,500 scratch and losing a \u20B96,000 No-Claim Bonus discount.",
      "Letting a policy lapse past 90 days and wiping out accumulated NCB."
    ],
    safetyTip: "Carry digital policy copies safely inside DigiLocker or mParivahan.",
    keyTakeaways: [
      "Third-Party cover is mandatory by law; Own-Damage protects your vehicle.",
      "Don\u2019t claim tiny repairs smaller than your lost NCB discount.",
      "Keep renewals timely and verify policy QR code authenticity."
    ],
    references: [irdai]
  },
  {
    id: "home-shop-crop-insurance",
    number: 66,
    moduleId: "insurance-protection",
    title: "Home, Shop & Rural Micro-Insurance Schemes",
    summary: "PMJJBY, PMSBY, PMFBY, and protecting small shops or homes from fire/flood.",
    category: "Inclusion",
    level: "Beginner",
    readMinutes: 4,
    icon: "Home",
    overview: "Beyond urban policies, affordable government-backed micro-insurance like PMJJBY (life), PMSBY (accident), and PMFBY (crop insurance for farmers), plus fire/burglary shop policies protect livelihoods from sudden disasters.",
    whyItMatters: "Low annual premiums protect working-class families and farmers from debt spirals after accidents, floods, or fires.",
    example: "PMSBY provides accidental death/disability cover at an ultra-low annual premium auto-debited via a bank account, making basic protection accessible to millions.",
    steps: [
      "Ask your bank branch about enrolling in PMJJBY and PMSBY if eligible.",
      "For small shops/warehouses, compare basic fire & natural calamity policies based on inventory value.",
      "Keep photos of major appliances/stock inventory stored off-site for claims proof."
    ],
    mistakes: [
      "Assuming PMJJBY alone replaces a full income-replacement term plan for higher earners.",
      "Letting auto-debit fail in May due to low savings balance during renewal."
    ],
    safetyTip: "Enroll strictly through your official bank branch, post office, or official government portals.",
    keyTakeaways: [
      "Government micro-insurance keeps essential cover affordable.",
      "Maintain sufficient balance each May for annual scheme renewals.",
      "Shopkeepers and homeowners should protect rebuilding/stock cost, not land value."
    ],
    references: [irdai, OFFICIAL_REFS.pmjdy]
  },
  {
    id: "critical-illness-and-accident",
    number: 67,
    moduleId: "insurance-protection",
    title: "Personal Accident & Disability Protection",
    summary: "Why income loss from a major disability can strain a family even more than bills.",
    category: "Income Cover",
    level: "Intermediate",
    readMinutes: 3,
    icon: "Activity",
    overview: "While health insurance pays hospital bills, Personal Accident (PA) insurance pays a lump sum or weekly benefit if an accidental injury causes permanent or temporary disability stopping you from working.",
    whyItMatters: "A rider, delivery worker, technician, or sole earner faces immediate income loss during months of recovery.",
    example: "If a breadwinner breaks a leg in an accident and can\u2019t earn for 4 months, PA temporary total disability cover helps pay rent and groceries while health cover handles the hospital bill.",
    steps: [
      "Check permanent total, permanent partial, and temporary total disability benefits.",
      "Review occupation class disclosures carefully (fieldwork vs desk jobs).",
      "Read survival period rules on Critical Illness riders before adding them."
    ],
    mistakes: [
      "Confusing accidental death cover with full life cover (death from illness isn\u2019t covered by PA).",
      "Skipping disability cover when traveling daily on two-wheelers."
    ],
    safetyTip: "Always verify exclusions like intoxication or unlicensed driving.",
    keyTakeaways: [
      "Health insurance pays hospitals; PA insurance replaces lost income/disability shock.",
      "Especially valuable for field workers and sole earners.",
      "Check survival periods and occupation classifications carefully."
    ],
    references: [irdai]
  },
  {
    id: "reading-policy-documents",
    number: 68,
    moduleId: "insurance-protection",
    title: "Reading Policy Documents & Avoiding Misselling",
    summary: "Verify Customer Information Sheet (CIS), exclusions, and free-look cancellation.",
    category: "Consumer Rights",
    level: "Intermediate",
    readMinutes: 4,
    icon: "FileText",
    overview: "Never rely purely on verbal promises from an agent or bank counter staff. IRDAI requires insurers to provide a plain-language Customer Information Sheet (CIS) highlighting key benefits, limits, and exclusions.",
    whyItMatters: 'Common misselling happens when staff present a long-term endowment/ULIP policy as a "high-interest FD".',
    example: 'An elderly retiree realizes a "3-year FD" sold at a bank desk is actually a 10-year insurance plan. Using the free-look period within 30 days, she cancels it and gets her money refunded.',
    steps: [
      "Always read the CIS summary: Policy Term, Premium Paying Term, Sum Assured, Exclusions.",
      "Verify your phone number and email on the policy document (not the agent\u2019s!).",
      'Record every written promise\u2014ignore verbal "double your money" claims.'
    ],
    mistakes: [
      "Signing blank proposal forms letting the agent fill health/income boxes.",
      "Missing the 15\u201330 day free-look window after receiving the policy bond."
    ],
    safetyTip: "Remember: banks cannot force you to buy insurance to approve a loan, locker, or FD.",
    keyTakeaways: [
      "Always read the Customer Information Sheet (CIS) first.",
      "Free-look cancellation protects you from misselling.",
      "Use your OWN email and phone number on all forms."
    ],
    references: [irdai]
  },
  {
    id: "irdai-bima-bharosa-grievance",
    number: 69,
    moduleId: "insurance-protection",
    title: "Rejected Claims & IRDAI Ombudsman Rights",
    summary: "Step-by-step free escalation when an insurer unfairly rejects or delays your claim.",
    category: "Consumer Rights",
    level: "Intermediate",
    readMinutes: 3,
    icon: "Scale",
    overview: "If an insurer delays or rejects a genuine claim without a valid reason, policyholders have a free, structured escalation ladder through the insurer\u2019s GRO, IRDAI\u2019s Bima Bharosa portal, and the Insurance Ombudsman.",
    whyItMatters: "Many families give up after a first rejection letter even when written evidence clearly supports their claim.",
    example: "After a hospital claim is wrongly denied citing an outdated waiting clause, the family files a complaint on Bima Bharosa with the discharge summary and policy copy, getting the claim reassessed.",
    steps: [
      "Ask for the rejection reason in writing citing the exact policy clause.",
      "Email the insurer\u2019s Grievance Redressal Officer (GRO) with supporting proof (wait 15 days).",
      "Escalate free on IRDAI\u2019s Bima Bharosa portal or call 155255 / 1800-4254-732.",
      "Approach the regional Insurance Ombudsman if unresolved."
    ],
    mistakes: [
      "Arguing solely over phone calls without keeping written email trails.",
      'Paying middlemen promising "guaranteed claim approval commissions".'
    ],
    safetyTip: 'Never share OTPs or pay "release fees" to strangers claiming they can unlock rejected insurance claims.',
    keyTakeaways: [
      "Always request claim rejections in writing with exact clause numbers.",
      "Bima Bharosa and Insurance Ombudsman services are completely free.",
      "Keep organized copies of bills, emails, and policy schedules."
    ],
    references: [irdai]
  },
  // MODULE 8: TAXES, FILING & COMPLIANCE (70–78)
  {
    id: "understanding-salary-slip",
    number: 70,
    moduleId: "taxes-compliance",
    title: "Understanding Your Salary Slip & CTC vs In-Hand",
    summary: "Decode Basic, HRA, PF, Professional Tax, TDS, and why CTC \u2260 monthly cash.",
    category: "Income Basics",
    level: "Beginner",
    readMinutes: 4,
    icon: "ReceiptText",
    overview: 'CTC (Cost to Company) includes everything your employer spends on you\u2014gross salary, employer PF, gratuity, and bonuses. Your real take-home ("in-hand") pay is what lands in your bank after employee PF, taxes, and deductions.',
    whyItMatters: "Budgeting rent or EMIs based on annual CTC \xF7 12 creates immediate cash shortages during your first job.",
    example: "A \u20B96,00,000 CTC does NOT mean \u20B950,000/month in-hand. After employer PF, gratuity, variable bonus, and employee PF/PT, monthly bank credit may be ~\u20B940,000\u2013\u20B942,000.",
    steps: [
      "Ask HR for a monthly in-hand breakup before accepting a job offer.",
      "Review Basic Pay (drives PF, HRA, and gratuity), Allowances, and Deductions.",
      "Verify your employee PF deduction matches your EPFO UAN passbook."
    ],
    mistakes: [
      "Signing a rent lease expecting \u20B950k/month when net salary credit is \u20B941k.",
      "Ignoring whether employer variable bonus is guaranteed or performance-based."
    ],
    safetyTip: "Store payslips and Form 16 safely\u2014banks ask for the last 3 months of slips during loans.",
    keyTakeaways: [
      "CTC includes non-cash and long-term components; budget using in-hand pay.",
      "Check EPF deposits regularly through your UAN passbook.",
      "Try the Salary & Take-Home Pay calculator to estimate your net pay."
    ],
    references: [incometax, ncfe2],
    relatedCalculatorId: "salary"
  },
  {
    id: "pan-aadhaar-tax-basics",
    number: 71,
    moduleId: "taxes-compliance",
    title: "PAN Card, Aadhaar Linking & Basic Tax Terms",
    summary: "Financial Year vs Assessment Year, gross income, slab rates, and exemptions.",
    category: "Foundations",
    level: "Beginner",
    readMinutes: 3,
    icon: "IdCard",
    overview: "PAN (Permanent Account Number) is your unique 10-character tax ID issued by the Income Tax Department. India\u2019s Financial Year (FY) runs 1 April to 31 March; the Assessment Year (AY) is the year immediately following when you file returns.",
    whyItMatters: "Mixing up FY and AY leads to filing returns for the wrong year, delaying refunds or triggering notices.",
    example: "Income earned between 1 April 2025 and 31 March 2026 belongs to FY 2025\u201326, and is assessed/filed during AY 2026\u201327.",
    steps: [
      "Ensure your PAN and Aadhaar are accurately linked (if applicable) to keep PAN active.",
      "Verify your exact legal name and date of birth match across PAN, Aadhaar, and bank.",
      "Remember income taxes are calculated on progressive SLABS\u2014moving to a higher slab only taxes the income ABOVE that threshold, not your whole salary."
    ],
    mistakes: [
      "Thinking a \u20B91 raise into a higher slab taxes your entire salary at the higher rate.",
      "Confusing FY and AY when downloading Form 26AS or paying self-assessment tax."
    ],
    safetyTip: "Download e-PAN and check PAN status only on the official incometax.gov.in portal.",
    keyTakeaways: [
      "FY is the year you EARN; AY is the next year you FILE.",
      "Tax slabs are progressive, never punishing your entire base income.",
      "Keep PAN, Aadhaar, and bank names strictly consistent."
    ],
    references: [incometax]
  },
  {
    id: "old-vs-new-tax-regime",
    number: 72,
    moduleId: "taxes-compliance",
    title: "Old vs New Income Tax Regime",
    summary: "Compare lower default slab rates vs claiming HRA, 80C, 80D, and home-loan deductions.",
    category: "Tax Planning",
    level: "Intermediate",
    readMinutes: 5,
    icon: "Scale",
    overview: "India offers two income-tax regimes: the New Regime (default, simpler, lower slab rates, higher standard deduction/rebate, minimal exemptions) and the Old Regime (higher slab rates, but allows HRA, 80C, 80D, NPS, and home-loan interest deductions).",
    whyItMatters: "Salaried taxpayers can compare both regimes each year and choose whichever results in lower legally payable tax.",
    example: "If you pay minimal rent and have low Old-Regime deductions, the New Regime usually saves more and eliminates proof-submission hassle. Check exact slabs each Budget year on incometax.gov.in.",
    steps: [
      "List all eligible deductions you genuinely incur (HRA, 80C, 80D health cover, 80E, home-loan interest).",
      "Use the official Income Tax portal calculator to compare tax under BOTH regimes.",
      "Never buy bad low-return products solely to chase an Old-Regime deduction."
    ],
    mistakes: [
      "Locking money in poor 5-year products purely for tax saving without checking if New Regime is cheaper.",
      "Forgetting that tax slabs and rebates can change every Union Budget."
    ],
    safetyTip: "Always verify current financial year tax slabs on incometax.gov.in before filing.",
    keyTakeaways: [
      "New Regime = simpler, default, fewer proofs needed.",
      "Old Regime helps mainly when total genuine deductions are substantial.",
      "Tax saving should never force you into bad financial products."
    ],
    references: [incometax],
    relatedCalculatorId: "salary"
  },
  {
    id: "common-tax-deductions",
    number: 73,
    moduleId: "taxes-compliance",
    title: "Popular Deductions (80C, 80D, HRA, NPS)",
    summary: "Understand legitimate deductions available under Old Regime rules without myths.",
    category: "Deductions",
    level: "Intermediate",
    readMinutes: 4,
    icon: "FilePlus2",
    overview: "Under the Old Regime, Sections like 80C (EPF, PPF, ELSS, term life, kids\u2019 tuition up to \u20B91.5L), 80D (health insurance for self & parents), HRA (house rent), 80CCD(1B) (extra NPS), and 80E (education loan interest) reduce taxable income.",
    whyItMatters: "Even if you prefer the New Regime, employer NPS contribution under Section 80CCD(2) and Standard Deduction still offer real savings.",
    example: "Keep authentic rent receipts, landlord PAN (if annual rent exceeds \u20B91 lakh), health-insurance receipts, and tuition bills organized throughout the year.",
    steps: [
      "Start by counting automatic expenses you already have: EPF, term cover, health insurance, tuition.",
      "Invest remaining tax-saving sums strictly into goals matching your horizon (e.g., PPF/ELSS).",
      "Submit genuine proofs early to HR so excess TDS isn\u2019t deducted in March."
    ],
    mistakes: [
      "Waiting until March 28th to rush into random 5\u201315 year lock-in investments.",
      "Claiming fake rent receipts or bogus donations (strictly illegal and flagged by AIS)."
    ],
    safetyTip: "The Income Tax Department cross-matches claims automatically\u2014claim strictly real, documented deductions.",
    keyTakeaways: [
      "Plan tax deductions in April, not in March panic.",
      "80D rewards protecting family health regardless of 80C limit.",
      "Never submit fabricated receipts or fake charity claims."
    ],
    references: [incometax]
  },
  {
    id: "form-16-26as-ais",
    number: 74,
    moduleId: "taxes-compliance",
    title: "Checking Form 16, Form 26AS & AIS Before Filing",
    summary: "Three official records that prevent mismatch notices and missed TDS refunds.",
    category: "Filing",
    level: "Intermediate",
    readMinutes: 4,
    icon: "ClipboardCheck",
    overview: "Form 16 is your employer\u2019s salary & TDS summary. Form 26AS lists all tax deducted/collected against your PAN. AIS (Annual Information Statement) shows broader reported transactions\u2014bank interest, dividends, mutual fund sales, property deals.",
    whyItMatters: "Forgetting to report bank FD interest or stock sales already visible in AIS is the #1 reason salaried people receive tax notices.",
    example: "While downloading AIS before filing, Deepa spots \u20B99,400 of FD interest she had forgotten and includes it correctly, filing a clean return.",
    steps: [
      "Log in to incometax.gov.in and download Form 26AS and AIS/TIS.",
      "Match salary and TDS totals in Form 16 against Form 26AS.",
      "Check savings/FD interest, dividends, and equity sales inside AIS.",
      "Flag any genuinely wrong entry directly inside AIS feedback before filing."
    ],
    mistakes: [
      "Filing ITR blindly using only Form 16 and ignoring interest/capital gains in AIS.",
      "Not reporting income from a previous employer when switching jobs mid-year."
    ],
    safetyTip: "Never share your Income Tax portal password with unknown agents; use authorized e-return intermediaries or file yourself.",
    keyTakeaways: [
      "Form 16 = employer summary; 26AS = tax credit; AIS = full financial footprint.",
      "Always reconcile all three before clicking Submit.",
      "Don\u2019t ignore a prior employer\u2019s income during job switches."
    ],
    references: [incometax]
  },
  {
    id: "how-to-file-itr",
    number: 75,
    moduleId: "taxes-compliance",
    title: "Why & How to File Your Income Tax Return (ITR)",
    summary: "Even zero-tax filers benefit from ITRs for loans, visas, and claiming TDS refunds.",
    category: "Filing",
    level: "Beginner",
    readMinutes: 4,
    icon: "FileCheck2",
    overview: "An Income Tax Return (ITR) formally reports your annual income, deductions, and taxes paid. Even if your tax due is zero after rebates, filing ITR builds official income proof and lets you recover deducted TDS refunds.",
    whyItMatters: "Banks ask for 2\u20133 years of ITRs for home/business loans, and foreign embassies request them for visas.",
    example: "A college freelancer earns \u20B92.4 lakh with 10% TDS (\u20B924,000) deducted by a client. Filing ITR claims back the entire \u20B924,000 refund directly to his bank!",
    steps: [
      "Choose the right form (ITR-1 for simple salary; ITR-2 for capital gains; ITR-3/4 for business/freelance).",
      "Pre-fill data safely on incometax.gov.in and verify every number.",
      "Complete e-Verification within 30 days (Aadhaar OTP or bank EVC) \u2014 unverified returns are invalid!",
      "Save the ITR-V acknowledgement PDF in your family folder."
    ],
    mistakes: [
      "Submitting the return and forgetting to e-Verify within 30 days.",
      'Ignoring a small TDS refund because "filing feels complicated".'
    ],
    safetyTip: 'Avoid fake "ITR refund ready\u2014click link to claim" SMS/emails; refunds ONLY come automatically to your pre-validated bank account.',
    keyTakeaways: [
      "ITR is vital for refunds, carrying forward losses, loans, and visas.",
      "Always e-Verify within 30 days of filing.",
      "Never click external SMS links promising instant tax refunds."
    ],
    references: [incometax]
  },
  {
    id: "tds-and-advance-tax",
    number: 76,
    moduleId: "taxes-compliance",
    title: "TDS, Refunds & Advance Tax for Freelancers",
    summary: "Understand tax deducted at source, Form 15G/15H, and quarterly self-employed tax.",
    category: "Freelance & TDS",
    level: "Intermediate",
    readMinutes: 4,
    icon: "CalendarClock",
    overview: "TDS (Tax Deducted at Source) deducts a small tax portion before paying you salary, FD interest, or freelance fees. If your total yearly tax liability exceeds \u20B910,000 after TDS (common for freelancers/businesses), you pay Advance Tax quarterly.",
    whyItMatters: "Skipping quarterly advance tax triggers statutory interest penalties (Sections 234B/234C) at year-end.",
    example: "A freelance designer saves 15%\u201320% of every client invoice inside a separate tax savings account so quarterly advance tax dates (15 Jun, 15 Sep, 15 Dec, 15 Mar) feel effortless.",
    steps: [
      "Remember TDS is NOT a final tax\u2014it adjusts against your actual tax at ITR time.",
      "Senior citizens and low-income savers can submit Form 15H/15G if eligible.",
      "Keep a dedicated tax-buffer bank bucket if you earn freelance or business income."
    ],
    mistakes: [
      "Spending 100% of freelance invoices and getting shocked by tax dues in July.",
      "Submitting Form 15G/15H wrongly when annual taxable income actually exceeds thresholds."
    ],
    safetyTip: "Verify TDS credits in Form 26AS rather than trusting only a client\u2019s email claim.",
    keyTakeaways: [
      "TDS is prepaid tax adjusted when filing your annual ITR.",
      "Self-employed earners should park tax reserves from every payment received.",
      "Pay quarterly advance tax if net tax due exceeds \u20B910,000/yr."
    ],
    references: [incometax]
  },
  {
    id: "capital-gains-tax-basics",
    number: 77,
    moduleId: "taxes-compliance",
    title: "Capital Gains Tax Basics (STCG vs LTCG)",
    summary: "How profits from shares, mutual funds, gold, and property are taxed simply.",
    category: "Investing Tax",
    level: "Advanced",
    readMinutes: 4,
    icon: "TrendingUp",
    overview: "When you sell an asset (shares, mutual funds, gold, property) for more than you bought it, the profit is a Capital Gain. Holding longer qualifies for Long-Term Capital Gains (LTCG) rules; selling sooner triggers Short-Term (STCG).",
    whyItMatters: "Understanding holding periods stops accidental extra taxes when selling a couple of weeks too early.",
    example: "Selling an equity mutual fund after 11 months vs 13 months shifts the gain from STCG to LTCG rules (generally taxed lower, plus annual LTCG exemption limits apply\u2014check current Budget rates).",
    steps: [
      "Track buy date, buy price, sell date, and sell price for every asset sale.",
      "Capital losses can be set off and carried forward ONLY if you file ITR on time.",
      "Check current-year equity, debt, and property rates directly on incometax.gov.in."
    ],
    mistakes: [
      "Forgetting that switching from Regular to Direct mutual fund counts as a sale/redemption for tax!",
      "Not keeping property renovation/stamp-duty receipts that reduce taxable gain."
    ],
    safetyTip: "Consult a qualified Chartered Accountant (CA) before selling high-value real estate or inherited assets.",
    keyTakeaways: [
      "STCG vs LTCG depends on asset type and holding period.",
      "Switching funds counts as selling for capital-gains tax.",
      "File ITR before the due date to carry forward capital losses."
    ],
    references: [incometax, sebi2]
  },
  {
    id: "gst-basics-small-business",
    number: 78,
    moduleId: "taxes-compliance",
    title: "GST Basics for Shop Owners & Freelancers",
    summary: "Registration thresholds, invoices, GSTIN verification, and Composition Scheme.",
    category: "Business Tax",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Store",
    overview: "GST (Goods and Services Tax) is a single indirect tax replacing multiple state/central taxes. Small businesses and freelancers need GST registration once turnover crosses statutory thresholds (different for goods, services, and inter-state supply).",
    whyItMatters: "Understanding Input Tax Credit (ITC), proper invoicing, and filing deadlines keeps small businesses compliant and penalty-free.",
    example: 'Before paying a "GST-added" bill at a shop, verify the 15-character GSTIN is printed cleanly\u2014customers can check active status on gst.gov.in.',
    steps: [
      "Track annual turnover carefully to know when GST registration becomes mandatory.",
      "Keep clear purchase and sales invoices to claim Input Tax Credit (if regular scheme).",
      "Consider the simplified Composition Scheme if eligible as a small local seller.",
      "Verify official GST filing deadlines on gst.gov.in."
    ],
    mistakes: [
      "Charging GST on customer bills without holding a valid GSTIN (illegal).",
      "Collecting GST from customers and spending it as personal profit instead of remitting it."
    ],
    safetyTip: "Never share your GST portal OTP or DSC token casually; verify filings monthly even if using an accountant.",
    keyTakeaways: [
      "Verify threshold rules for goods vs services vs online sales.",
      "GST collected belongs to the government, not your business profit.",
      "Double-check monthly GSTR filings even when hiring help."
    ],
    references: [gst]
  },
  // MODULE 9: FRAUD SAFETY & CONSUMER RIGHTS (79–87)
  {
    id: "phishing-smishing-vishing",
    number: 79,
    moduleId: "fraud-safety",
    title: "Spotting Phishing SMS, Fake Links & Caller Scams",
    summary: "Recognize urgency, lookalike domains, and impersonated bank/govt phone calls.",
    category: "Scam Defense",
    level: "Beginner",
    readMinutes: 4,
    icon: "MailWarning",
    overview: 'Phishing uses fake emails, SMS ("smishing"), or voice calls ("vishing") pretending to be your bank, electricity board, courier, or police to steal logins, card numbers, or OTPs.',
    whyItMatters: "Nearly all online banking fraud starts with a crafted urgent message\u2014not a broken bank computer.",
    example: 'An SMS reads: "Dear user, your SBI KYC expires today, click bit.ly/sbi-kyc3 to avoid block." Official bank SMS never uses random short links or threatens 2-hour freezes.',
    steps: [
      'Freeze for 10 seconds whenever a message creates panic ("URGENT! BLOCKED TODAY!").',
      "Never click links inside SMS/WhatsApp\u2014open your official bank app directly instead.",
      'Check exact sender domain (e.g., fake "hdffcbank-alert.in" vs official bank site).',
      "Hang up and call the official helpline printed on the back of your card."
    ],
    mistakes: [
      "Calling customer-care numbers sent inside a suspicious text message.",
      "Trusting caller ID names (scammers easily spoof official bank names)."
    ],
    safetyTip: "When in doubt, pause and verify with a trusted family member before acting.",
    keyTakeaways: [
      "Panic + urgency + unknown link = phishing until proven otherwise.",
      "Always navigate directly to official apps or websites.",
      "Caller ID can be faked\u2014hang up and call back independently."
    ],
    references: [cybercrime, rbi2]
  },
  {
    id: "otp-pin-cvv-golden-rule",
    number: 80,
    moduleId: "fraud-safety",
    title: "OTP, UPI PIN & CVV: The Zero-Sharing Rule",
    summary: "The single unbreakable boundary that stops 90% of direct account theft.",
    category: "Core Safety",
    level: "Beginner",
    readMinutes: 3,
    icon: "KeyRound",
    overview: "Your OTP (One-Time Password), UPI PIN, ATM PIN, net-banking password, and card CVV are the digital keys to your bank vault. No genuine bank, police officer, RBI staff, or refund desk will ever ask for them.",
    whyItMatters: "Even sophisticated scammers fail if you never reveal these secret codes or approve unexpected PIN prompts.",
    example: 'A caller claims "We are sending an OTP to cancel an accidental insurance charge." Reading that OTP actually completes a purchase from your card!',
    steps: [
      'Memorize this line: "I never share OTPs, PINs, or CVV over call, SMS, or WhatsApp."',
      "Read the EXACT text of every OTP SMS (notice amount, merchant name, and purpose).",
      'Hang up immediately if anyone asks to verify a "cancellation OTP".'
    ],
    mistakes: [
      'Sharing an OTP thinking it is required to "stop" or "refund" a charge.',
      "Keeping screenshots of PAN, Aadhaar, and debit card front/back in a shared album."
    ],
    safetyTip: "Legitimate staff never punish you for refusing to share an OTP\u2014only scammers get angry.",
    keyTakeaways: [
      "OTPs authorize payments OUT; they never block fraud or unlock refunds.",
      "Never share PIN, CVV, OTP, or banking passwords with anyone.",
      "Read the merchant & amount line inside every OTP message."
    ],
    references: [rbi2, cybercrime]
  },
  {
    id: "screen-sharing-remote-app-scams",
    number: 81,
    moduleId: "fraud-safety",
    title: "Screen-Sharing & Remote-Access App Scams",
    summary: "Why fake support callers tell you to install AnyDesk, TeamViewer, or APKs.",
    category: "Device Safety",
    level: "Beginner",
    readMinutes: 4,
    icon: "MonitorOff",
    overview: "Scammers pretending to solve courier, electricity, or KYC issues ask you to download a remote-control app (or an .apk file on WhatsApp). Once installed, they watch your screen, read your OTPs, and operate your banking apps live.",
    whyItMatters: "Remote apps hand full control of your phone to a stranger sitting hundreds of kilometres away.",
    example: 'While "helping" claim a \u20B9400 refund, the caller watches the victim type their UPI PIN via screen-sharing and immediately drains \u20B945,000.',
    steps: [
      "Never install any APK file sent over WhatsApp, Telegram, or SMS.",
      "Never allow screen-sharing on WhatsApp or Zoom while opening a bank or UPI app.",
      'Turn off "Install from Unknown Sources" in Android settings.',
      "If already installed, switch off mobile data/Wi-Fi immediately, uninstall, and call your bank."
    ],
    mistakes: [
      'Installing unknown "Support.apk" or "ElectricityUpdate.apk" files outside official stores.',
      "Keeping remote-access apps sitting permanently on a phone with banking apps."
    ],
    safetyTip: "No genuine bank, UPI provider, or government office requires remote screen access.",
    keyTakeaways: [
      "Disconnect internet immediately if you accidentally install a suspicious APK.",
      "Disable unknown-source app installations.",
      "Keep banking apps strictly private during video/screen calls."
    ],
    references: [cybercrime, rbi2]
  },
  {
    id: "job-task-and-parcel-scams",
    number: 82,
    moduleId: "fraud-safety",
    title: 'Part-Time Job, Task & "Digital Arrest" Scams',
    summary: "Spot paid-review task traps, fake customs parcels, and video-call intimidation.",
    category: "New Scams",
    level: "Beginner",
    readMinutes: 4,
    icon: "UserX",
    overview: 'Modern scams prey on ambition and fear: "Task scams" pay \u20B9150 to like YouTube videos then demand \u20B950,000 deposits to unlock earnings. "Digital arrest" calls impersonate police/customs on video claiming an illegal parcel is in your name.',
    whyItMatters: 'Even educated professionals fall for "digital arrest" intimidation because scammers isolate victims on hours-long video calls.',
    example: 'A caller in a fake police uniform demands you stay on Skype and transfer money to a "safe RBI verification account." Real Indian police and courts NEVER arrest over video or demand money transfers!',
    steps: [
      'Legitimate jobs NEVER ask candidates to deposit money to "unlock salaries or tasks".',
      'Indian law has NO concept of "Digital Arrest" over Skype/WhatsApp video calls.',
      "If intimidated, disconnect the call immediately and speak to a family member or local police station.",
      "Verify any suspicious legal claim independently."
    ],
    mistakes: [
      'Paying small deposits after receiving an initial \u20B9150 "bait" reward.',
      "Staying isolated on a video call obeying orders not to tell your family."
    ],
    safetyTip: 'No government officer, court, or RBI account ever accepts "verification transfers" to prove innocence.',
    keyTakeaways: [
      "Never pay money to get a job or unlock task earnings.",
      '"Digital Arrest" is 100% fake\u2014disconnect immediately.',
      "Tell a trusted person immediately whenever pressured to stay secret."
    ],
    references: [cybercrime, rbi2]
  },
  {
    id: "ponzi-mlm-fake-schemes",
    number: 83,
    moduleId: "fraud-safety",
    title: "Ponzi, Chit Scams & Unregulated Schemes",
    summary: "Check SEBI, RBI Sachet, and why recruiting friends is a massive warning flag.",
    category: "Investment Fraud",
    level: "Intermediate",
    readMinutes: 4,
    icon: "AlertOctagon",
    overview: 'Ponzi schemes pay early investors using money collected from new recruits\u2014until recruitment slows and the scheme collapses, wiping out everyone\u2019s savings. Unregistered deposit and MLM schemes frequently hide behind fake crypto or "AI bot" branding.',
    whyItMatters: 'Families lose life savings and damage close friendships when pressured into "invite 5 friends" investment groups.',
    example: "A local scheme pays 8% every month for 5 months so everyone tells relatives\u2014then vanishes overnight on Month 6 with crores stolen.",
    steps: [
      "Check whether the deposit/investment entity is registered with RBI, SEBI, IRDAI, or state chit registrars.",
      "Watch out for big commissions tied mainly to recruiting new members rather than real products.",
      "Report suspicious schemes anonymously on RBI\u2019s Sachet portal (sachet.rbi.org.in)."
    ],
    mistakes: [
      "Trusting a scheme solely because a respected neighbour or relative joined early.",
      "Reinvesting principal and profits back into an unverified scheme."
    ],
    safetyTip: "Real wealth products do not require recruiting friends and family to generate your return.",
    keyTakeaways: [
      "Early payouts are funded by new victims\u2014not real profits.",
      "Check regulatory licenses independently before investing.",
      "Report suspected collective scams to RBI Sachet."
    ],
    references: [sachet2, sebi2]
  },
  {
    id: "sim-swap-device-hygiene",
    number: 84,
    moduleId: "fraud-safety",
    title: "SIM Swap, Lost Phone & Digital Hygiene",
    summary: "Steps to lock down your banking if your phone is stolen or signal vanishes suddenly.",
    category: "Device Safety",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Smartphone",
    overview: "In a SIM swap attack, scammers obtain a duplicate SIM of your mobile number to hijack bank OTPs. If your phone loses network completely for hours unexpectedly\u2014or gets stolen\u2014act immediately.",
    whyItMatters: "Quick action in the first 30 minutes keeps both your bank accounts and identity documents locked down.",
    example: "After dropping his phone on a bus, Vikram borrows a friend\u2019s phone to call his bank helpline to freeze UPI/cards, blocks his SIM via telecom provider, and logs a CEIR lost-device request.",
    steps: [
      "Use a SIM PIN lock and strong phone passcode + biometric lock.",
      'Enable "Find My Device" / "Find My iPhone" in advance.',
      "If signal drops mysteriously for hours, call your telecom provider immediately from another phone.",
      "Block lost phones on the government\u2019s CEIR portal (ceir.gov.in)."
    ],
    mistakes: [
      'Saving passwords in plain unencrypted Notes or WhatsApp "Message Yourself".',
      "Waiting until the next morning to report a stolen phone linked to UPI."
    ],
    safetyTip: "Never share photos of your SIM card serial number or telecom KYC codes with unknown callers.",
    keyTakeaways: [
      'Sudden unexplained "No Signal" can warn of an unauthorized SIM swap.',
      "Act fast: freeze bank/UPI \u2192 block SIM \u2192 report on CEIR.",
      "Keep separate passwords across email and banking apps."
    ],
    references: [cybercrime, rbi2]
  },
  {
    id: "social-media-impersonation",
    number: 85,
    moduleId: "fraud-safety",
    title: "Social Media Impersonation & Fake Charity Appeals",
    summary: "Verify cloned friend accounts, deepfake videos, and urgent medical requests.",
    category: "Online Safety",
    level: "Beginner",
    readMinutes: 3,
    icon: "Users",
    overview: 'Scammers clone a friend or relative\u2019s profile picture and message "Emergency! Send \u20B98,000 via UPI right now, I\u2019ll return tonight." They also circulate AI deepfake videos pretending public figures endorse shady apps.',
    whyItMatters: "Good intentions make kind, helpful people prime targets for urgent impersonation messages.",
    example: "When Neha receives a frantic WhatsApp message from a new number using her cousin\u2019s photo asking for \u20B910,000, she calls her cousin\u2019s OLD saved number directly\u2014discovering it was a scammer!",
    steps: [
      "ALWAYS verify urgent money requests via a live voice call to the person\u2019s known old number.",
      "Keep social-media profiles private and lock down who can view your friend list.",
      "Donate to charities only via verified official websites, never forwarded WhatsApp QR codes."
    ],
    mistakes: [
      "Sending money quickly out of awkwardness without making a 30-second verification call.",
      "Oversharing travel dates, ATM cards, or home addresses publicly."
    ],
    safetyTip: "Turn on Two-Step Verification PIN inside WhatsApp Settings \u2192 Account.",
    keyTakeaways: [
      "Always call the saved original number before sending urgent help.",
      "Enable WhatsApp 2-Step Verification to stop account takeover.",
      "Be skeptical of viral celebrity investment videos."
    ],
    references: [cybercrime]
  },
  {
    id: "reporting-cyber-fraud-1930",
    number: 86,
    moduleId: "fraud-safety",
    title: "What to Do Immediately After a Fraud (Helpline 1930)",
    summary: "The Golden Hour checklist to freeze stolen money and report officially.",
    category: "Emergency",
    level: "Beginner",
    readMinutes: 4,
    icon: "PhoneCall",
    overview: 'If money leaves your account due to fraud, speed matters enormously. The first 1\u20132 hours ("Golden Hour") give cyber police the best chance to freeze funds before scammers withdraw them across mule accounts.',
    whyItMatters: "Rapid reporting to your bank and helpline 1930 limits your financial liability under RBI\u2019s zero-liability framework and preserves recovery chances.",
    example: "Within 12 minutes of realizing a \u20B918,000 phishing debit, Amit calls 1930, lodges the complaint on cybercrime.gov.in with the UTR ID, and freezes his bank app\u2014halting the money in a linked wallet.",
    steps: [
      "Call National Cyber Crime Helpline 1930 immediately AND report at cybercrime.gov.in.",
      "Call your bank\u2019s official 24\xD77 helpline to block cards, UPI, and net banking.",
      "Save all evidence: screenshots, caller numbers, SMS, UTR/RRN transaction IDs, URLs.",
      "Obtain a written complaint/acknowledgement number from both bank and cyber portal."
    ],
    mistakes: [
      "Deleting chat messages or call logs out of embarrassment.",
      'Paying a fake "recovery hacker" on Instagram promising to bring stolen money back.'
    ],
    safetyTip: 'Zero-fee official recovery only runs via 1930, cybercrime.gov.in, your bank, and RBI CMS\u2014anyone charging "recovery fees" is a second scam.',
    keyTakeaways: [
      "Act inside the Golden Hour: dial 1930 + report cybercrime.gov.in.",
      "Keep every screenshot, SMS, and UTR reference number.",
      'Avoid "recovery agent" scams targeting recent fraud victims.'
    ],
    references: [cybercrime, rbi2]
  },
  {
    id: "rbi-ombudsman-consumer-rights",
    number: 87,
    moduleId: "fraud-safety",
    title: "Consumer Rights & RBI Integrated Ombudsman",
    summary: "How to escalate unfair bank fees, failed refunds, or poor service for free.",
    category: "Consumer Rights",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Scale",
    overview: 'Under RBI\u2019s Integrated Ombudsman Scheme ("One Nation, One Ombudsman"), customers of banks, NBFCs, and digital payment providers can file free complaints online if a provider fails to resolve an issue within 30 days.',
    whyItMatters: "Gives ordinary customers real legal leverage against silent branches, wrong penalties, or delayed refunds without hiring a lawyer.",
    example: "When a bank refuses to reverse \u20B92,400 in wrongly applied minimum-balance fees despite two written complaints, Sohan submits his complaint free at cms.rbi.org.in and receives a full refund.",
    steps: [
      "First complain in writing to the bank/app and keep the ticket number.",
      "Wait 30 days (or earlier if they reject in writing).",
      "File free online at cms.rbi.org.in or call RBI Contact Centre 14448.",
      "Attach screenshots, statement PDF, and prior bank email replies."
    ],
    mistakes: [
      "Skipping the first written complaint to the bank (Ombudsman requires trying the bank first).",
      'Giving up just because a branch manager verbally says "nothing can be done".'
    ],
    safetyTip: "Filing with the RBI Integrated Ombudsman is 100% free\u2014beware paid middlemen.",
    keyTakeaways: [
      "You have strong written rights against unauthorized fees and delayed refunds.",
      "Always build a calm written email trail first.",
      "cms.rbi.org.in handles bank, NBFC, and payment-app grievances free."
    ],
    references: [cms2, rbi2]
  },
  // MODULE 10: BUSINESS, RETIREMENT & LIFE PLANNING (88–95)
  {
    id: "small-business-cashflow",
    number: 88,
    moduleId: "business-retirement",
    title: "Separating Personal & Small-Business Finances",
    summary: "Give yourself a fixed owner salary and keep business books clean and profitable.",
    category: "Small Business",
    level: "Beginner",
    readMinutes: 4,
    icon: "Store",
    overview: "Many shop owners and freelancers keep all revenue and family groceries inside one bank account. That hides whether the business is actually making profit\u2014or quietly surviving off personal savings.",
    whyItMatters: "Clean separation unlocks easier bank loans, smooth tax filing, and real stress-free clarity at home.",
    example: "Prakash opens a dedicated current/business account for his hardware shop, records daily sales vs supplier costs, and pays himself a steady \u20B925,000/month salary into his family account.",
    steps: [
      "Open a dedicated bank account and QR code solely for business receipts.",
      "Track three numbers weekly: Cash In, Supplier/Operating Costs Out, and Pending Receivables.",
      "Pay yourself a predictable monthly owner draw instead of dipping randomly into the till.",
      "Keep 2\u20133 months of operating costs reserved inside a business buffer."
    ],
    mistakes: [
      "Confusing high daily revenue (turnover) with actual take-home profit.",
      'Extending unlimited informal credit ("udhaar") to friends without written tracking.'
    ],
    safetyTip: "Verify customer UPI payments via your own shop soundbox or bank SMS\u2014not just screenshots.",
    keyTakeaways: [
      "One business account + one personal account = instant clarity.",
      "Revenue \u2260 Profit; track true margins after rent, stock, and labor.",
      "Write down every credit sale with clear repayment dates."
    ],
    references: [gst, rbi2]
  },
  {
    id: "government-schemes-msme",
    number: 89,
    moduleId: "business-retirement",
    title: "MSME Udyam Registration & Business Schemes",
    summary: "Benefits of free Udyam registration, MUDRA loans, and working-capital basics.",
    category: "Small Business",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Briefcase",
    overview: "Small shops, artisans, tailors, clinics, and service providers can register free on the official Udyam portal to qualify as MSMEs\u2014opening access to formal bank working-capital loans, MUDRA support, and government tender preferences.",
    whyItMatters: "Formal credit from banks costs far less than local moneylenders charging 2%\u20135% per MONTH (24%\u201360% per year!).",
    example: "A tailoring unit replaces a 36%/year private loan with a formal bank MUDRA loan after maintaining 12 months of clean bank statements and free Udyam registration.",
    steps: [
      "Register free on the official udyamregistration.gov.in portal (beware paid lookalike sites!).",
      "Maintain clean digital sales receipts in your bank account to build creditworthiness.",
      "Compare working-capital loans against realistic monthly profit coverage."
    ],
    mistakes: [
      "Paying \u20B92,000\u2013\u20B95,000 fees to fake third-party websites pretending to sell Udyam certificates.",
      "Borrowing short-term working capital to buy long-term personal assets."
    ],
    safetyTip: "Udyam registration is completely free on the .gov.in portal.",
    keyTakeaways: [
      "Formal digital records replace informal collateral for small loans.",
      "Udyam registration is free\u2014check the .gov.in domain always.",
      "Avoid informal 3%\u20135%/month moneylenders whenever bank credit is available."
    ],
    references: [rbi2, gst]
  },
  {
    id: "retirement-corpus-planning",
    number: 90,
    moduleId: "business-retirement",
    title: "Calculating Your Retirement Corpus",
    summary: "Estimate how much you truly need considering inflation, longevity, and healthcare.",
    category: "Retirement",
    level: "Intermediate",
    readMinutes: 5,
    icon: "Sunset",
    overview: "Retirement is the one big life goal you cannot take a loan for. A practical starting formula estimates 25\u201330\xD7 your expected inflation-adjusted annual expenses at retirement age.",
    whyItMatters: "With rising life expectancy, retirement often lasts 25\u201330 years\u2014requiring income that continues beating inflation even after salaries stop.",
    example: "If a household spends \u20B940,000/month (\u20B94.8L/yr) today, at 6% inflation over 25 years that same lifestyle costs ~\u20B91.72 lakh/month (~\u20B920.6L/yr). Starting early dramatically lowers monthly saving pressure.",
    steps: [
      "Calculate today\u2019s core monthly expenses (excluding temporary kids\u2019 school/EMI items).",
      "Inflate that number to your expected retirement age using the Inflation Calculator.",
      "Multiply yearly inflated expenses by 25\u201330 as a ballpark target corpus.",
      "Start early with EPF, PPF, NPS, and diversified equity funds\u2014increase every raise."
    ],
    formula: "Ballpark Retirement Corpus \u2248 25 to 30 \xD7 Inflation-Adjusted Annual Expenses",
    mistakes: [
      "Planning retirement using today\u2019s grocery costs instead of future inflated costs.",
      "Raiding your EPF or retirement corpus every time you switch jobs."
    ],
    safetyTip: 'Never trust strangers pitching guaranteed 15% monthly "senior citizen pension plans".',
    keyTakeaways: [
      "You can borrow for education or a house, never for retirement.",
      "Transfer EPF between jobs instead of withdrawing early.",
      "Healthcare inflation requires a dedicated medical buffer/policy."
    ],
    references: [pfrda, ncfe2],
    relatedCalculatorId: "inflation"
  },
  {
    id: "epf-vpf-nps-comparison",
    number: 91,
    moduleId: "business-retirement",
    title: "EPF, VPF, NPS & Atal Pension Yojana (APY)",
    summary: "Compare India\u2019s core retirement pillars for salaried, self-employed, and unorganized earners.",
    category: "Retirement",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Landmark",
    overview: "EPF/VPF serves salaried workers with steady employer matching and government-declared annual rates. NPS (National Pension System, regulated by PFRDA) mixes equity, corporate bonds, and govt bonds at ultra-low cost. APY targets low-income/unorganized workers.",
    whyItMatters: "Using India\u2019s regulated pension tools blends automatic discipline, low fees, and tax efficiency.",
    example: "A freelancer without employer EPF opens a Tier-1 NPS account + PPF to build a disciplined, low-cost retirement nest egg.",
    steps: [
      "Activate your EPFO UAN, check KYC, and add an e-Nominee online.",
      "Understand NPS lock-in till age 60 (60% lump sum + 40% annuity rules, check latest PFRDA updates).",
      "Compare APY guaranteed monthly pension tiers for eligible non-taxpayers aged 18\u201340."
    ],
    mistakes: [
      "Forgetting old EPF accounts left behind at previous employers.",
      "Choosing NPS solely for a tiny tax break without understanding lock-in rules."
    ],
    safetyTip: "Verify NPS and APY balances strictly through official CRA / NSDL / PFRDA portals.",
    keyTakeaways: [
      "EPF = employer-matched salaried foundation; merge accounts when changing jobs.",
      "NPS = ultra-low-cost market-linked retirement growth.",
      "APY = simple pension foundation for informal/gig workers."
    ],
    references: [pfrda, ncfe2]
  },
  {
    id: "planning-major-life-milestones",
    number: 92,
    moduleId: "business-retirement",
    title: "Planning Major Milestones (Marriage, Education, Home)",
    summary: "Balance multiple competing dreams without sacrificing retirement or health cover.",
    category: "Life Events",
    level: "Intermediate",
    readMinutes: 4,
    icon: "Milestone",
    overview: "Real life brings overlapping goals: buying a scooter, funding a wedding, raising children, buying a home, and caring for parents. Prioritizing prevents draining long-term security for one big celebration.",
    whyItMatters: "Overspending on a 2-day wedding often traps young couples in 5 years of EMIs right as household costs grow.",
    example: "The Rao family funds three parallel buckets: \u20B915k/mo retirement (untouchable), \u20B98k/mo child education SIP, and \u20B94k/mo short-term travel/festival RD.",
    steps: [
      "Rank goals in strict priority order: Emergency/Insurance \u2192 High-interest debt \u2192 Retirement \u2192 Children/Home \u2192 Lifestyle.",
      "Assign a separate bucket/fund to each goal so progress stays measurable.",
      "Keep wedding and celebration budgets strictly debt-free."
    ],
    mistakes: [
      "Funding a wedding or luxury vacation with personal loans.",
      "Draining your entire retirement fund for a child\u2019s overseas degree without exploring scholarships/education loans."
    ],
    safetyTip: "Put your own financial oxygen mask on first\u2014an independent retirement is the greatest gift to your children.",
    keyTakeaways: [
      "Assign separate buckets to parallel life goals.",
      "Keep celebrations debt-free.",
      "Never sacrifice retirement security entirely for short-term status."
    ],
    references: [ncfe2],
    relatedCalculatorId: "net-worth"
  },
  {
    id: "tracking-net-worth",
    number: 93,
    moduleId: "business-retirement",
    title: "Tracking Your Net Worth & Financial Health",
    summary: "Assets minus Liabilities: the single clearest scorecard of real financial progress.",
    category: "Progress",
    level: "Beginner",
    readMinutes: 3,
    icon: "LineChart",
    overview: "High salary alone doesn\u2019t build freedom\u2014Net Worth does. Net Worth = Everything You Own (cash, FDs, PF, investments, gold, property) MINUS Everything You Owe (home loan, car loan, personal loans, credit-card balances).",
    whyItMatters: "Checking net worth once or twice a year cuts through noise and reveals whether you are genuinely moving forward.",
    example: "If assets total \u20B914 lakh and remaining loans total \u20B96 lakh, Net Worth is \u20B98 lakh. Paying down \u20B92 lakh of debt raises Net Worth just as much as saving \u20B92 lakh!",
    steps: [
      "Update a simple Assets vs Liabilities list every 6 months (April & October).",
      "Track liquid Net Worth (excluding home you live in) too for realistic freedom planning.",
      "Celebrate steady upward trends\u2014even small debt reductions count!"
    ],
    formula: "Net Worth = Total Assets \u2212 Total Liabilities",
    mistakes: [
      "Confusing luxury lifestyle spending or a financed car with real wealth.",
      "Obsessing over net worth weekly when long-term assets naturally fluctuate."
    ],
    safetyTip: "Keep net-worth spreadsheets private and password-protected offline.",
    keyTakeaways: [
      "Net Worth measures real financial ownership, not income.",
      "Reducing debt increases Net Worth rupee-for-rupee.",
      "Review calmly every 6 months using our Net Worth Calculator."
    ],
    references: [ncfe2],
    relatedCalculatorId: "net-worth"
  },
  {
    id: "wills-and-estate-hygiene",
    number: 94,
    moduleId: "business-retirement",
    title: "Wills, Nominees & Family Document Checklist",
    summary: "Ensure your assets reach loved ones smoothly without legal disputes or unclaimed accounts.",
    category: "Legacy",
    level: "Intermediate",
    readMinutes: 4,
    icon: "FileSignature",
    overview: "A Will is a simple written declaration stating who legally inherits your assets. Combined with updated nominees on every bank, PF, insurance, and demat account, it protects loved ones from painful court delays.",
    whyItMatters: "Without a Will, succession defaults to complex personal laws that may not reflect your family\u2019s actual wishes.",
    example: "A clean 1-page Will signed by two independent witnesses (non-beneficiaries) plus an indexed folder of account numbers, insurer contacts, and lawyer info spares families immense grief.",
    steps: [
      "List all assets: bank accounts, FDs, PF/PPF, mutual funds, stocks, property, gold, loans, insurance.",
      "Ensure EVERY single account lists an up-to-date nominee.",
      "Draft a clear plain-language Will (register optionally at sub-registrar for extra strength).",
      "Tell your spouse or executor exactly where the sealed family folder lives."
    ],
    mistakes: [
      "Thinking a Will is only for billionaires or people over 70.",
      "Assuming a nominee automatically overrides legal heirs under Indian law."
    ],
    safetyTip: "Never include plain-text banking passwords or UPI PINs inside your Will or public file.",
    keyTakeaways: [
      "A Will decides legal ownership; a nominee enables quick temporary payout.",
      "Two independent adult witnesses validate a simple Will.",
      "Review your family binder and nominees every 2 years."
    ],
    references: [ncfe2, rbi2]
  },
  {
    id: "lifelong-financial-habits",
    number: 95,
    moduleId: "business-retirement",
    title: "Your Annual Money Review & Lifelong Habits",
    summary: "One calm 60-minute yearly ritual that keeps savings, protection, and goals aligned.",
    category: "Mastery",
    level: "Beginner",
    readMinutes: 3,
    icon: "Award",
    overview: "Financial confidence isn\u2019t built by memorizing complex charts\u2014it comes from small, repeatable habits reviewed calmly once a year: spend less than you earn, protect against shocks, stay out of bad debt, and invest patiently.",
    whyItMatters: "An annual 1-hour review keeps insurance adequate, tax regime optimal, subscriptions lean, and savings rising with your income.",
    example: "Every April, Divya completes her 6-point checklist: update Net Worth, increase SIP by 10%, audit AutoPay mandates, verify nominees, compare tax regime, and check health cover limit.",
    steps: [
      "Set a recurring calendar invite once a year (e.g., first weekend of April).",
      "Check Emergency Fund = 3\u20136 months of current expenses.",
      "Review Insurance cover, credit report (free annually), and active mandates.",
      "Step up savings and rebalance goals calmly\u2014then enjoy the rest of the year!"
    ],
    mistakes: [
      "Checking investment prices every hour and reacting emotionally to headlines.",
      "Never adjusting insurance or emergency buffers as family responsibilities grow."
    ],
    safetyTip: "Re-take PocketSaathi\u2019s assessment every 6 months to measure your real progress across all 10 modules.",
    keyTakeaways: [
      "Simple consistent routines outperform stressful perfectionism.",
      "A single 60-minute annual check-in keeps your whole plan healthy.",
      "Keep learning, verify official sources, and protect your family first."
    ],
    references: [ncfe2, rbi2, sebi2],
    relatedCalculatorId: "net-worth"
  }
];

// src/data/features.ts
var FEATURES = [...FEATURES_PART_1, ...FEATURES_PART_2];

// src/data/calculators.ts
var CALCULATORS = [
  {
    id: "budget",
    title: "Monthly Budget Planner (50/30/20)",
    shortTitle: "Monthly Budget",
    description: "Split take-home income into Needs, Wants, and Savings with instant health checks.",
    formulaLabel: "Needs 50% + Wants 30% + Savings 20% = 100%",
    formulaNote: "Adjustable sliders let you adapt the ratio for high-rent metros or student stipends.",
    category: "Planning",
    icon: "PieChart"
  },
  {
    id: "savings-goal",
    title: "Savings Goal Calculator",
    shortTitle: "Savings Goal",
    description: "Find out how much to save each month to hit a target amount by your chosen deadline.",
    formulaLabel: "PMT = Target \xD7 r \xF7 [((1 + r)^n) \u2212 1]",
    formulaNote: "Accounts for existing savings and expected annual return (set 0% for pure cash saving).",
    category: "Planning",
    icon: "Target"
  },
  {
    id: "simple-interest",
    title: "Simple Interest Calculator",
    shortTitle: "Simple Interest",
    description: "Calculate exact interest and maturity amount for straight-line loans or deposits.",
    formulaLabel: "SI = (P \xD7 R \xD7 T) \xF7 100",
    formulaNote: "Where P is principal, R is annual rate (%), and T is tenure in years.",
    category: "Growth",
    icon: "Percent"
  },
  {
    id: "compound-interest",
    title: "Compound Interest Calculator",
    shortTitle: "Compound Interest",
    description: "Visualize how returns earn returns across monthly, quarterly, or yearly compounding.",
    formulaLabel: "A = P \xD7 (1 + r/n)^(n \xD7 t)",
    formulaNote: "Compounding frequency (n): 1 yearly, 4 quarterly (common for Indian FDs), 12 monthly.",
    category: "Growth",
    icon: "TrendingUp"
  },
  {
    id: "sip",
    title: "SIP Growth Calculator",
    shortTitle: "SIP Calculator",
    description: "Project long-term mutual fund SIP wealth with optional annual Step-Up percentage.",
    formulaLabel: "FV = P \xD7 [((1+i)^n \u2212 1) \xF7 i] \xD7 (1+i)",
    formulaNote: "Illustrative projection only. Mutual fund returns fluctuate and are not guaranteed.",
    category: "Growth",
    icon: "BarChart3"
  },
  {
    id: "emi",
    title: "Loan EMI Calculator",
    shortTitle: "EMI Calculator",
    description: "See monthly EMI, total interest paid, and principal-vs-interest split over loan tenure.",
    formulaLabel: "EMI = [P \xD7 r \xD7 (1+r)^n] \xF7 [(1+r)^n \u2212 1]",
    formulaNote: "Use this to compare tenures and see how small extra payments save lakhs.",
    category: "Loans & Tax",
    icon: "Calculator"
  },
  {
    id: "loan-eligibility",
    title: "Loan Eligibility Calculator",
    shortTitle: "Loan Eligibility",
    description: "Estimate the maximum safe loan amount banks may approve based on income and existing EMIs.",
    formulaLabel: "Max EMI = (Monthly Income \xD7 FOIR%) \u2212 Existing EMIs",
    formulaNote: "Most Indian lenders keep total EMIs under 40%\u201350% of net monthly income.",
    category: "Loans & Tax",
    icon: "ShieldCheck"
  },
  {
    id: "fd",
    title: "Fixed Deposit (FD) Calculator",
    shortTitle: "FD Calculator",
    description: "Calculate guaranteed-style bank FD maturity and interest using quarterly compounding.",
    formulaLabel: "A = P \xD7 (1 + r/4)^(4 \xD7 t)",
    formulaNote: "Indian bank FDs typically compound quarterly. Verify live bank rates before booking.",
    category: "Deposits & Retirement",
    icon: "Landmark"
  },
  {
    id: "rd",
    title: "Recurring Deposit (RD) Calculator",
    shortTitle: "RD Calculator",
    description: "Project disciplined monthly savings maturity across bank or Post Office RDs.",
    formulaLabel: "Sum of monthly deposits compounded quarterly",
    formulaNote: "Great for building emergency funds or short-term goals safely with fixed monthly deposits.",
    category: "Deposits & Retirement",
    icon: "PiggyBank"
  },
  {
    id: "ppf",
    title: "PPF Calculator (15-Year+)",
    shortTitle: "PPF Calculator",
    description: "Estimate long-term tax-efficient Public Provident Fund growth (up to \u20B91.5L/year).",
    formulaLabel: "Annual deposit compounded yearly (15-yr base)",
    formulaNote: "PPF interest rate is notified quarterly by the Government of India. Verify on official portals.",
    category: "Deposits & Retirement",
    icon: "Shield"
  },
  {
    id: "retirement",
    title: "Retirement Corpus Calculator",
    shortTitle: "Retirement",
    description: "Find how much corpus you need at retirement after inflation and the monthly SIP to reach it.",
    formulaLabel: "Future Expense = Today \xD7 (1 + inflation)^years",
    formulaNote: "Illustrative planning tool using a conservative post-retirement real return assumption (~1.5%).",
    category: "Deposits & Retirement",
    icon: "Compass"
  },
  {
    id: "tax",
    title: "Income Tax Comparator (New vs Old)",
    shortTitle: "Tax Calculator",
    description: "Compare rough annual income tax under illustrative New vs Old regime deductions.",
    formulaLabel: "Taxable Income = Gross \u2212 Eligible Deductions + 4% Cess",
    formulaNote: "Educational illustration only. Always verify current Union Budget slabs on incometax.gov.in.",
    category: "Loans & Tax",
    icon: "ReceiptText"
  },
  {
    id: "inflation",
    title: "Inflation & Future Cost Calculator",
    shortTitle: "Inflation",
    description: "Estimate what today\u2019s expenses or college fees will cost in future rupees.",
    formulaLabel: "Future Cost = Present Cost \xD7 (1 + r)^t",
    formulaNote: "General inflation averages ~5%\u20136%; healthcare and education often run 8%\u201310%.",
    category: "Planning",
    icon: "Flame"
  },
  {
    id: "currency",
    title: "Currency Converter (Illustrative Rates)",
    shortTitle: "Currency",
    description: "Compare rough educational conversions between INR, USD, EUR, GBP, AED, SGD, and JPY.",
    formulaLabel: "Converted = Amount \xD7 (Illustrative Rate)",
    formulaNote: "Illustrative offline educational rates only \u2014 NOT live forex market quotes.",
    category: "Planning",
    icon: "ArrowLeftRight"
  },
  {
    id: "salary",
    title: "Salary & Take-Home Pay Estimator",
    shortTitle: "Take-Home Pay",
    description: "Estimate monthly in-hand bank credit from annual CTC after PF, PT, and rough tax.",
    formulaLabel: "In-Hand \u2248 Gross \u2212 Employee PF \u2212 Prof. Tax \u2212 Income Tax",
    formulaNote: "Illustrative New-Regime estimate for budgeting. Check official incometax.gov.in for exact tax.",
    category: "Loans & Tax",
    icon: "Wallet"
  },
  {
    id: "net-worth",
    title: "Net Worth Calculator",
    shortTitle: "Net Worth",
    description: "Tally Assets (cash, FDs, PF, investments, gold, property) minus Liabilities (loans/cards).",
    formulaLabel: "Net Worth = Total Assets \u2212 Total Liabilities",
    formulaNote: "Check this calmly every 6 months to measure real financial progress.",
    category: "Planning",
    icon: "LineChart"
  }
];

// src/data/assessment.ts
var ASSESSMENT_QUESTIONS = [
  // MODULE 1: BANKING BASICS (5)
  {
    id: "a-bb-1",
    moduleId: "banking-basics",
    level: "Beginner",
    scenario: "Ramesh starts his first job earning \u20B916,000/month and wants no minimum-balance penalties.",
    question: "Which bank account type suits him best?",
    options: [
      "A high-balance private wealth savings account",
      "A Current Account meant for businesses",
      "A zero-balance Salary or BSBDA account",
      "A 5-year tax-saving Fixed Deposit"
    ],
    correctIndex: 2,
    explanation: "Salary accounts and BSBDA (Basic Savings Bank Deposit Accounts) carry zero minimum-balance requirements, protecting first-time earners from penalty fees."
  },
  {
    id: "a-bb-2",
    moduleId: "banking-basics",
    level: "Beginner",
    scenario: "Ananya receives a text message warning her bank account will freeze unless she updates KYC using a short link.",
    question: "What is the safest step?",
    options: [
      "Click the link quickly and enter her OTP",
      "Ignore the link and verify directly in her official bank app or branch",
      "Send Aadhaar photos to the sender on WhatsApp",
      "Install the helper APK sent by the caller"
    ],
    correctIndex: 1,
    explanation: "Banks never demand urgent KYC updates through SMS links, WhatsApp chats, or APK files. Always verify independently through the official branch or app."
  },
  {
    id: "a-bb-3",
    moduleId: "banking-basics",
    level: "Intermediate",
    question: "Under DICGC rules, how much deposit is insured if a scheduled Indian bank fails?",
    options: [
      "\u20B91 lakh per FD receipt",
      "\u20B95 lakh per depositor, per bank (principal + interest combined)",
      "\u20B910 lakh per savings account",
      "Unlimited amount for all deposits"
    ],
    correctIndex: 1,
    explanation: "DICGC insures all accounts held by a depositor in the same bank combined up to \u20B95 lakh, including both principal and accrued interest."
  },
  {
    id: "a-bb-4",
    moduleId: "banking-basics",
    level: "Beginner",
    question: 'In a bank passbook, what does "DR" stand for?',
    options: [
      "Deposit Received (money added)",
      "Debit (money deducted from your account)",
      "Direct Return (interest bonus)",
      "Delayed Reversal"
    ],
    correctIndex: 1,
    explanation: "DR (Debit) means money went out of your account; CR (Credit) means money entered your account."
  },
  {
    id: "a-bb-5",
    moduleId: "banking-basics",
    level: "Beginner",
    question: "What is the 5th character of EVERY valid 11-character Indian IFSC code?",
    options: [
      "The letter O",
      "The bank\u2019s state code",
      "Always the digit 0 (zero)",
      "The branch opening year"
    ],
    correctIndex: 2,
    explanation: "Every IFSC code has 4 bank letters, followed by the digit 0 (zero) reserved for future use, then 6 branch characters."
  },
  // MODULE 2: DIGITAL PAYMENTS & UPI (5)
  {
    id: "a-dp-1",
    moduleId: "digital-payments",
    level: "Beginner",
    scenario: 'A buyer on an online marketplace sends you a QR code on WhatsApp to "pay you \u20B95,000" for your old bicycle.',
    question: "What should you do?",
    options: [
      "Scan it and enter your UPI PIN to receive the money",
      "Decline\u2014you NEVER scan a QR code or enter UPI PIN to receive money",
      "Ask them to send \u20B910 first, then scan the QR code",
      "Share your debit card CVV instead"
    ],
    correctIndex: 1,
    explanation: "Scanning a QR code and entering your UPI PIN ONLY sends money out of your account\u2014never receives it."
  },
  {
    id: "a-dp-2",
    moduleId: "digital-payments",
    level: "Intermediate",
    question: "Which official bank transfer rail is specifically built for instant transfers of \u20B92 lakh and above?",
    options: ["UPI Lite", "RTGS", "IMPS micro-wallet", "Cheque drop-box"],
    correctIndex: 1,
    explanation: "RTGS (Real-Time Gross Settlement) handles real-time high-value bank transfers starting at \u20B92 lakh with no upper ceiling."
  },
  {
    id: "a-dp-3",
    moduleId: "digital-payments",
    level: "Beginner",
    question: "You cancelled an OTT app by uninstalling it from your phone. What happens to its UPI AutoPay mandate?",
    options: [
      "It cancels automatically within 1 hour",
      "It stays active until you revoke the mandate in your UPI/bank app",
      "NPCI deletes it after 7 days",
      "Your bank blocks the phone number"
    ],
    correctIndex: 1,
    explanation: "Uninstalling an app does NOT cancel a standing mandate. Always cancel AutoPay inside your UPI/bank app directly."
  },
  {
    id: "a-dp-4",
    moduleId: "digital-payments",
    level: "Intermediate",
    scenario: 'Money left your account during a UPI transfer, but the shop shows "Payment Failed".',
    question: "What is the right immediate action?",
    options: [
      "Search Google for a random UPI refund helpline number",
      "Install a screen-sharing app so a stranger can fix it",
      "Save the UTR number, wait briefly, and raise a dispute inside your official UPI app",
      "Close your bank account immediately"
    ],
    correctIndex: 2,
    explanation: "Failed UPI payments normally auto-reverse within T+1 working day. Always use official in-app dispute tools with your UTR reference."
  },
  {
    id: "a-dp-5",
    moduleId: "digital-payments",
    level: "Beginner",
    question: "What does RBI card tokenization do during online checkout?",
    options: [
      "Earns double interest on your savings account",
      "Replaces your real 16-digit card number with an encrypted merchant token",
      "Removes the need for OTP on all purchases",
      "Converts debit cards into credit cards"
    ],
    correctIndex: 1,
    explanation: "Tokenization keeps your actual card number off merchant servers, sharply reducing theft risk in data breaches."
  },
  // MODULE 3: SAVING & SMART BUDGETING (5)
  {
    id: "a-sb-1",
    moduleId: "saving-budgeting",
    level: "Beginner",
    question: "Under the 50/30/20 rule on a \u20B940,000 monthly take-home salary, how much goes to Savings & Debt Repayment?",
    options: ["\u20B94,000 (10%)", "\u20B98,000 (20%)", "\u20B912,000 (30%)", "\u20B920,000 (50%)"],
    correctIndex: 1,
    explanation: "50% (\u20B920,000) covers Needs, 30% (\u20B912,000) covers Wants, and 20% (\u20B98,000) funds Savings and extra debt repayment."
  },
  {
    id: "a-sb-2",
    moduleId: "saving-budgeting",
    level: "Beginner",
    question: "Where is the best place to keep a 3\u20136 month emergency fund?",
    options: [
      "In volatile small-cap stocks or crypto",
      "In a locked 5-year tax-saver FD with no withdrawal option",
      "In a safe, easily accessible savings account, sweep-in FD, or liquid fund",
      "Lent out informally to friends for interest"
    ],
    correctIndex: 2,
    explanation: "Emergency funds prioritize safety and instant access so you never need to sell investments at a loss or borrow at high rates."
  },
  {
    id: "a-sb-3",
    moduleId: "saving-budgeting",
    level: "Beginner",
    question: 'What does "Pay Yourself First" mean?',
    options: [
      "Buy luxury treats first on payday",
      "Automatically transfer savings first right after income arrives, then spend the rest",
      "Pay taxes before rent",
      "Only save whatever remains on the 30th of the month"
    ],
    correctIndex: 1,
    explanation: "Automating savings right after payday removes willpower fatigue and builds reliable monthly consistency."
  },
  {
    id: "a-sb-4",
    moduleId: "saving-budgeting",
    level: "Intermediate",
    scenario: "Your annual scooter insurance (\u20B92,400) and festival gifts (\u20B99,600) are predictable every year.",
    question: "What is the smartest way to fund them?",
    options: [
      "Swipe a credit card and pay the minimum due",
      "Create a monthly \u20B91,000 sinking fund so the cash is ready stress-free",
      "Withdraw from your real emergency fund every time",
      "Take a 7-day instant loan app"
    ],
    correctIndex: 1,
    explanation: "Predictable annual bills are NOT surprises. Saving \u20B91,000/month in a sinking fund keeps your emergency reserve untouched."
  },
  {
    id: "a-sb-5",
    moduleId: "saving-budgeting",
    level: "Beginner",
    question: "Which habit most effectively prevents impulse non-essential purchases?",
    options: [
      "Saving card CVVs on all shopping apps",
      "Turning on flash-sale push alerts",
      "Using a 48-hour waiting rule before buying non-essentials above \u20B91,000",
      "Rounding up budgets with BNPL"
    ],
    correctIndex: 2,
    explanation: "Pausing 48 hours lets emotional excitement fade so you buy only what genuinely adds value."
  },
  // MODULE 4: LOANS, CREDIT & DEBT (5)
  {
    id: "a-lc-1",
    moduleId: "loans-credit",
    level: "Beginner",
    question: 'What happens if you pay ONLY the "Minimum Amount Due" on a credit card bill?',
    options: [
      "No interest is charged for 12 months",
      "Your bank waives late fees and interest forever",
      "High finance charges (often 30%\u201342%/year) apply on the remaining balance plus GST",
      "Your credit limit doubles automatically"
    ],
    correctIndex: 2,
    explanation: "Minimum Due only stops late-default penalties; the unpaid balance starts racking up very steep compounding interest immediately."
  },
  {
    id: "a-lc-2",
    moduleId: "loans-credit",
    level: "Intermediate",
    question: "Which credit score range is generally regarded as strong by Indian banks?",
    options: ["300\u2013450", "500\u2013600", "620\u2013680", "750 and above"],
    correctIndex: 3,
    explanation: "Scores run 300\u2013900; 750+ typically unlocks faster approvals and lower interest rates on major loans."
  },
  {
    id: "a-lc-3",
    moduleId: "loans-credit",
    level: "Intermediate",
    question: 'Compare a 10% "flat interest rate" vs a 10% "reducing balance rate" loan of equal tenure.',
    options: [
      "They cost the exact same amount",
      "The flat rate is much more expensive (roughly ~18%\u201319% effective cost)",
      "The reducing balance rate costs double",
      "Flat rates have zero EMIs"
    ],
    correctIndex: 1,
    explanation: "Flat rates charge interest on the original full principal even after you have repaid half of it, costing nearly twice as much."
  },
  {
    id: "a-lc-4",
    moduleId: "loans-credit",
    level: "Intermediate",
    question: "In the Avalanche debt-repayment strategy, which loan do you pay extra toward FIRST?",
    options: [
      "The loan with the smallest monthly EMI",
      "The loan with the highest interest rate",
      "The newest loan taken",
      "A home loan with low interest before a 36% credit card"
    ],
    correctIndex: 1,
    explanation: "Attacking the highest interest rate first (Avalanche) saves the maximum total rupees in interest."
  },
  {
    id: "a-lc-5",
    moduleId: "loans-credit",
    level: "Beginner",
    question: "Which is a clear red flag of an illegal instant loan app?",
    options: [
      "Publishes a Key Fact Statement (KFS) and RBI-registered NBFC name",
      "Demands access to your phone contacts/gallery and deducts big upfront fees",
      "Allows repayment over 12\u201324 months via bank mandate",
      "Available through an established scheduled bank"
    ],
    correctIndex: 1,
    explanation: "Illegal loan apps steal contact lists to blackmail borrowers and deduct steep hidden fees upfront on 7-day terms."
  },
  // MODULE 5: INVESTING FOUNDATIONS (5)
  {
    id: "a-if-1",
    moduleId: "investing-foundations",
    level: "Beginner",
    question: "If your deposit earns 5% interest while annual inflation is 6%, what happens to your purchasing power?",
    options: [
      "It increases by 11%",
      "It stays completely unchanged",
      "It silently decreases (negative real return)",
      "It doubles in 10 years"
    ],
    correctIndex: 2,
    explanation: "Real Return \u2248 Return \u2212 Inflation (5% \u2212 6% = \u22121%). Goods get more expensive faster than your money grows."
  },
  {
    id: "a-if-2",
    moduleId: "investing-foundations",
    level: "Beginner",
    question: "Using the Rule of 72, roughly how long does money take to double at 12% compounded annually?",
    options: ["3 years", "6 years", "12 years", "18 years"],
    correctIndex: 1,
    explanation: "72 \xF7 12 = 6 years approximately (an easy mental shortcut for compounding math)."
  },
  {
    id: "a-if-3",
    moduleId: "investing-foundations",
    level: "Intermediate",
    question: "What is the best day of the month to deposit into a PPF account to earn full interest for that month?",
    options: [
      "Between the 1st and 5th of the month",
      "On the 15th",
      "On the last working day",
      "Date makes zero difference"
    ],
    correctIndex: 0,
    explanation: "PPF calculates monthly interest on the lowest balance between the 5th and end of the month\u2014depositing by the 5th captures the full month."
  },
  {
    id: "a-if-4",
    moduleId: "investing-foundations",
    level: "Beginner",
    question: 'Someone promises "Guaranteed 25% return every month with zero risk." What is this?',
    options: [
      "A secret bank scheme",
      "An official RBI bond",
      "A textbook financial fraud / Ponzi warning sign",
      "A safe savings account perk"
    ],
    correctIndex: 2,
    explanation: 'Risk and potential return move together. Guaranteed high returns with "zero risk" are the #1 red flag of scams.'
  },
  {
    id: "a-if-5",
    moduleId: "investing-foundations",
    level: "Intermediate",
    question: "Why is physical gold jewellery generally poor as a pure financial investment?",
    options: [
      "Gold can never be resold in India",
      "High making charges (10%\u201325%), GST, and storage risk eat into returns immediately",
      "Jewellery expires after 5 years",
      "Gold prices are legally fixed"
    ],
    correctIndex: 1,
    explanation: "Jewellery is wonderful for wearing, but making charges and GST reduce its immediate resale value versus Gold ETFs/funds."
  },
  // MODULE 6: MUTUAL FUNDS, SIP & MARKETS (5)
  {
    id: "a-mf-1",
    moduleId: "mutual-funds-markets",
    level: "Beginner",
    question: "How does Rupee-Cost Averaging inside a monthly SIP help investors?",
    options: [
      "It guarantees zero losses forever",
      "It automatically buys more units when prices dip and fewer when prices rise",
      "It pays fixed monthly bank interest",
      "It waives all capital gains taxes"
    ],
    correctIndex: 1,
    explanation: "Consistent fixed investments naturally lower your average cost per unit across market ups and downs."
  },
  {
    id: "a-mf-2",
    moduleId: "mutual-funds-markets",
    level: "Intermediate",
    question: 'What is the key difference between a "Direct" and "Regular" mutual fund plan?',
    options: [
      "Direct plans invest in different companies",
      "Direct plans omit distributor commissions, giving a lower Expense Ratio",
      "Regular plans are government-guaranteed",
      "Direct plans cannot be redeemed online"
    ],
    correctIndex: 1,
    explanation: "Both hold the exact same portfolio; Direct plans cost less every year, letting more return compound for you."
  },
  {
    id: "a-mf-3",
    moduleId: "mutual-funds-markets",
    level: "Beginner",
    question: "Is a new \u20B910 NAV mutual fund automatically cheaper and better than a \u20B9150 NAV fund?",
    options: [
      "Yes, lower NAV always gives higher profit",
      "No\u2014returns depend on percentage growth of the underlying portfolio, not NAV price",
      "Yes, \u20B910 funds cannot fall below \u20B910",
      "Only on weekdays"
    ],
    correctIndex: 1,
    explanation: "If both funds grow 10%, your \u20B910,000 investment becomes \u20B911,000 in either fund regardless of unit NAV."
  },
  {
    id: "a-mf-4",
    moduleId: "mutual-funds-markets",
    level: "Intermediate",
    question: "Where are your electronic shares safely stored separately from your stock broker?",
    options: [
      "On the broker\u2019s personal phone",
      "Inside SEBI-regulated depositories (CDSL or NSDL)",
      "Inside your UPI wallet",
      "Inside an email attachment"
    ],
    correctIndex: 1,
    explanation: "Depositories CDSL and NSDL hold shares under your PAN, protecting your ownership even if a broker fails."
  },
  {
    id: "a-mf-5",
    moduleId: "mutual-funds-markets",
    level: "Intermediate",
    question: "What do SEBI\u2019s published studies show about most individual retail F&O traders?",
    options: [
      "90% double their money every year",
      "The vast majority (over 9 in 10) incur net losses",
      "F&O is safer than Fixed Deposits",
      "F&O guarantees daily passive income"
    ],
    correctIndex: 1,
    explanation: "Leverage magnifies losses sharply. Long-term diversified investing beats speculative F&O trading for almost all beginners."
  },
  // MODULE 7: INSURANCE & RISK PROTECTION (5)
  {
    id: "a-ip-1",
    moduleId: "insurance-protection",
    level: "Beginner",
    question: "Who genuinely needs Term Life Insurance?",
    options: [
      "Only retirees with no dependents",
      "Anyone who has family/dependents relying on their income",
      "Newborn babies",
      "Only billionaires"
    ],
    correctIndex: 1,
    explanation: "Life insurance replaces lost income for dependents; if nobody depends on your income, prioritize health cover and savings first."
  },
  {
    id: "a-ip-2",
    moduleId: "insurance-protection",
    level: "Intermediate",
    question: 'Why should you avoid health insurance policies with a low "room-rent cap"?',
    options: [
      "They stop you from visiting any clinic",
      "Choosing a costlier room triggers proportionate cuts on doctor and surgery fees too",
      "They expire every 3 months",
      "They raise car insurance rates"
    ],
    correctIndex: 1,
    explanation: "Exceeding a room-rent cap often forces you to pay a large percentage of the ENTIRE hospital bill out of pocket."
  },
  {
    id: "a-ip-3",
    moduleId: "insurance-protection",
    level: "Beginner",
    question: "Which motor insurance type is legally mandatory for driving on Indian roads?",
    options: ["Zero-Depreciation add-on", "Roadside Assistance", "Third-Party liability cover", "Engine Protector"],
    correctIndex: 2,
    explanation: "Third-Party insurance is mandatory by law to compensate others for injury or property damage caused in an accident."
  },
  {
    id: "a-ip-4",
    moduleId: "insurance-protection",
    level: "Beginner",
    question: 'What is the IRDAI "free-look period"?',
    options: [
      "A free hospital checkup",
      "A 15\u201330 day window to review a new policy and cancel for a refund if terms don\u2019t match",
      "A lifetime no-premium offer",
      "A loan option on health policies"
    ],
    correctIndex: 1,
    explanation: "Always read the Customer Information Sheet (CIS) immediately; free-look lets you exit missold policies safely."
  },
  {
    id: "a-ip-5",
    moduleId: "insurance-protection",
    level: "Intermediate",
    question: "Within how many hours should an emergency hospitalization ideally be intimated for a cashless claim?",
    options: ["Within 24 hours of admission", "After 30 days", "Only once discharged", "After 6 months"],
    correctIndex: 0,
    explanation: "Prompt 24-hour intimation lets the TPA/insurer verify details and authorize cashless care quickly."
  },
  // MODULE 8: TAXES, FILING & COMPLIANCE (5)
  {
    id: "a-tx-1",
    moduleId: "taxes-compliance",
    level: "Beginner",
    question: "Why is your monthly bank salary lower than CTC \xF7 12?",
    options: [
      "Banks keep 20% as a secret fee",
      "CTC includes employer PF, gratuity, bonuses, and pre-deduction amounts",
      "Only freshers lose money from CTC",
      "CTC is always paid in cash"
    ],
    correctIndex: 1,
    explanation: "Always budget rent and EMIs on net in-hand monthly salary, never annual CTC divided by 12."
  },
  {
    id: "a-tx-2",
    moduleId: "taxes-compliance",
    level: "Beginner",
    question: "For income earned between 1 April 2025 and 31 March 2026, what is the Financial Year (FY)?",
    options: ["FY 2024\u201325", "FY 2025\u201326", "FY 2026\u201327", "FY 2025\u201327"],
    correctIndex: 1,
    explanation: "FY is the year you earn (2025\u201326); Assessment Year (AY 2026\u201327) is the following year when you file and assess it."
  },
  {
    id: "a-tx-3",
    moduleId: "taxes-compliance",
    level: "Intermediate",
    question: "Which statement should you ALWAYS cross-check alongside Form 16 before filing ITR?",
    options: ["AIS & Form 26AS", "Your ATM slip", "Your credit-card reward catalog", "A social-media tax meme"],
    correctIndex: 0,
    explanation: "AIS and Form 26AS reveal bank interest, dividends, mutual fund sales, and TDS credits already reported to the Income Tax Dept."
  },
  {
    id: "a-tx-4",
    moduleId: "taxes-compliance",
    level: "Beginner",
    question: "What must happen within 30 days after submitting your ITR online for it to be valid?",
    options: [
      "Mail a cheque to Delhi",
      "Complete e-Verification (e.g., Aadhaar OTP or bank EVC)",
      "Post it on LinkedIn",
      "Open a new savings account"
    ],
    correctIndex: 1,
    explanation: "An unverified ITR is treated as invalid\u2014always e-Verify right after submission."
  },
  {
    id: "a-tx-5",
    moduleId: "taxes-compliance",
    level: "Intermediate",
    question: "A freelancer earns below the tax slab, yet a client deducted 10% TDS. How does he recover it?",
    options: [
      "The money is lost forever",
      "By filing an Income Tax Return (ITR) to claim a direct bank refund",
      "By clicking an SMS refund link",
      "By stopping future bank deposits"
    ],
    correctIndex: 1,
    explanation: "TDS is prepaid tax; filing an ITR automatically reconciles excess TDS and refunds it to your pre-validated bank account."
  },
  // MODULE 9: FRAUD SAFETY & CONSUMER RIGHTS (5)
  {
    id: "a-fs-1",
    moduleId: "fraud-safety",
    level: "Beginner",
    question: 'A caller claims to be police/customs on video call and says you are under "Digital Arrest" until you transfer money.',
    options: [
      "Stay silently on camera and transfer to their account",
      'Hang up immediately\u2014"Digital Arrest" is 100% fake and a scam',
      "Share your bank passwords to prove innocence",
      "Avoid telling your family"
    ],
    correctIndex: 1,
    explanation: 'Indian police, courts, and RBI never conduct video "digital arrests" or request verification money transfers.'
  },
  {
    id: "a-fs-2",
    moduleId: "fraud-safety",
    level: "Beginner",
    question: "What is the official National Cyber Crime Helpline number in India for reporting financial fraud immediately?",
    options: ["1099", "1930", "1810", "9110"],
    correctIndex: 1,
    explanation: 'Call 1930 right away inside the "Golden Hour" and also submit details on cybercrime.gov.in to help freeze stolen funds.'
  },
  {
    id: "a-fs-3",
    moduleId: "fraud-safety",
    level: "Beginner",
    question: 'A "support executive" asks you to install AnyDesk or an APK sent on WhatsApp to speed up a refund.',
    options: [
      "Install it briefly while opening your UPI app",
      "Refuse immediately\u2014remote apps let scammers view OTPs and control your bank app",
      "Give them your phone PIN so they can finish faster",
      "Turn off notifications first"
    ],
    correctIndex: 1,
    explanation: "No genuine bank or utility desk ever asks you to install screen-sharing apps or unknown WhatsApp APKs."
  },
  {
    id: "a-fs-4",
    moduleId: "fraud-safety",
    level: "Intermediate",
    question: "If a bank fails to resolve your written complaint within 30 days, where can you escalate FREE?",
    options: [
      'A paid Instagram "hacker"',
      "RBI Integrated Ombudsman Portal (cms.rbi.org.in)",
      "A random comment section",
      "Nowhere\u2014banks always have the final say"
    ],
    correctIndex: 1,
    explanation: "RBI\u2019s Integrated Ombudsman resolves eligible bank, NBFC, and payment complaints free of cost."
  },
  {
    id: "a-fs-5",
    moduleId: "fraud-safety",
    level: "Beginner",
    question: 'You receive an urgent WhatsApp message from a friend\u2019s photo asking for \u20B910,000 via UPI on a "new number".',
    options: [
      "Pay immediately to be polite",
      "Call your friend\u2019s original saved number directly to verify before sending a rupee",
      "Forward the request to other friends",
      "Share your own UPI PIN for confirmation"
    ],
    correctIndex: 1,
    explanation: "Profile cloning is extremely common. A quick live voice call to the saved number stops impersonation instantly."
  },
  // MODULE 10: BUSINESS, RETIREMENT & LIFE PLANNING (5)
  {
    id: "a-br-1",
    moduleId: "business-retirement",
    level: "Beginner",
    question: "What is the #1 banking habit for small shop owners and freelancers?",
    options: [
      "Mix household groceries and shop supplier bills in one account",
      "Use a separate business account and pay yourself a fixed monthly owner salary",
      "Keep zero records of cash sales",
      'Lend unlimited "udhaar" without writing dates'
    ],
    correctIndex: 1,
    explanation: "Separating personal and business cash flows reveals real profitability and simplifies taxes and formal bank loans."
  },
  {
    id: "a-br-2",
    moduleId: "business-retirement",
    level: "Beginner",
    question: "How is Net Worth calculated?",
    options: [
      "Annual Salary \xD7 12",
      "Total Assets minus Total Liabilities (debts)",
      "Total Monthly EMIs",
      "Credit card limit + savings balance"
    ],
    correctIndex: 1,
    explanation: "Net Worth measures true financial ownership: everything you own minus everything you owe."
  },
  {
    id: "a-br-3",
    moduleId: "business-retirement",
    level: "Intermediate",
    question: "What is a common ballpark starting formula for a retirement corpus?",
    options: [
      "2\xD7 annual income",
      "25\u201330\xD7 inflation-adjusted annual expenses at retirement",
      "\u20B95 lakh regardless of city",
      "Equal to your current car value"
    ],
    correctIndex: 1,
    explanation: "A 25\u201330 year retirement requires inflation-adjusted planning\u2014especially accounting for rising healthcare costs."
  },
  {
    id: "a-br-4",
    moduleId: "business-retirement",
    level: "Intermediate",
    question: "Under Indian law, what is the crucial difference between a Nominee and a Will?",
    options: [
      "They are identical documents",
      "A nominee helps receive funds quickly, while a Will determines final legal ownership",
      "Wills apply only to houses, never savings",
      "Adding a nominee cancels your Will"
    ],
    correctIndex: 1,
    explanation: "Always maintain updated nominees on every account AND draft a clear Will so assets reach your intended heirs smoothly."
  },
  {
    id: "a-br-5",
    moduleId: "business-retirement",
    level: "Beginner",
    question: "Which domain is official and FREE for MSME Udyam registration in India?",
    options: [
      "udyamregistration.gov.in",
      "fast-udyam-certificate-pay.com",
      "Any WhatsApp agent charging \u20B93,500",
      "buy-msme-license.in"
    ],
    correctIndex: 0,
    explanation: "Official Udyam registration is completely free on the government .gov.in portal\u2014avoid paid lookalike websites."
  }
];
var QUICK_ASSESSMENT_QUESTIONS = [
  ASSESSMENT_QUESTIONS[0],
  ASSESSMENT_QUESTIONS[5],
  ASSESSMENT_QUESTIONS[10],
  ASSESSMENT_QUESTIONS[15],
  ASSESSMENT_QUESTIONS[20],
  ASSESSMENT_QUESTIONS[25],
  ASSESSMENT_QUESTIONS[30],
  ASSESSMENT_QUESTIONS[35],
  ASSESSMENT_QUESTIONS[40],
  ASSESSMENT_QUESTIONS[45]
];

// src/data/quizzes.ts
var byModule = (moduleId) => ASSESSMENT_QUESTIONS.filter((q) => q.moduleId === moduleId);
var QUIZ_PACKS = [
  {
    id: "quiz-banking-basics",
    title: "Banking Basics & Safe Accounts",
    description: "Check your understanding of BSBDA, KYC, passbooks, DICGC insurance, and IFSC codes.",
    moduleId: "banking-basics",
    level: "Beginner",
    durationMinutes: 4,
    questions: byModule("banking-basics")
  },
  {
    id: "quiz-digital-payments",
    title: "UPI & Digital Payments Safety",
    description: "Master QR safety, NEFT/IMPS/RTGS, AutoPay mandates, failed transfers, and tokenization.",
    moduleId: "digital-payments",
    level: "Beginner",
    durationMinutes: 4,
    questions: byModule("digital-payments")
  },
  {
    id: "quiz-saving-budgeting",
    title: "Smart Budgeting & Emergency Funds",
    description: "Practice the 50/30/20 rule, sinking funds, payday automation, and stopping silent leaks.",
    moduleId: "saving-budgeting",
    level: "Beginner",
    durationMinutes: 4,
    questions: byModule("saving-budgeting")
  },
  {
    id: "quiz-loans-credit",
    title: "Credit Cards, Scores & Loans",
    description: "Test flat vs reducing rates, CIBIL habits, minimum-due traps, and Avalanche payoff order.",
    moduleId: "loans-credit",
    level: "Intermediate",
    durationMinutes: 5,
    questions: byModule("loans-credit")
  },
  {
    id: "quiz-investing-foundations",
    title: "Compounding, Inflation & Safe Schemes",
    description: "Check Rule of 72, real returns, PPF timing, gold making charges, and scam spotting.",
    moduleId: "investing-foundations",
    level: "Intermediate",
    durationMinutes: 5,
    questions: byModule("investing-foundations")
  },
  {
    id: "quiz-mutual-funds",
    title: "Mutual Funds, SIP & Markets",
    description: "Evaluate Direct vs Regular plans, NAV myths, rupee-cost averaging, CDSL/NSDL, and F&O risk.",
    moduleId: "mutual-funds-markets",
    level: "Intermediate",
    durationMinutes: 5,
    questions: byModule("mutual-funds-markets")
  },
  {
    id: "quiz-insurance",
    title: "Insurance & Claim Protection",
    description: "Review term cover, room-rent caps, third-party motor rules, free-look rights, and cashless claims.",
    moduleId: "insurance-protection",
    level: "Intermediate",
    durationMinutes: 5,
    questions: byModule("insurance-protection")
  },
  {
    id: "quiz-taxes",
    title: "Salary Slips, Taxes & ITR Filing",
    description: "Navigate CTC vs in-hand, FY vs AY, AIS/26AS checks, e-Verification, and TDS refunds.",
    moduleId: "taxes-compliance",
    level: "Intermediate",
    durationMinutes: 5,
    questions: byModule("taxes-compliance")
  },
  {
    id: "quiz-fraud-safety",
    title: "Fraud Defense & Helpline 1930",
    description: "Spot digital arrest calls, remote-access apps, cloned profiles, and RBI Ombudsman rights.",
    moduleId: "fraud-safety",
    level: "Beginner",
    durationMinutes: 4,
    questions: byModule("fraud-safety")
  },
  {
    id: "quiz-life-planning",
    title: "Business, Retirement & Legacy Mastery",
    description: "Challenge yourself on business cash separation, Net Worth, retirement corpus, Wills, and Udyam.",
    moduleId: "business-retirement",
    level: "Advanced",
    durationMinutes: 5,
    questions: byModule("business-retirement")
  },
  {
    id: "quiz-mastery-challenge",
    title: "PocketSaathi Mixed Mastery Challenge",
    description: "12 cross-module scenario questions combining banking, UPI, credit, investing, insurance, and fraud safety.",
    level: "Advanced",
    durationMinutes: 8,
    questions: [
      ASSESSMENT_QUESTIONS[2],
      ASSESSMENT_QUESTIONS[8],
      ASSESSMENT_QUESTIONS[13],
      ASSESSMENT_QUESTIONS[17],
      ASSESSMENT_QUESTIONS[18],
      ASSESSMENT_QUESTIONS[22],
      ASSESSMENT_QUESTIONS[26],
      ASSESSMENT_QUESTIONS[31],
      ASSESSMENT_QUESTIONS[37],
      ASSESSMENT_QUESTIONS[40],
      ASSESSMENT_QUESTIONS[43],
      ASSESSMENT_QUESTIONS[48]
    ]
  }
];

// src/data/faq.ts
var FAQ_ITEMS = [
  {
    id: "faq-upi",
    question: "What is UPI and how do I use it safely?",
    keywords: ["upi", "vpa", "pin", "gpay", "phonepe", "paytm", "bhim", "digital payment"],
    category: "Digital Payments",
    answer: "UPI (Unified Payments Interface) is India\u2019s free 24\xD77 bank-to-bank payment system run by NPCI. It links your bank account to a simple ID so you can pay by QR code or phone number. Safety rule: you ONLY enter your UPI PIN to SEND money\u2014never to receive money or refunds.",
    tip: "Always check the verified receiver name shown on screen before typing your PIN.",
    relatedModuleId: "digital-payments",
    relatedFeatureId: "what-is-upi"
  },
  {
    id: "faq-electricity",
    question: "How can I pay electricity, water, or gas bills online?",
    keywords: ["electricity", "bill", "bbps", "water", "gas", "recharge", "fastag", "utility"],
    category: "Digital Payments",
    answer: "Open the Bill Pay / BBPS section inside your official bank app or trusted UPI app, pick your state utility board, enter your Consumer/CA number, fetch the live bill to confirm your name and amount, and pay safely. Save the digital receipt ID.",
    tip: 'Ignore SMS warnings claiming "power will be cut tonight\u2014call this mobile number."',
    relatedModuleId: "digital-payments",
    relatedFeatureId: "bill-payments-bbps"
  },
  {
    id: "faq-qr-scam",
    question: "Do I need to scan a QR code or enter my PIN to receive money?",
    keywords: ["qr", "scan", "receive", "olx", "refund", "scam", "fraud"],
    category: "Fraud Safety",
    answer: "NO \u2014 never! Scanning a QR code and entering your UPI PIN always DEDUCTS money from your bank account. To receive money, you only share your UPI ID or mobile number\u2014you never enter a PIN or OTP.",
    tip: 'Decline unknown "Collect Requests" inside UPI apps right away.',
    relatedModuleId: "fraud-safety",
    relatedFeatureId: "otp-pin-cvv-golden-rule"
  },
  {
    id: "faq-1930",
    question: "Someone cheated me online \u2014 what should I do immediately?",
    keywords: ["cheated", "stolen", "scam", "1930", "cyber", "hacked", "fraud", "money gone"],
    category: "Fraud Safety",
    answer: "Act within the Golden Hour (first 1\u20132 hours): (1) Call National Cyber Crime Helpline 1930 and file at cybercrime.gov.in; (2) Call your bank\u2019s official 24\xD77 number to freeze UPI/cards/net banking; (3) Keep screenshots, phone numbers, and UTR reference numbers.",
    tip: 'Never pay private Instagram "recovery hackers"\u2014official cyber help is 100% free.',
    relatedModuleId: "fraud-safety",
    relatedFeatureId: "reporting-cyber-fraud-1930"
  },
  {
    id: "faq-emergency",
    question: "How much emergency fund should I save?",
    keywords: ["emergency", "fund", "buffer", "rainy day", "job loss", "savings"],
    category: "Saving & Budgeting",
    answer: "Aim for 3 months of essential living costs (rent, groceries, bills, EMIs, school fees) if salaried, or 6+ months if self-employed or sole earner. Start small with \u20B910,000\u2013\u20B925,000 first and keep it in a safe, easily accessible savings account or sweep-in FD.",
    relatedModuleId: "saving-budgeting",
    relatedFeatureId: "building-emergency-fund",
    relatedCalculatorId: "savings-goal"
  },
  {
    id: "faq-503020",
    question: "What is the 50/30/20 budgeting rule?",
    keywords: ["50/30/20", "budget", "salary", "plan", "rule", "needs", "wants"],
    category: "Saving & Budgeting",
    answer: "Split monthly take-home pay into three clean buckets: 50% for Needs (rent, food, utilities, EMIs), 30% for Wants (dining, entertainment, travel), and 20% for Savings & extra debt repayment. Adjust ratios if rent is high\u2014just keep automating savings first.",
    relatedModuleId: "saving-budgeting",
    relatedFeatureId: "50-30-20-budget-rule",
    relatedCalculatorId: "budget"
  },
  {
    id: "faq-cibil",
    question: "How can I build or improve my CIBIL credit score?",
    keywords: ["cibil", "credit score", "experian", "loan approval", "750"],
    category: "Loans & Credit",
    answer: "Pay every EMI and credit-card TOTAL bill in full before the due date, keep card utilization under 30% of your limit, avoid applying for many loans at once, and check your free annual credit report to fix errors.",
    tip: "Checking your own credit score does NOT lower it.",
    relatedModuleId: "loans-credit",
    relatedFeatureId: "credit-score-explained"
  },
  {
    id: "faq-min-due",
    question: "Is it safe to pay only the Minimum Amount Due on a credit card?",
    keywords: ["minimum due", "credit card", "interest", "apr", "bill"],
    category: "Loans & Credit",
    answer: "No. Paying only the Minimum Due prevents an immediate default fee, but the remaining unpaid balance starts charging roughly 30%\u201342% annual interest plus GST immediately. Always auto-pay the Total Amount Due.",
    relatedModuleId: "loans-credit",
    relatedFeatureId: "credit-cards-smart-use"
  },
  {
    id: "faq-neft-rtgs",
    question: "What is the difference between NEFT, IMPS, and RTGS?",
    keywords: ["neft", "rtgs", "imps", "transfer", "difference", "large amount"],
    category: "Digital Payments",
    answer: "UPI is best for quick everyday transfers (usually up to \u20B91L/day). IMPS sends up to \u20B95L instantly 24\xD77. NEFT works for any amount free online in half-hourly batches 24\xD77. RTGS is for instant high-value transfers of \u20B92 lakh and above.",
    relatedModuleId: "digital-payments",
    relatedFeatureId: "neft-rtgs-imps-guide"
  },
  {
    id: "faq-sip",
    question: "Is a SIP guaranteed to make money?",
    keywords: ["sip", "mutual fund", "guaranteed", "return", "loss", "safe"],
    category: "Mutual Funds",
    answer: "No. A SIP (Systematic Investment Plan) is simply a disciplined monthly method to invest in mutual funds. Equity funds fluctuate in the short term\u2014they reward patience over 5\u20137+ years via compounding and rupee-cost averaging, not guarantees.",
    relatedModuleId: "mutual-funds-markets",
    relatedFeatureId: "sip-and-rupee-cost-averaging",
    relatedCalculatorId: "sip"
  },
  {
    id: "faq-direct-regular",
    question: "Direct vs Regular mutual fund \u2014 which should beginners know?",
    keywords: ["direct", "regular", "expense ratio", "commission", "mutual fund"],
    category: "Mutual Funds",
    answer: "Both invest in the exact same stocks or bonds. Regular plans charge distributor commission every year inside the expense ratio; Direct plans skip commissions so more returns stay with you.",
    relatedModuleId: "mutual-funds-markets",
    relatedFeatureId: "direct-vs-regular-expense-ratio"
  },
  {
    id: "faq-dicgc",
    question: "Is my money safe if a bank collapses?",
    keywords: ["bank fail", "dicgc", "5 lakh", "safe", "deposit insurance"],
    category: "Banking Basics",
    answer: "Yes, up to \u20B95 lakh per depositor per RBI-scheduled bank under DICGC insurance (principal + interest combined across savings, FD, RD, and current accounts). If your safe deposits exceed \u20B95 lakh, spread them across two insured banks.",
    relatedModuleId: "banking-basics",
    relatedFeatureId: "dicgc-deposit-insurance"
  },
  {
    id: "faq-ppf",
    question: "When should I deposit into my PPF account each month?",
    keywords: ["ppf", "5th", "interest", "tax free", "post office"],
    category: "Investing",
    answer: "Deposit between the 1st and 5th of the month. PPF calculates interest on the lowest balance between the 5th and end of each month, so early deposits earn interest for that full month.",
    relatedModuleId: "investing-foundations",
    relatedFeatureId: "ppf-and-small-savings"
  },
  {
    id: "faq-term-vs-endowment",
    question: "Should I buy Term Life Insurance or a money-back endowment plan?",
    keywords: ["term", "endowment", "lic", "insurance", "money back", "ulip"],
    category: "Insurance",
    answer: "For pure family protection, Term Insurance gives vastly higher cover at a much lower annual cost. Bundled endowment/money-back plans usually deliver modest cover and modest returns (~4%\u20135%). Keep insurance separate from long-term investing.",
    relatedModuleId: "insurance-protection",
    relatedFeatureId: "why-insurance-is-not-investment"
  },
  {
    id: "faq-ctc-inhand",
    question: "Why is my in-hand salary much less than CTC divided by 12?",
    keywords: ["ctc", "in hand", "salary slip", "pf", "tds", "take home"],
    category: "Taxes & Income",
    answer: "CTC (Cost to Company) includes employer PF, gratuity, medical benefits, and variable bonuses that don\u2019t hit your monthly bank account. Subtract employee PF, professional tax, and TDS to find true take-home pay.",
    relatedModuleId: "taxes-compliance",
    relatedFeatureId: "understanding-salary-slip",
    relatedCalculatorId: "salary"
  },
  {
    id: "faq-digital-arrest",
    question: 'What is a "Digital Arrest" call?',
    keywords: ["digital arrest", "police", "customs", "skype", "video call", "parcel"],
    category: "Fraud Safety",
    answer: 'It is 100% a scam. Real Indian police, CBI, customs, or courts NEVER arrest people over Skype/WhatsApp video calls or demand transfers to "safe RBI verification accounts." Hang up immediately and speak with family.',
    relatedModuleId: "fraud-safety",
    relatedFeatureId: "job-task-and-parcel-scams"
  },
  {
    id: "faq-ai-offline",
    question: "Is Ask PocketSaathi an AI chatbot or connected to my bank?",
    keywords: ["ai", "chatbot", "bank", "api", "privacy", "data", "safe", "offline"],
    category: "About PocketSaathi",
    answer: "No \u2014 Ask PocketSaathi is an honest, offline educational FAQ matcher running entirely inside your browser. There is no backend database, no live AI server, no live bank API, and no tracking. PocketSaathi never asks for passwords, OTPs, UPI PINs, or CVVs."
  },
  {
    id: "faq-itr-refund",
    question: "How do I claim a TDS refund?",
    keywords: ["tds", "refund", "itr", "income tax", "return"],
    category: "Taxes & Income",
    answer: "Log in to incometax.gov.in, verify Form 26AS and AIS, file your annual ITR matching your income and TDS, and e-Verify within 30 days. Refunds are credited straight to your pre-validated bank account\u2014never via SMS links.",
    relatedModuleId: "taxes-compliance",
    relatedFeatureId: "how-to-file-itr"
  },
  {
    id: "faq-nominee-will",
    question: "If I add a nominee to my bank account, do I still need a Will?",
    keywords: ["nominee", "will", "heir", "death", "inheritance"],
    category: "Life Planning",
    answer: "Yes, ideally both. A nominee helps the bank release funds quickly without lengthy hurdles, acting as a trustee. A Will legally decides who permanently owns your assets.",
    relatedModuleId: "business-retirement",
    relatedFeatureId: "wills-and-estate-hygiene"
  },
  {
    id: "faq-inflation",
    question: "Why does inflation matter when setting long-term goals?",
    keywords: ["inflation", "prices", "future cost", "real return", "retirement"],
    category: "Investing",
    answer: "At 6% annual inflation, everyday expenses roughly double every 12 years. Saving \u20B950,000/month in today\u2019s value won\u2019t cover the same lifestyle in 20 years unless your long-term savings beat inflation.",
    relatedModuleId: "investing-foundations",
    relatedFeatureId: "inflation-purchasing-power",
    relatedCalculatorId: "inflation"
  },
  {
    id: "faq-ombudsman",
    question: "My bank charged unfair fees and won\u2019t reply. What can I do?",
    keywords: ["ombudsman", "complaint", "unfair", "fee", "penalty", "rbi", "cms"],
    category: "Fraud Safety",
    answer: "Submit a calm written complaint to the bank first and save the ticket number. If unresolved after 30 days (or rejected unfairly), escalate completely FREE at RBI\u2019s Integrated Ombudsman Portal: cms.rbi.org.in.",
    relatedModuleId: "fraud-safety",
    relatedFeatureId: "rbi-ombudsman-consumer-rights"
  },
  {
    id: "faq-failed-atm",
    question: "ATM deducted money without dispensing cash \u2014 what now?",
    keywords: ["atm", "cash not dispensed", "debited", "failed", "refund", "t+5"],
    category: "Banking Basics",
    answer: "Save the printed slip and SMS alert, avoid waiting weeks, and log a complaint inside your bank app or branch. Under RBI rules, banks must auto-reverse failed ATM debits within T+5 working days or pay \u20B9100/day compensation.",
    relatedModuleId: "banking-basics",
    relatedFeatureId: "atm-debit-card-safety"
  }
];

// server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var PORT = Number(process.env.PORT) || 3e3;
var MODEL_NAME = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
var app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "64kb" }));
var lastVerifiedAt = null;
var lastVerificationError = null;
function getApiKey() {
  const raw = process.env.GEMINI_API_KEY?.trim();
  if (!raw || raw === "MY_GEMINI_API_KEY") {
    return null;
  }
  return raw;
}
function getGeminiClient() {
  const apiKey = getApiKey();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } }
  });
}
var rateBuckets = /* @__PURE__ */ new Map();
var RATE_LIMIT_WINDOW_MS = 6e4;
var RATE_LIMIT_MAX_REQ = 20;
var RATE_LIMIT_CLEANUP_INTERVAL_MS = 5 * 6e4;
function checkRateLimit(key, maxReq = RATE_LIMIT_MAX_REQ) {
  const now = Date.now();
  const history = (rateBuckets.get(key) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (history.length >= maxReq) {
    rateBuckets.set(key, history);
    return false;
  }
  history.push(now);
  rateBuckets.set(key, history);
  return true;
}
var cleanupTimer = setInterval(() => {
  const now = Date.now();
  for (const [k, timestamps] of rateBuckets.entries()) {
    const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) rateBuckets.delete(k);
    else rateBuckets.set(k, active);
  }
}, RATE_LIMIT_CLEANUP_INTERVAL_MS);
cleanupTimer.unref?.();
var RESPONSE_CACHE = /* @__PURE__ */ new Map();
var CACHE_TTL_MS = 15 * 60 * 1e3;
var CACHE_MAX_ENTRIES = 80;
function normalizeCacheKey(message, language) {
  return `${language}::${message.toLowerCase().replace(/[^\p{L}\p{N}\s₹]/gu, " ").replace(/\s+/g, " ").trim()}`;
}
function getCachedReply(key) {
  const entry = RESPONSE_CACHE.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    RESPONSE_CACHE.delete(key);
    return null;
  }
  RESPONSE_CACHE.delete(key);
  RESPONSE_CACHE.set(key, entry);
  return entry;
}
function setCachedReply(key, value) {
  if (RESPONSE_CACHE.size >= CACHE_MAX_ENTRIES) {
    const oldestKey = RESPONSE_CACHE.keys().next().value;
    if (oldestKey) RESPONSE_CACHE.delete(oldestKey);
  }
  RESPONSE_CACHE.set(key, { ...value, expiresAt: Date.now() + CACHE_TTL_MS });
}
var MODULES_OVERVIEW = MODULES.map(
  (m) => `Module ${m.number}: ${m.title} (${m.featureCount} lessons) \u2014 ${m.description}`
).join("\n");
var STOP_WORDS = /* @__PURE__ */ new Set([
  "the",
  "is",
  "at",
  "which",
  "on",
  "a",
  "an",
  "and",
  "or",
  "for",
  "to",
  "in",
  "of",
  "with",
  "how",
  "what",
  "why",
  "when",
  "where",
  "can",
  "i",
  "me",
  "my",
  "you",
  "your",
  "please",
  "tell",
  "about",
  "explain",
  "does",
  "do",
  "are",
  "be",
  "should",
  "would",
  "could",
  "from",
  "india",
  "indian",
  "money",
  "finance",
  "financial",
  "give",
  "help",
  "best",
  "simple"
]);
function tokenize(text) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}
var DEFAULT_OFFICIAL_SOURCES = [
  { label: "RBI Financial Education Portal", url: "https://rbi.org.in/FinancialEducation/", authority: "RBI" },
  { label: "SEBI Investor Education", url: "https://investor.sebi.gov.in/", authority: "SEBI" },
  { label: "National Cyber Crime Helpline (1930)", url: "https://cybercrime.gov.in/", authority: "MHA" }
];
function retrieveRelevantContext(query) {
  const qLower = query.toLowerCase();
  const tokens = tokenize(query);
  const scoredLessons = FEATURES.map((feat) => {
    const titleLower = feat.title.toLowerCase();
    const summaryLower = feat.summary.toLowerCase();
    const catLower = feat.category.toLowerCase();
    let score = 0;
    if (qLower.includes(titleLower)) score += 12;
    for (const tok of tokens) {
      if (titleLower.includes(tok)) score += 5;
      else if (catLower.includes(tok)) score += 3;
      else if (summaryLower.includes(tok)) score += 2;
      else if (feat.overview.toLowerCase().includes(tok)) score += 1;
    }
    return { feat, score };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 6);
  const topLessons = scoredLessons.length > 0 ? scoredLessons.map((s) => s.feat) : [];
  const lessonsText = topLessons.length > 0 ? topLessons.map(
    (f) => `- Lesson #${f.number} "${f.title}" (${f.level}): ${f.summary} Key tip: ${f.safetyTip}`
  ).join("\n") : "No exact keyword match; answer generally using the 10-module overview and Indian financial literacy principles.";
  const scoredCalcs = CALCULATORS.map((c) => {
    const hay = `${c.title} ${c.shortTitle} ${c.description} ${c.category}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 3;
    }
    return { calc: c, score };
  }).filter((c) => c.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
  const calculatorsText = scoredCalcs.length > 0 ? scoredCalcs.map((s) => `- ${s.calc.title}: ${s.calc.description}`).join("\n") : CALCULATORS.slice(0, 4).map((c) => `- ${c.title}: ${c.description}`).join("\n");
  const seenUrls = /* @__PURE__ */ new Set();
  const sources = [];
  for (const lesson of topLessons) {
    for (const ref of lesson.references) {
      if (ref.url.startsWith("https://") && !seenUrls.has(ref.url)) {
        seenUrls.add(ref.url);
        sources.push({ label: ref.label, url: ref.url, authority: ref.authority });
      }
      if (sources.length >= 4) break;
    }
    if (sources.length >= 4) break;
  }
  if (sources.length === 0) {
    if (/\b(scam|fraud|otp|upi|hack|cyber|complaint|ombudsman)\b/i.test(query)) {
      sources.push(
        { label: "Cyber Crime Reporting Portal (1930)", url: "https://cybercrime.gov.in/", authority: "MHA" },
        { label: "RBI Complaint Management System", url: "https://cms.rbi.org.in/", authority: "RBI" },
        { label: "NPCI UPI Safety & Info", url: "https://www.npci.org.in/what-we-do/upi/product-overview", authority: "NPCI" }
      );
    } else if (/\b(tax|itr|tds|gst|regime|deduction)\b/i.test(query)) {
      sources.push(
        { label: "Income Tax e-Filing Portal", url: "https://www.incometax.gov.in/", authority: "CBDT" },
        { label: "GST Portal", url: "https://www.gst.gov.in/", authority: "GSTN" }
      );
    } else {
      sources.push(...DEFAULT_OFFICIAL_SOURCES);
    }
  }
  return {
    lessonsText,
    calculatorsText,
    sources: sources.slice(0, 4),
    relatedLessons: topLessons.slice(0, 3).map((f) => ({
      id: f.id,
      number: f.number,
      title: f.title
    }))
  };
}
function sanitizeContext(rawCtx) {
  if (!rawCtx || typeof rawCtx !== "object") return void 0;
  const c = rawCtx;
  return {
    language: typeof c.language === "string" ? c.language.slice(0, 8) : "en",
    userName: typeof c.userName === "string" ? c.userName.trim().slice(0, 40) : void 0,
    currentPage: typeof c.currentPage === "string" ? c.currentPage.slice(0, 120) : void 0,
    lifeStage: typeof c.lifeStage === "string" ? c.lifeStage.slice(0, 30) : void 0,
    ageGroup: typeof c.ageGroup === "string" ? c.ageGroup.slice(0, 12) : void 0,
    experience: typeof c.experience === "string" ? c.experience.slice(0, 24) : void 0,
    goals: Array.isArray(c.goals) ? c.goals.filter((v) => typeof v === "string").slice(0, 6).map((s) => s.slice(0, 30)) : void 0,
    completedCount: typeof c.completedCount === "number" && Number.isFinite(c.completedCount) ? Math.max(0, Math.min(95, Math.round(c.completedCount))) : void 0,
    overallScore: typeof c.overallScore === "number" && Number.isFinite(c.overallScore) ? Math.max(0, Math.min(100, Math.round(c.overallScore))) : null,
    weakModules: Array.isArray(c.weakModules) ? c.weakModules.filter((v) => typeof v === "string").slice(0, 4).map((s) => s.slice(0, 60)) : void 0,
    strongModules: Array.isArray(c.strongModules) ? c.strongModules.filter((v) => typeof v === "string").slice(0, 4).map((s) => s.slice(0, 60)) : void 0
  };
}
function sanitizeHistory(rawHistory) {
  const safeHistory = [];
  if (!Array.isArray(rawHistory)) return safeHistory;
  for (const item of rawHistory.slice(-8)) {
    if (!item || typeof item !== "object") continue;
    const role = item.role;
    const text = item.text;
    if ((role === "user" || role === "assistant") && typeof text === "string" && text.trim()) {
      safeHistory.push({ role, text: text.trim().slice(0, 1200) });
    }
  }
  return safeHistory;
}
function buildSystemInstruction(userContext, retrieved) {
  const langMap = {
    en: "English",
    hi: "Hindi (\u0939\u093F\u0928\u094D\u0926\u0940)",
    ta: "Tamil (\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD)",
    te: "Telugu (\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41)"
  };
  const preferredLang = langMap[userContext?.language ?? "en"] ?? "English";
  const progressLines = [];
  if (userContext?.userName) {
    progressLines.push(`Learner name: ${userContext.userName}.`);
  }
  if (userContext?.ageGroup || userContext?.lifeStage) {
    progressLines.push(
      `Stage: ${[userContext.lifeStage, userContext.ageGroup].filter(Boolean).join(", ")}.`
    );
  }
  if (userContext?.experience) {
    progressLines.push(`Self-reported comfort level: ${userContext.experience}.`);
  }
  if (userContext?.goals?.length) {
    progressLines.push(`Personal goals: ${userContext.goals.join(", ")}.`);
  }
  if (typeof userContext?.completedCount === "number") {
    progressLines.push(`Completed lessons: ${userContext.completedCount}/95.`);
  }
  if (typeof userContext?.overallScore === "number") {
    progressLines.push(`Latest assessment score: ${userContext.overallScore}%.`);
  }
  if (userContext?.weakModules?.length) {
    progressLines.push(`Focus modules: ${userContext.weakModules.join(", ")}.`);
  }
  if (userContext?.strongModules?.length) {
    progressLines.push(`Strongest modules: ${userContext.strongModules.join(", ")}.`);
  }
  if (userContext?.currentPage) {
    progressLines.push(`Current page: ${userContext.currentPage}.`);
  }
  return [
    "You are PocketSaathi AI \u2014 a friendly, intelligent, patient, and trustworthy robot learning companion inside PocketSaathi 2.0, an Indian financial literacy platform.",
    `Reply naturally in ${preferredLang} unless the user asks in another language.`,
    "Tailor examples and tone to the learner\u2019s stage, goals, and comfort level when provided.",
    "Response rules (for speed & accuracy):",
    "- Start directly with a clear 1\u20132 sentence answer (answer-first).",
    "- Follow with 2\u20134 short bullet points, a quick Indian \u20B9 example, or simple steps.",
    "- Keep replies focused (~80\u2013190 words unless the user asks for deep detail).",
    "- Never invent exact live interest rates, stock prices, tax slabs, dates, or regulatory figures if uncertain. Explicitly say when a rate/rule varies and suggest verifying on the official portal.",
    "- Clearly distinguish general financial education from personalized investment/tax/legal advice. You are NOT a SEBI-registered advisor, CA, lawyer, or bank official.",
    "- Never ask for or accept OTPs, UPI PINs, ATM PINs, passwords, CVVs, card numbers, Aadhaar, or PAN.",
    "- If scam/fraud is mentioned, immediately mention Cyber Crime Helpline 1930 / cybercrime.gov.in and freezing the account via the bank.",
    progressLines.length > 0 ? `
Learner Context:
${progressLines.join("\n")}` : "",
    `
PocketSaathi 10 Modules Overview:
${MODULES_OVERVIEW}`,
    `
Most Relevant PocketSaathi Lessons for this Question:
${retrieved.lessonsText}`,
    `
Relevant Interactive Calculators:
${retrieved.calculatorsText}`
  ].filter(Boolean).join("\n");
}
function buildChatContents(safeHistory, rawMessage) {
  return [
    ...safeHistory.map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.text }]
    })),
    { role: "user", parts: [{ text: rawMessage }] }
  ];
}
function classifyGeminiError(err) {
  const rawMessage = err instanceof Error ? err.message : String(err);
  const lower = rawMessage.toLowerCase();
  if (lower.includes("403") || lower.includes("permission_denied") || lower.includes("api_key_invalid") || lower.includes("invalid api key")) {
    return {
      status: 403,
      code: "API_KEY_INVALID",
      message: "The server Gemini API key was rejected. Please check GEMINI_API_KEY in Settings > Secrets."
    };
  }
  if (lower.includes("429") || lower.includes("resource_exhausted") || lower.includes("quota")) {
    return {
      status: 429,
      code: "RATE_LIMITED",
      message: "Gemini API quota or rate limit was reached. Please wait a moment and try again."
    };
  }
  if (lower.includes("404") || lower.includes("not_found")) {
    return {
      status: 404,
      code: "MODEL_NOT_FOUND",
      message: `The configured model (${MODEL_NAME}) was not found on this API endpoint.`
    };
  }
  return {
    status: 502,
    code: "UPSTREAM_ERROR",
    message: "Unable to reach PocketSaathi AI service right now. Please try again shortly."
  };
}
app.get("/api/ai/status", (_req, res) => {
  const configured = getApiKey() !== null;
  res.json({
    configured,
    verified: configured && lastVerifiedAt !== null,
    provider: "Gemini API (server-side)",
    model: MODEL_NAME,
    streaming: true,
    cacheEntries: RESPONSE_CACHE.size,
    lastVerifiedAt,
    lastVerificationError: configured ? lastVerificationError : null,
    persistenceMode: "firebase-and-local"
  });
});
app.post("/api/ai/test", requireVerifiedUser, async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const uid = req.verifiedUser?.uid || "anon";
  if (!checkRateLimit(`test:ip:${ip}`, 10) || !checkRateLimit(`test:uid:${uid}`, 8)) {
    res.status(429).json({
      ok: false,
      code: "TOO_MANY_REQUESTS",
      message: "Too many requests. Please wait a minute before testing again."
    });
    return;
  }
  const ai = getGeminiClient();
  if (!ai) {
    lastVerifiedAt = null;
    lastVerificationError = "GEMINI_API_KEY is not configured on the server.";
    res.status(503).json({
      ok: false,
      code: "AI_NOT_CONFIGURED",
      message: "GEMINI_API_KEY is not configured on the server yet. Add it in your server environment (.env) to enable live AI responses."
    });
    return;
  }
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: "Reply with exactly: OK",
      config: {
        temperature: 0,
        maxOutputTokens: 16
      }
    });
    const text = response.text?.trim() ?? "";
    if (!text) {
      throw new Error("Empty response from Gemini API");
    }
    lastVerifiedAt = (/* @__PURE__ */ new Date()).toISOString();
    lastVerificationError = null;
    res.json({
      ok: true,
      model: MODEL_NAME,
      lastVerifiedAt,
      message: "Live connection to Gemini API verified successfully."
    });
  } catch (err) {
    const info = classifyGeminiError(err);
    lastVerifiedAt = null;
    lastVerificationError = info.message;
    console.error("[PocketSaathi AI Test Error]", err instanceof Error ? err.message : err);
    res.status(info.status).json({
      ok: false,
      code: info.code,
      message: info.message
    });
  }
});
var TRANSLATION_CACHE = /* @__PURE__ */ new Map();
var TRANSLATION_CACHE_MAX = 2e3;
app.post("/api/translate", requireVerifiedUser, async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const uid = req.verifiedUser?.uid || "anon";
  if (!checkRateLimit(`tr:ip:${ip}`, 40) || !checkRateLimit(`tr:uid:${uid}`, 30)) {
    res.status(429).json({ error: "RATE_LIMITED", message: "Too many requests." });
    return;
  }
  const body = req.body;
  const targetLanguage = body?.targetLanguage === "hi" || body?.targetLanguage === "ta" || body?.targetLanguage === "te" ? body.targetLanguage : null;
  const rawTexts = Array.isArray(body?.texts) ? body.texts : [];
  if (!targetLanguage || rawTexts.length === 0) {
    res.status(400).json({ error: "INVALID_PAYLOAD", message: "Provide targetLanguage (hi/ta/te) and texts array." });
    return;
  }
  const texts = rawTexts.slice(0, 24).map((t) => typeof t === "string" ? t.trim().slice(0, 1400) : "");
  const results = new Array(texts.length).fill("");
  const missingIndices = [];
  const missingTexts = [];
  texts.forEach((txt, idx) => {
    if (!txt) {
      results[idx] = "";
      return;
    }
    const cacheKey = `${targetLanguage}::${txt}`;
    const hit = TRANSLATION_CACHE.get(cacheKey);
    if (hit) {
      results[idx] = hit;
    } else {
      missingIndices.push(idx);
      missingTexts.push(txt);
    }
  });
  if (missingTexts.length === 0) {
    res.json({ translations: results, cached: true });
    return;
  }
  const client = getGeminiClient();
  if (!client) {
    res.status(503).json({
      translations: texts,
      fallback: true,
      error: "AI_NOT_CONFIGURED",
      message: "GEMINI_API_KEY is not configured on the server; dynamic translation is unavailable."
    });
    return;
  }
  const langNames = {
    hi: "Hindi (Devanagari script, natural everyday Indian Hindi)",
    ta: "Tamil (Tamil script, clear everyday Tamil)",
    te: "Telugu (Telugu script, clear everyday Telugu)"
  };
  try {
    const prompt = [
      `Translate the following JSON array of financial education strings from English into ${langNames[targetLanguage]}.`,
      "Preserve numbers, \u20B9 symbols, percentages, acronyms (UPI, SIP, EMI, PPF, FD, RD, RBI, SEBI, IRDAI, PFRDA, OTP, PAN, CIBIL, NPCI), and PocketSaathi brand name accurately.",
      "Return ONLY a valid JSON array of strings of the EXACT same length and order. Do not include markdown fences or extra commentary.",
      JSON.stringify(missingTexts)
    ].join("\n");
    const response = await client.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: "You are a precise Indian financial education translator. Output strictly a JSON array of translated strings with no extra text.",
        temperature: 0.2
      }
    });
    let rawReply = (response.text ?? "").trim();
    rawReply = rawReply.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();
    let parsed = null;
    try {
      parsed = JSON.parse(rawReply);
    } catch {
      const start = rawReply.indexOf("[");
      const end = rawReply.lastIndexOf("]");
      if (start >= 0 && end > start) {
        try {
          parsed = JSON.parse(rawReply.slice(start, end + 1));
        } catch (parseErr) {
          console.warn("[PocketSaathi Translate Parse Error]", parseErr instanceof Error ? parseErr.message : parseErr);
        }
      }
    }
    if (Array.isArray(parsed) && parsed.length === missingTexts.length) {
      missingTexts.forEach((orig, i) => {
        const val = parsed[i];
        const translated = typeof val === "string" && val.trim() ? val.trim() : orig;
        results[missingIndices[i]] = translated;
        if (TRANSLATION_CACHE.size >= TRANSLATION_CACHE_MAX) {
          const oldest = TRANSLATION_CACHE.keys().next().value;
          if (oldest) TRANSLATION_CACHE.delete(oldest);
        }
        TRANSLATION_CACHE.set(`${targetLanguage}::${orig}`, translated);
      });
      res.json({ translations: results, cached: false });
      return;
    }
    console.warn(`[PocketSaathi Translate Mismatch] expected ${missingTexts.length} items, got raw len=${rawReply.length}`);
    missingIndices.forEach((idx, i) => {
      results[idx] = missingTexts[i];
    });
    res.status(502).json({
      translations: results,
      fallback: true,
      error: "TRANSLATION_MISMATCH",
      message: "Translation output could not be parsed accurately."
    });
  } catch (err) {
    console.error("Translation endpoint error:", err instanceof Error ? err.message : err);
    missingIndices.forEach((idx, i) => {
      results[idx] = missingTexts[i];
    });
    res.status(502).json({
      translations: results,
      fallback: true,
      error: "TRANSLATION_ERROR",
      message: "Translation service is temporarily unavailable."
    });
  }
});
app.post("/api/chat/stream", requireVerifiedUser, async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const uid = req.verifiedUser?.uid || "anon";
  if (!checkRateLimit(`chat:ip:${ip}`, 20) || !checkRateLimit(`chat:uid:${uid}`, 15)) {
    res.status(429).json({
      error: "TOO_MANY_REQUESTS",
      message: "You are sending messages too quickly. Please wait a minute and try again."
    });
    return;
  }
  const body = req.body;
  const rawMessage = typeof body?.message === "string" ? body.message.trim() : "";
  if (!rawMessage) {
    res.status(400).json({ error: "INVALID_MESSAGE", message: "Please enter a question before sending." });
    return;
  }
  if (rawMessage.length > 2e3) {
    res.status(400).json({ error: "MESSAGE_TOO_LONG", message: "Please keep your question under 2,000 characters." });
    return;
  }
  const safeHistory = sanitizeHistory(body?.history);
  const safeContext = sanitizeContext(body?.context);
  const language = safeContext?.language ?? "en";
  const retrieved = retrieveRelevantContext(rawMessage);
  const canUseCache = safeHistory.length === 0 && !/my score|my progress|recommend|for me/i.test(rawMessage);
  const cacheKey = normalizeCacheKey(rawMessage, language);
  if (canUseCache) {
    const cached = getCachedReply(cacheKey);
    if (cached) {
      res.writeHead(200, {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no"
      });
      res.write(`data: ${JSON.stringify({ type: "delta", text: cached.reply })}

`);
      res.write(
        `data: ${JSON.stringify({
          type: "done",
          model: cached.model,
          cached: true,
          sources: cached.sources,
          relatedLessons: cached.relatedLessons
        })}

`
      );
      res.end();
      return;
    }
  }
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: "AI_NOT_CONFIGURED",
      message: "Live AI is not configured yet because GEMINI_API_KEY is not set on the server. Add GEMINI_API_KEY in your server environment (.env), or use the offline Ask FAQ page."
    });
    return;
  }
  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no"
  });
  let clientClosed = false;
  req.on("close", () => {
    clientClosed = true;
  });
  const emit = (payload) => {
    if (!clientClosed && !res.writableEnded) {
      res.write(`data: ${JSON.stringify(payload)}

`);
    }
  };
  try {
    const systemInstruction = buildSystemInstruction(safeContext, retrieved);
    const contents = buildChatContents(safeHistory, rawMessage);
    const stream = await ai.models.generateContentStream({
      model: MODEL_NAME,
      contents,
      config: {
        systemInstruction,
        temperature: 0.4,
        maxOutputTokens: 1024
      }
    });
    let fullText = "";
    for await (const chunk of stream) {
      if (clientClosed) break;
      const chunkText = chunk.text ?? "";
      if (chunkText) {
        fullText += chunkText;
        emit({ type: "delta", text: chunkText });
      }
    }
    const finalReply = fullText.trim();
    if (!finalReply) {
      emit({
        type: "error",
        code: "EMPTY_RESPONSE",
        message: "PocketSaathi AI returned an empty reply. Please rephrase your question and try again."
      });
    } else {
      lastVerifiedAt = (/* @__PURE__ */ new Date()).toISOString();
      lastVerificationError = null;
      if (canUseCache) {
        setCachedReply(cacheKey, {
          reply: finalReply,
          model: MODEL_NAME,
          sources: retrieved.sources,
          relatedLessons: retrieved.relatedLessons
        });
      }
      emit({
        type: "done",
        model: MODEL_NAME,
        cached: false,
        sources: retrieved.sources,
        relatedLessons: retrieved.relatedLessons,
        verifiedAt: lastVerifiedAt
      });
    }
  } catch (err) {
    const info = classifyGeminiError(err);
    lastVerificationError = info.message;
    console.error("[PocketSaathi /api/chat/stream Error]", err instanceof Error ? err.message : err);
    emit({
      type: "error",
      code: info.code,
      message: info.message
    });
  } finally {
    if (!res.writableEnded) {
      res.end();
    }
  }
});
app.post("/api/chat", requireVerifiedUser, async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const uid = req.verifiedUser?.uid || "anon";
  if (!checkRateLimit(`chat:ip:${ip}`, 20) || !checkRateLimit(`chat:uid:${uid}`, 15)) {
    res.status(429).json({
      error: "TOO_MANY_REQUESTS",
      message: "You are sending messages too quickly. Please wait a minute and try again."
    });
    return;
  }
  const body = req.body;
  const rawMessage = typeof body?.message === "string" ? body.message.trim() : "";
  if (!rawMessage) {
    res.status(400).json({ error: "INVALID_MESSAGE", message: "Please enter a question before sending." });
    return;
  }
  if (rawMessage.length > 2e3) {
    res.status(400).json({ error: "MESSAGE_TOO_LONG", message: "Please keep your question under 2,000 characters." });
    return;
  }
  const safeHistory = sanitizeHistory(body?.history);
  const safeContext = sanitizeContext(body?.context);
  const language = safeContext?.language ?? "en";
  const retrieved = retrieveRelevantContext(rawMessage);
  const canUseCache = safeHistory.length === 0 && !/my score|my progress|recommend|for me/i.test(rawMessage);
  const cacheKey = normalizeCacheKey(rawMessage, language);
  if (canUseCache) {
    const cached = getCachedReply(cacheKey);
    if (cached) {
      res.json({
        reply: cached.reply,
        model: cached.model,
        cached: true,
        sources: cached.sources,
        relatedLessons: cached.relatedLessons
      });
      return;
    }
  }
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: "AI_NOT_CONFIGURED",
      message: "Live AI is not configured yet because GEMINI_API_KEY is not set on the server. Add GEMINI_API_KEY in your server environment (.env), or use the offline Ask FAQ page while offline."
    });
    return;
  }
  try {
    const systemInstruction = buildSystemInstruction(safeContext, retrieved);
    const contents = buildChatContents(safeHistory, rawMessage);
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents,
      config: {
        systemInstruction,
        temperature: 0.4,
        maxOutputTokens: 1024
      }
    });
    const reply = response.text?.trim();
    if (!reply) {
      res.status(502).json({
        error: "EMPTY_RESPONSE",
        message: "PocketSaathi AI returned an empty reply. Please rephrase your question and try again."
      });
      return;
    }
    lastVerifiedAt = (/* @__PURE__ */ new Date()).toISOString();
    lastVerificationError = null;
    if (canUseCache) {
      setCachedReply(cacheKey, {
        reply,
        model: MODEL_NAME,
        sources: retrieved.sources,
        relatedLessons: retrieved.relatedLessons
      });
    }
    res.json({
      reply,
      model: MODEL_NAME,
      cached: false,
      sources: retrieved.sources,
      relatedLessons: retrieved.relatedLessons,
      verifiedAt: lastVerifiedAt
    });
  } catch (err) {
    const info = classifyGeminiError(err);
    lastVerificationError = info.message;
    console.error("[PocketSaathi /api/chat Error]", err instanceof Error ? err.message : err);
    res.status(info.status).json({
      error: info.code,
      message: info.message
    });
  }
});
var serverFeedbackInbox = [];
var MAX_SERVER_FEEDBACK = 200;
var ADMIN_EMAIL = (process.env.ADMIN_EMAIL?.trim() || "javvajiseshukumar123@gmail.com").toLowerCase();
function getPublicFirebaseWebApiKey() {
  try {
    const cfgPath = path.resolve(__dirname, "firebase-applet-config.json");
    if (!fs.existsSync(cfgPath)) return null;
    const raw = JSON.parse(fs.readFileSync(cfgPath, "utf-8"));
    return typeof raw.apiKey === "string" && raw.apiKey.trim() ? raw.apiKey.trim() : null;
  } catch {
    return null;
  }
}
async function verifyFirebaseIdToken(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const idToken = authHeader.slice(7).trim();
  if (!idToken || idToken.length > 4096) {
    return null;
  }
  const webApiKey = getPublicFirebaseWebApiKey();
  if (!webApiKey) {
    return null;
  }
  try {
    const lookupRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(webApiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken })
      }
    );
    if (!lookupRes.ok) {
      return null;
    }
    const data = await lookupRes.json();
    const u = data.users?.[0];
    if (!u || !u.localId || !u.email || u.emailVerified !== true) {
      return null;
    }
    return { uid: u.localId, email: u.email.toLowerCase() };
  } catch {
    return null;
  }
}
async function requireVerifiedUser(req, res, next) {
  const verified = await verifyFirebaseIdToken(req);
  if (!verified) {
    res.status(401).json({
      error: "UNAUTHORIZED",
      code: "UNAUTHORIZED",
      message: "Please sign in with a verified email account to use PocketSaathi AI and live translation."
    });
    return;
  }
  req.verifiedUser = verified;
  next();
}
async function requireAdmin(req, res, next) {
  const verified = await verifyFirebaseIdToken(req);
  if (!verified) {
    res.status(401).json({
      error: "UNAUTHORIZED",
      message: "Please sign in with a verified Google account to access admin resources."
    });
    return;
  }
  if (verified.email !== ADMIN_EMAIL) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Your account does not have administrator privileges for PocketSaathi."
    });
    return;
  }
  req.adminUser = verified;
  next();
}
var VALID_FEEDBACK_CATEGORIES = /* @__PURE__ */ new Set(["feedback", "bug", "suggestion", "contact"]);
var VALID_FEEDBACK_STATUSES = /* @__PURE__ */ new Set(["new", "reviewed", "resolved"]);
app.post("/api/feedback", async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  if (!checkRateLimit(`fb:${ip}`, 10)) {
    res.status(429).json({
      error: "TOO_MANY_REQUESTS",
      message: "Too many submissions in a short time. Please wait a minute and try again."
    });
    return;
  }
  const body = req.body;
  const rawCategory = typeof body?.category === "string" ? body.category.trim().toLowerCase() : "feedback";
  const category = VALID_FEEDBACK_CATEGORIES.has(rawCategory) ? rawCategory : "feedback";
  const name = typeof body?.name === "string" ? body.name.trim().slice(0, 60) : "Guest Learner";
  const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const verified = await verifyFirebaseIdToken(req);
  const userEmail = verified?.email;
  const uid = verified?.uid;
  if (subject.length < 3 || subject.length > 120) {
    res.status(400).json({
      error: "INVALID_SUBJECT",
      message: "Subject must be between 3 and 120 characters."
    });
    return;
  }
  if (message.length < 10 || message.length > 2e3) {
    res.status(400).json({
      error: "INVALID_MESSAGE",
      message: "Message must be between 10 and 2,000 characters."
    });
    return;
  }
  const record = {
    id: `srvfb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    category,
    name: name || "Guest Learner",
    userEmail,
    uid,
    subject,
    message,
    status: "new",
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  serverFeedbackInbox.unshift(record);
  if (serverFeedbackInbox.length > MAX_SERVER_FEEDBACK) {
    serverFeedbackInbox.length = MAX_SERVER_FEEDBACK;
  }
  res.status(201).json({
    ok: true,
    id: record.id,
    createdAt: record.createdAt
  });
});
app.get("/api/admin/overview", requireAdmin, (req, res) => {
  const adminUser = req.adminUser;
  const configured = getApiKey() !== null;
  res.json({
    adminEmail: adminUser?.email ?? ADMIN_EMAIL,
    curriculum: {
      modules: MODULES.length,
      lessons: FEATURES.length,
      quizzes: QUIZ_PACKS.length,
      assessmentQuestions: ASSESSMENT_QUESTIONS.length,
      calculators: CALCULATORS.length,
      builtInFaqs: FAQ_ITEMS.length
    },
    ai: {
      configured,
      verified: configured && lastVerifiedAt !== null,
      model: MODEL_NAME,
      cacheEntries: RESPONSE_CACHE.size,
      lastVerifiedAt
    },
    serverFeedback: {
      total: serverFeedbackInbox.length,
      unread: serverFeedbackInbox.filter((f) => f.status === "new").length,
      storageNote: "Guest server submissions are held in bounded memory and reset on server restart. Signed-in submissions persist in Firestore."
    }
  });
});
app.get("/api/admin/feedback", requireAdmin, (_req, res) => {
  res.json({ items: serverFeedbackInbox });
});
app.patch("/api/admin/feedback/:id", requireAdmin, (req, res) => {
  const id = req.params.id;
  const rawStatus = typeof req.body?.status === "string" ? req.body.status.trim().toLowerCase() : "";
  if (!VALID_FEEDBACK_STATUSES.has(rawStatus)) {
    res.status(400).json({ error: "INVALID_STATUS", message: "Status must be new, reviewed, or resolved." });
    return;
  }
  const idx = serverFeedbackInbox.findIndex((item) => item.id === id);
  if (idx === -1) {
    res.status(404).json({ error: "NOT_FOUND", message: "Feedback entry not found." });
    return;
  }
  serverFeedbackInbox[idx].status = rawStatus;
  res.json({ ok: true, item: serverFeedbackInbox[idx] });
});
app.delete("/api/admin/feedback/:id", requireAdmin, (req, res) => {
  const id = req.params.id;
  const idx = serverFeedbackInbox.findIndex((item) => item.id === id);
  if (idx === -1) {
    res.status(404).json({ error: "NOT_FOUND", message: "Feedback entry not found." });
    return;
  }
  serverFeedbackInbox.splice(idx, 1);
  res.json({ ok: true });
});
async function startServer() {
  const isProd = process.env.NODE_ENV === "production";
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "NOT_FOUND", message: "API endpoint not found." });
  });
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    } else {
      app.get("*", (_req, res) => {
        res.status(500).send("Application build not found. Run npm run build first.");
      });
    }
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PocketSaathi 2.0 server running on http://0.0.0.0:${PORT}`);
    console.log(`Gemini API key configured: ${getApiKey() ? "yes" : "no (set GEMINI_API_KEY in Settings > Secrets)"}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
