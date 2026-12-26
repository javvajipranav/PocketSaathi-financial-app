import type { FeatureLesson } from '../types';
import { OFFICIAL_REFS } from './modules';

const { rbi, pmjdy, dicgc, npci, ncfe, sebi, cms, sachet } = OFFICIAL_REFS;

export const FEATURES_PART_1: FeatureLesson[] = [
  // MODULE 1: BANKING BASICS (1–10)
  {
    id: 'types-of-bank-accounts',
    number: 1,
    moduleId: 'banking-basics',
    title: 'Types of Bank Accounts',
    summary: 'Savings, current, salary, zero-balance BSBDA, and joint accounts explained simply.',
    category: 'Accounts',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Landmark',
    overview:
      'A bank account keeps your money safer than cash at home and lets you pay, receive, and earn interest. Banks offer different account types depending on whether you are saving personally, receiving a salary, or running a shop.',
    whyItMatters:
      'Choosing the wrong account can cause monthly minimum-balance penalties or stop you from accessing features needed for a business.',
    example:
      'Ramesh earns ₹18,000/month at a workshop. A zero-balance Basic Savings Bank Deposit Account (BSBDA) or salary account avoids the ₹2,000–₹10,000 monthly average balance penalty that regular private bank accounts charge.',
    steps: [
      'Match your need: personal savings (Savings), employer payouts (Salary), shop transactions (Current).',
      'Check the Monthly Average Balance (MAB) requirement before signing the form.',
      'Ask about free ATM withdrawals, cheque leaves, and SMS alert charges.',
      'For shared family expenses, consider a Joint Account with clear operating instructions ("Either or Survivor").',
    ],
    mistakes: [
      'Opening a high-MAB savings account without checking penalty charges.',
      'Mixing daily shop supplier payments inside a personal savings account.',
    ],
    safetyTip: 'Never share your blank signed cheques, ATM card, or internet banking login with anyone helping you open an account.',
    keyTakeaways: [
      'Savings accounts earn interest on idle money; current accounts do not.',
      'BSBDA / Jan Dhan accounts have zero minimum balance rules.',
      'Salary accounts may convert to regular accounts if salary stops for 3+ months.',
    ],
    references: [rbi, pmjdy],
  },
  {
    id: 'kyc-and-opening-account',
    number: 2,
    moduleId: 'banking-basics',
    title: 'KYC & Account Opening Process',
    summary: 'Officially valid documents, Video KYC, e-KYC, and periodic re-KYC rules.',
    category: 'Compliance',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'UserCheck',
    overview:
      'KYC stands for Know Your Customer. It is how banks verify your identity and address using Officially Valid Documents (OVDs) such as Passport, Driving Licence, Voter ID, NREGA job card, or Aadhaar (with consent), along with PAN or Form 60.',
    whyItMatters:
      'Incomplete KYC or ignoring a genuine periodic re-KYC notice can temporarily freeze withdrawals and digital transfers.',
    example:
      'Kavya opens an account using Video KYC from home in 10 minutes with her original PAN card and Aadhaar OTP verification—no paper photocopies needed.',
    steps: [
      'Carry original ID and address proof plus one passport photo if visiting a branch.',
      'Submit PAN or Form 60 if you do not have a PAN card yet.',
      'Verify your mobile number and email accurately to receive transaction alerts.',
      'Update KYC only at a branch, official bank app, or official website when notified.',
    ],
    mistakes: [
      'Clicking SMS or WhatsApp links claiming "Your account will be blocked in 2 hours, update KYC here."',
      'Using someone else’s mobile number for OTP alerts.',
    ],
    safetyTip: 'Banks never ask for KYC updates via WhatsApp video calls, remote-access apps, or unsolicited links.',
    keyTakeaways: [
      'KYC prevents identity theft and money laundering.',
      'Re-KYC is required periodically (usually every 2, 8, or 10 years by risk category).',
      'Always verify KYC notices through your bank’s official branch or toll-free number.',
    ],
    references: [rbi, pmjdy],
  },
  {
    id: 'passbook-and-bank-statements',
    number: 3,
    moduleId: 'banking-basics',
    title: 'Reading Passbooks & Bank Statements',
    summary: 'Understand debit, credit, running balance, UTR numbers, and cryptic codes.',
    category: 'Daily Banking',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'BookOpen',
    overview:
      'Your passbook or PDF statement is the official record of every rupee entering and leaving your account. Learning to read abbreviations like UPI, NEFT, IMPS, ECS, DR, and CR helps you spot errors or unauthorized charges early.',
    whyItMatters:
      'Unnoticed auto-debits, duplicate merchant charges, or annual card fees quietly drain thousands of rupees every year.',
    example:
      'While reviewing her monthly statement, Ananya notices "DR ₹299 — ECS" for an old app trial she forgot to cancel, saving ₹3,588/year once cancelled.',
    steps: [
      'Download or print your bank statement on the 1st of every month.',
      'Check DR (Debit = money out) and CR (Credit = money in) columns line by line.',
      'Note the UTR / RRN reference number for any disputed or failed transfer.',
      'Verify the closing balance matches your mental estimate and bank SMS alerts.',
    ],
    mistakes: [
      'Waiting six months before checking transactions or updating the passbook.',
      'Deleting bank SMS transaction alerts without reading them.',
    ],
    safetyTip: 'Report any unknown debit transaction to your bank immediately—reporting within 3 days limits your liability under RBI rules.',
    keyTakeaways: [
      'DR means money left your account; CR means money entered it.',
      'Every digital transfer carries a unique UTR or RRN reference number.',
      'A 5-minute monthly review catches leaks and fraud quickly.',
    ],
    references: [rbi],
  },
  {
    id: 'savings-interest-calculation',
    number: 4,
    moduleId: 'banking-basics',
    title: 'How Savings Interest Is Calculated',
    summary: 'Daily balance method, quarterly payouts, and real value after inflation.',
    category: 'Interest',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Percent',
    overview:
      'Banks calculate savings account interest on your daily closing balance—not on the lowest balance of the month—and typically credit it once every quarter (every 3 months).',
    whyItMatters:
      'Regular savings accounts usually pay 2.5%–4% per year, which is lower than typical inflation (~5%–6%). Keeping huge sums idle in savings silently loses buying power.',
    example:
      'If you keep ₹50,000 at 3% annual interest, you earn roughly ₹1,500 in a year (~₹375 per quarter). If inflation is 6%, those goods cost ₹3,000 more next year.',
    steps: [
      'Use your savings account for daily bills and 1 month of cash buffer.',
      'Check whether your bank offers sweep-in FD options for surplus balances.',
      'Remember Section 80TTA lets individuals claim deduction up to ₹10,000 on savings interest (Old Regime).',
    ],
    formula: 'Daily Interest = (Daily Closing Balance × Annual Rate) ÷ 365',
    mistakes: [
      'Assuming a 3% savings account keeps pace with rising grocery and education costs.',
      'Leaving lakhs of rupees untouched in a regular savings account for years.',
    ],
    safetyTip: 'Be skeptical of any unregulated app promising 15%–30% interest on a "savings wallet".',
    keyTakeaways: [
      'Interest accrues daily and usually credits quarterly.',
      'Compare sweep-in FDs or liquid funds once your buffer exceeds daily needs.',
      'Savings interest is taxable under Income from Other Sources.',
    ],
    references: [rbi, ncfe],
    relatedCalculatorId: 'simple-interest',
  },
  {
    id: 'fixed-deposits-and-rds',
    number: 5,
    moduleId: 'banking-basics',
    title: 'Fixed Deposits (FD) & Recurring Deposits (RD)',
    summary: 'Lock-in lump sums or save monthly safely with guaranteed returns and tax basics.',
    category: 'Deposits',
    level: 'Beginner',
    readMinutes: 5,
    icon: 'Lock',
    overview:
      'A Fixed Deposit (FD) lets you park a lump sum for a fixed tenure at a promised interest rate. A Recurring Deposit (RD) lets you deposit a fixed amount every month—ideal for salaried earners or students building discipline.',
    whyItMatters:
      'FDs and RDs give predictable returns without stock-market swings, making them reliable for short-term goals within 1–3 years.',
    example:
      'Saving ₹3,000/month in a 12-month RD at 6.8% gives roughly ₹37,350 at maturity—enough for an annual insurance premium or college exam fee without borrowing.',
    steps: [
      'Split large FDs into smaller ladders (e.g., 6, 12, 24 months) to avoid breaking the whole amount early.',
      'Check premature withdrawal penalties (often 0.5%–1% lower interest).',
      'Senior citizens typically receive 0.25%–0.50% extra interest.',
      'Submit Form 15G/15H only if your total annual income is below the taxable limit.',
    ],
    formula: 'FD Maturity = P × (1 + r/n)^(n × t)',
    mistakes: [
      'Locking your entire emergency fund into a non-callable 5-year tax-saver FD.',
      'Forgetting that FD interest is taxed at your income slab rate (TDS applies above threshold).',
    ],
    safetyTip: 'Check that the bank is RBI-scheduled so deposits qualify for DICGC insurance up to ₹5 lakh.',
    keyTakeaways: [
      'FD works for lump sums; RD works for monthly habit building.',
      'FD laddering balances liquidity with better interest rates.',
      'Always add a nominee to every FD and RD receipt.',
    ],
    references: [rbi, dicgc],
    relatedCalculatorId: 'compound-interest',
  },
  {
    id: 'atm-debit-card-safety',
    number: 6,
    moduleId: 'banking-basics',
    title: 'ATM & Debit Card Safety Rules',
    summary: 'Safe cash withdrawals, transaction limits, contactless controls, and card skimming checks.',
    category: 'Card Safety',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'CreditCard',
    overview:
      'A debit card spends money directly from your bank account. Managing daily spending limits and knowing how to spot tampered ATM slots keeps your savings safe from skimming or shoulder-surfing.',
    whyItMatters:
      'Unlike credit card disputes, stolen debit-card money leaves your bank account immediately while investigations take time.',
    example:
      'Harish turns off international usage and sets his domestic ATM cash limit to ₹5,000 inside his bank app, raising it briefly only when needed.',
    steps: [
      'Cover the keypad with your other hand while entering your 4-digit PIN.',
      'Gently check the card slot for loose plastic overlays or hidden pinhole cameras.',
      'Disable international and tap-to-pay features inside your bank app when unused.',
      'Block a lost card instantly through your bank app or 24×7 helpline.',
    ],
    mistakes: [
      'Accepting help from strangers standing inside the ATM booth.',
      'Writing your ATM PIN on the back of the card or saving it in contacts.',
    ],
    safetyTip: 'If an ATM fails to dispense cash but debits money, keep the slip and complain immediately—banks must auto-reverse within T+5 days.',
    keyTakeaways: [
      'Always shield your PIN and avoid distracted ATM exits.',
      'Use bank-app toggles to disable unused channels (ATM, POS, Online, International).',
      'Auto-reversal penalty applies if banks delay failed ATM refunds beyond T+5 working days.',
    ],
    references: [rbi],
  },
  {
    id: 'cheques-and-dd',
    number: 7,
    moduleId: 'banking-basics',
    title: 'Cheques, Account Payee & Demand Drafts',
    summary: 'How to write a safe cheque, prevent alteration, and understand bounce penalties.',
    category: 'Instruments',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'FileText',
    overview:
      'Even with UPI, cheques and Demand Drafts (DD) are still widely used for rent deposits, school fees, property deals, and business invoices. Writing them cleanly prevents fraud and legal bounce notices.',
    whyItMatters:
      'A bounced cheque attracts bank charges and can trigger legal action under Section 138 of the Negotiable Instruments Act.',
    example:
      'When giving a landlord a ₹25,000 deposit cheque, Meera draws two parallel lines on the top-left ("A/C Payee Only"), crosses out "or bearer", and writes the exact name without leaving gaps.',
    steps: [
      'Draw two parallel lines in the top-left corner and write "A/C Payee Only".',
      'Write the payee name clearly, draw a line after it, and strike through "or bearer".',
      'Write the amount in words ending with "Only" and figures with "/-" right after.',
      'Check the date (valid for 3 months) and ensure sufficient balance before handing it over.',
    ],
    mistakes: [
      'Signing a blank cheque for a lender, landlord, or agent.',
      'Leaving wide empty spaces before the written amount where digits could be added.',
    ],
    safetyTip: 'Use your bank’s Positive Pay System (PPS) for high-value cheques (₹50,000+ or as notified) to pre-confirm details.',
    keyTakeaways: [
      'Account-payee cheques can only be deposited into the named person’s bank account.',
      'Cheques are valid for 3 months from the date written.',
      'A Demand Draft is prepaid by the bank so it cannot bounce for insufficient funds.',
    ],
    references: [rbi],
  },
  {
    id: 'nomination-in-banking',
    number: 8,
    moduleId: 'banking-basics',
    title: 'Why Nomination Matters in Every Account',
    summary: 'Add or update nominees in savings accounts, FDs, and lockers in 2 minutes.',
    category: 'Protection',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Users',
    overview:
      'A nominee is the person authorized to receive the money or locker contents from the bank easily if the account holder passes away. Without a nominee, families face months of paperwork and legal succession certificates.',
    whyItMatters:
      'Billions of rupees sit unclaimed in Indian banks simply because families did not know about accounts or had no nominee recorded.',
    example:
      'After getting married, Suresh updates his savings account, FD, and PPF nominees online in 5 minutes and stores the account list in a family folder.',
    steps: [
      'Log in to your bank app or visit the branch to check "Nomination Status" on every account.',
      'Add full legal name, date of birth, and relationship of your chosen nominee.',
      'Review nominations after major life events (marriage, birth of a child, bereavement).',
      'Note that under Indian law, a nominee is a trustee for legal heirs unless specified in a will.',
    ],
    mistakes: [
      'Assuming a savings account nominee automatically covers your FDs or demat account.',
      'Leaving outdated or deceased relatives listed as nominees.',
    ],
    safetyTip: 'Check RBI’s UDGAM portal if your family ever needs to trace old unclaimed deposits across banks.',
    keyTakeaways: [
      'Nomination makes fund release faster and stress-free for family members.',
      'A nominee receives funds smoothly, while a Will decides final legal ownership.',
      'Every account, FD, locker, PF, and insurance policy needs its own nominee.',
    ],
    references: [rbi, ncfe],
  },
  {
    id: 'dicgc-deposit-insurance',
    number: 9,
    moduleId: 'banking-basics',
    title: 'Bank Deposit Insurance (DICGC ₹5 Lakh Rule)',
    summary: 'How your money stays protected if a scheduled bank ever fails.',
    category: 'Protection',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Shield',
    overview:
      'DICGC (Deposit Insurance and Credit Guarantee Corporation), a subsidiary of RBI, insures bank deposits—savings, fixed, current, and recurring—up to ₹5 lakh per depositor per bank (including principal and interest).',
    whyItMatters:
      'If you hold ₹12 lakh across an FD and savings account in the same bank, only ₹5 lakh is insured by DICGC. Splitting larger reserves across two insured banks protects more.',
    example:
      'Deepa and her husband keep ₹4.5 lakh in Bank A and ₹4.5 lakh in Bank B, keeping their entire ₹9 lakh emergency and FD reserve within DICGC insurance coverage.',
    steps: [
      'Verify your bank is listed as insured on the official DICGC website.',
      'Remember the ₹5 lakh cap combines ALL accounts held in the same right and capacity at the same bank.',
      'Separate deposits across banks if your safe savings exceed ₹5 lakh.',
    ],
    mistakes: [
      'Thinking each FD receipt in the same bank gets a separate ₹5 lakh cover.',
      'Assuming cooperative credit societies not registered as banks have DICGC cover.',
    ],
    safetyTip: 'Check the bank’s RBI license status before trusting unusually high FD interest rates at small unknown entities.',
    keyTakeaways: [
      '₹5 lakh limit includes both principal and accrued interest.',
      'Limit applies per depositor, per bank (all branches combined).',
      'Always verify DICGC membership for small or cooperative banks.',
    ],
    references: [dicgc, rbi],
  },
  {
    id: 'ifsc-micr-banking-codes',
    number: 10,
    moduleId: 'banking-basics',
    title: 'IFSC, MICR & Branch Codes Explained',
    summary: 'Decode the 11-character IFSC and 9-digit MICR numbers printed on your cheque.',
    category: 'Daily Banking',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Hash',
    overview:
      'IFSC (Indian Financial System Code) is an 11-character code identifying a specific bank branch for online transfers (NEFT/IMPS/RTGS). MICR is a 9-digit code at the bottom of a cheque used for fast automated clearing.',
    whyItMatters:
      'Entering the wrong IFSC code or account number can send money to the wrong branch or delay an urgent payment.',
    example:
      'In "SBIN0001234", the first 4 letters (SBIN) identify State Bank of India, the 5th character is always zero (0), and the last 6 digits (001234) identify the branch.',
    steps: [
      'Always find IFSC directly from your passbook, cheque leaf, or bank’s official website.',
      'Double-check merged bank IFSC codes (some old banks updated codes after mergers).',
      'Note the 5th character of every IFSC code is always the digit "0" (zero), not the letter "O".',
    ],
    mistakes: [
      'Typing the letter "O" instead of zero "0" in the 5th position.',
      'Copying IFSC codes from random unverified third-party directories.',
    ],
    safetyTip: 'Test a brand-new bank transfer with ₹10–₹100 first to confirm the recipient receives it safely.',
    keyTakeaways: [
      'IFSC has 11 characters: 4 letters + 0 + 6 branch characters.',
      'MICR helps cheque-clearing machines read city, bank, and branch.',
      'Always confirm account details with a tiny test transfer for large sums.',
    ],
    references: [rbi, npci],
  },

  // MODULE 2: DIGITAL PAYMENTS & UPI (11–20)
  {
    id: 'what-is-upi',
    number: 11,
    moduleId: 'digital-payments',
    title: 'How UPI Works (VPAs, Apps & PIN)',
    summary: 'Send money 24×7 straight between bank accounts without sharing account numbers.',
    category: 'UPI',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Smartphone',
    overview:
      'UPI (Unified Payments Interface), built by NPCI, links your bank account to a simple ID (like name@bank) so you can send or receive money instantly 24×7 from a smartphone without fees for personal transfers.',
    whyItMatters:
      'Understanding how UPI connects to your SIM card and bank account prevents costly mistakes and keeps you independent from cash shortages.',
    example:
      'Sunita pays ₹85 for vegetables by scanning the shop’s QR code, confirming the shop name displayed on screen, and entering her 4- or 6-digit UPI PIN.',
    steps: [
      'Install a trusted UPI app directly from Google Play Store or Apple App Store.',
      'Verify the SIM card linked to your bank account is inside your phone.',
      'Set a unique UPI PIN—different from your phone lock screen or ATM PIN.',
      'Always check the receiver’s verified legal name on screen before entering your PIN.',
    ],
    mistakes: [
      'Confusing your UPI PIN with a password needed to receive money.',
      'Setting an obvious PIN like your birth year or "1234".',
    ],
    safetyTip: 'Golden Rule: You ONLY enter your UPI PIN to SEND money from your account—NEVER to receive money, refunds, or lottery prizes.',
    keyTakeaways: [
      'UPI works 24×7 including Sundays and bank holidays.',
      'You never need your UPI PIN to receive funds.',
      'Personal bank-to-bank UPI transfers have zero transaction charges.',
    ],
    references: [npci, rbi],
  },
  {
    id: 'qr-code-payment-safety',
    number: 12,
    moduleId: 'digital-payments',
    title: 'QR Code Payment Safety & Scam Red Flags',
    summary: 'How to spot tampered stickers, fake screenshots, and collect-request traps.',
    category: 'Safety',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'QrCode',
    overview:
      'QR codes turn a shopkeeper’s UPI ID into a scannable square. While fast and safe, scammers sometimes paste fake stickers over shop codes or send collect requests claiming you will receive cash.',
    whyItMatters:
      'One careless PIN entry on a fake "refund" QR code drains your account instantaneously.',
    example:
      'When selling an old study table online, Vikram rejects a buyer’s WhatsApp QR code saying "Scan and enter PIN to receive ₹4,000"—knowing scanning to receive is always a scam.',
    steps: [
      'Confirm the receiver name shown in your app matches the shop or person before paying.',
      'Inspect physical QR stickers for signs of being pasted over an older label.',
      'Never rely on a customer’s payment screenshot alone—confirm inside your own bank SMS or app.',
      'Decline unexpected "Collect / Pay Request" pop-ups from unknown contacts.',
    ],
    mistakes: [
      'Scanning a QR code sent over WhatsApp to "receive" a refund or sale payment.',
      'Rushing through the payment screen without reading the merchant name.',
    ],
    safetyTip: 'If a stranger sends a QR code promising to credit money to you, block and report them immediately.',
    keyTakeaways: [
      'Scanning a QR code always initiates a payment out, never money in.',
      'Shopkeepers should wait for official soundbox or bank-app credit alerts.',
      'Always double-check the rupee amount (avoid extra zeros like ₹5000 instead of ₹500).',
    ],
    references: [npci, rbi],
  },
  {
    id: 'neft-rtgs-imps-guide',
    number: 13,
    moduleId: 'digital-payments',
    title: 'NEFT vs IMPS vs RTGS Explained',
    summary: 'Pick the right bank transfer rail based on amount, speed, and fees.',
    category: 'Transfers',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'ArrowLeftRight',
    overview:
      'Beyond UPI (usually capped at ₹1 lakh/day for most transfers), Indian banks offer NEFT, IMPS, and RTGS for online account-to-account transfers.',
    whyItMatters:
      'Knowing which method to use avoids delays when paying college fees, rent deposits, property advances, or supplier invoices.',
    example:
      'To pay a ₹3.5 lakh hospital deposit instantly, Arjun uses RTGS (minimum ₹2 lakh, real-time settlement, no upper cap). For ₹40,000 urgent rent, he uses IMPS or UPI.',
    steps: [
      'Use UPI for quick everyday payments up to ₹1 lakh (higher for select categories like hospitals/education).',
      'Use IMPS for urgent transfers up to ₹5 lakh, available 24×7.',
      'Use NEFT for any amount with zero online fees (settles in half-hourly batches 24×7).',
      'Use RTGS for high-value real-time transfers of ₹2 lakh and above.',
    ],
    mistakes: [
      'Trying to send ₹2.5 lakh through standard daily UPI when RTGS/NEFT is required.',
      'Skipping the cooling period or test ₹10 transfer when adding a brand-new beneficiary.',
    ],
    safetyTip: 'Verify beneficiary account numbers twice; banks credit funds primarily by account number, not just the nickname you typed.',
    keyTakeaways: [
      'NEFT: Any amount, half-hourly batches, free online.',
      'IMPS: Instant 24×7 up to ₹5 lakh (small fee may apply).',
      'RTGS: Instant 24×7 for ₹2 lakh and above.',
    ],
    references: [rbi, npci],
  },
  {
    id: 'bill-payments-bbps',
    number: 14,
    moduleId: 'digital-payments',
    title: 'Paying Electricity, Water & Gas Bills (BBPS)',
    summary: 'Use Bharat BillPay safely for utilities, FASTag, and mobile recharges with receipts.',
    category: 'Bills',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Zap',
    overview:
      'Bharat Bill Payment System (BBPS) lets you pay electricity, water, piped gas, broadband, DTH, FASTag, and loan EMIs from one standardized platform inside trusted bank or UPI apps with instant official confirmation.',
    whyItMatters:
      'Using official BBPS billers stops you from paying fake lookalike utility websites and keeps every receipt stored digitally.',
    example:
      'Every 5th of the month, Priya fetches her electricity bill by entering her Consumer Number inside her bank app, verifies the amount matches the SMS from her power board, and downloads the receipt.',
    steps: [
      'Open the Bill Pay / BBPS section in your official bank app or trusted UPI app.',
      'Select your exact state electricity board or utility provider.',
      'Enter your Consumer / CA Number carefully and fetch the live bill.',
      'Save the BBPS transaction ID or screenshot as proof of payment.',
    ],
    mistakes: [
      'Clicking SMS links warning "Electricity will be disconnected tonight—pay via this phone number."',
      'Searching Google for customer-care numbers and calling fake helpline listings.',
    ],
    safetyTip: 'Never pay a utility bill by transferring to a personal mobile number or downloading an APK sent over SMS.',
    keyTakeaways: [
      'BBPS gives standardized, instant confirmation receipts.',
      'Fetch your bill inside the app before paying to confirm the customer name.',
      'Set calendar reminders 3 days before due dates to avoid late penalties.',
    ],
    references: [npci, rbi],
  },
  {
    id: 'upi-autopay-mandates',
    number: 15,
    moduleId: 'digital-payments',
    title: 'Managing UPI AutoPay & Standing Instructions',
    summary: 'Control recurring SIPs, OTT subscriptions, and cancel unused mandates cleanly.',
    category: 'Subscriptions',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Repeat',
    overview:
      'UPI AutoPay and e-mandates let merchants debit recurring amounts automatically—useful for mutual fund SIPs, utility bills, and OTT apps, but dangerous if forgotten.',
    whyItMatters:
      'Small ₹199 or ₹499 monthly subscriptions quietly multiply into ₹10,000+ of wasted money every year when left active.',
    example:
      'Nikhil checks his UPI app’s "AutoPay / Mandates" tab once a quarter and cancels two unused music and cloud-storage trials, recovering ₹420 every month.',
    steps: [
      'Review the mandate cap amount, frequency, and end date before approving.',
      'Never confuse an auto-pay mandate prompt with a one-time payment.',
      'Audit all active mandates inside your UPI app every 3 months.',
      'Cancel the mandate inside BOTH the app AND your bank/UPI app when ending a service.',
    ],
    mistakes: [
      'Uninstalling an app and assuming the recurring subscription automatically stopped.',
      'Approving a ₹15,000 mandate limit when the trial only costs ₹2.',
    ],
    safetyTip: 'Under RBI rules, you must receive a pre-debit notification at least 24 hours before most recurring card/UPI charges.',
    keyTakeaways: [
      'Deleting an app does not cancel its payment mandate.',
      'Always set the lowest realistic mandate end-date or amount cap.',
      'Audit active mandates every quarter as part of your budget check.',
    ],
    references: [npci, rbi],
  },
  {
    id: 'upi-lite-offline-payments',
    number: 16,
    moduleId: 'digital-payments',
    title: 'UPI Lite & Feature-Phone Payments (UPI 123PAY)',
    summary: 'PIN-less small payments and UPI access even without internet or a smartphone.',
    category: 'Inclusion',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'WifiOff',
    overview:
      'UPI Lite keeps a tiny pre-loaded balance (up to small daily limits) on your app for super-fast PIN-less chai/bus payments without cluttering your bank statement. UPI 123PAY lets non-smartphone feature-phone users make UPI payments by voice call or missed call.',
    whyItMatters:
      'Makes digital payments reliable in crowded markets, low-network rural areas, and for elders using basic keypad phones.',
    example:
      'Mrs. Lakshmi uses UPI 123PAY on her keypad phone in her village to check her balance and pay ₹250 to the local pharmacy safely without relying on mobile data.',
    steps: [
      'For smartphone small-value speed, load ₹500–₹1,000 into UPI Lite inside your app.',
      'Keep the main UPI account PIN-protected for larger transfers.',
      'For keypad phones, register using your bank’s UPI 123PAY IVR helpline number.',
    ],
    mistakes: [
      'Treating a convenience wallet balance as an interest-earning savings account.',
      'Skipping app lock security on a phone with UPI Lite enabled.',
    ],
    safetyTip: 'Because UPI Lite skips PIN entry for tiny spends, always keep a strong phone screen lock enabled.',
    keyTakeaways: [
      'UPI Lite keeps your bank statement clean of ₹10–₹50 micro-transactions.',
      'UPI 123PAY expands safe digital banking to feature-phone users.',
      'Both are official NPCI-backed facilities.',
    ],
    references: [npci],
  },
  {
    id: 'failed-transaction-resolution',
    number: 17,
    moduleId: 'digital-payments',
    title: 'Failed Transactions & Refund Timelines',
    summary: 'What to do when money is debited but the merchant says payment failed.',
    category: 'Disputes',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'RotateCcw',
    overview:
      'Sometimes network glitches debit your account while showing "Pending" or "Failed" to the merchant. Under RBI’s Turnaround Time (TAT) framework, failed digital transfers must auto-reverse automatically within fixed days.',
    whyItMatters:
      'Knowing official deadlines prevents panic and ensures you claim ₹100/day delay compensation if banks miss mandated refund windows.',
    example:
      'Riya’s ₹1,200 UPI payment is debited, but the shop doesn’t receive it. She saves the UTR number, avoids searching Google for help numbers, and raises a dispute inside her UPI app—the bank reverses it within T+1 day.',
    steps: [
      'Wait a few minutes and check bank SMS/statement before paying a second time.',
      'Note the UTR / Transaction ID, date, amount, and receiver ID.',
      'Raise a dispute strictly inside your official UPI or bank app.',
      'If unresolved after 30 days, escalate free to the RBI Integrated Ombudsman (cms.rbi.org.in).',
    ],
    mistakes: [
      'Searching Google for "UPI refund helpline" (often controlled by scammers).',
      'Downloading remote-support apps like AnyDesk when someone offers to "speed up your refund".',
    ],
    safetyTip: 'No genuine bank employee ever needs a screen-sharing app or OTP to process a failed-transaction refund.',
    keyTakeaways: [
      'Typical auto-reversal: UPI T+1 day; IMPS T+1 day; ATM T+5 days.',
      'Banks owe ₹100/day compensation for delays beyond RBI’s TAT window.',
      'Always use official in-app dispute buttons, never search-engine numbers.',
    ],
    references: [rbi, npci],
  },
  {
    id: 'digital-wallets-vs-bank',
    number: 18,
    moduleId: 'digital-payments',
    title: 'Prepaid Wallets vs Direct Bank Accounts',
    summary: 'Understand cashback traps, wallet KYC limits, and zero-interest balances.',
    category: 'Wallets',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Wallet',
    overview:
      'Prepaid wallets (PPIs) hold money you load in advance for quick checkouts, transit cards, or meal passes. Unlike bank savings accounts, wallet balances normally earn 0% interest and carry transfer limits.',
    whyItMatters:
      'Leaving extra money stranded inside multiple wallets exposes you to lost interest, transfer fees, and expiry hassles.',
    example:
      'Instead of keeping ₹4,000 scattered across three food and ride wallets, Karthik links UPI directly to his savings account so his money keeps earning interest until the exact second he pays.',
    steps: [
      'Keep only small, immediate spend amounts in prepaid wallets or transit cards.',
      'Check if bank-to-wallet refunds get stuck unless full KYC is completed.',
      'Close unused wallets once balances are spent or withdrawn.',
    ],
    mistakes: [
      'Loading large emergency savings into shopping wallets for small cashback coupons.',
      'Forgetting unused gift-card or wallet balances until they expire.',
    ],
    safetyTip: 'Prefer RBI-authorized wallets and bank-linked UPI rather than storing cards on unfamiliar checkout websites.',
    keyTakeaways: [
      'Wallet balances earn zero interest and are less flexible than bank accounts.',
      'Full KYC is required to transfer funds from most wallets back to your bank.',
      'Always compare real rupee value over shiny cashback stickers.',
    ],
    references: [rbi, npci],
  },
  {
    id: 'safe-online-shopping-cards',
    number: 19,
    moduleId: 'digital-payments',
    title: 'Card Tokenization & Safe Online Checkout',
    summary: 'Verify HTTPS, avoid saving CVV, and spot fake discount stores online.',
    category: 'Online Shopping',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'ShoppingBag',
    overview:
      'RBI’s card tokenization replaces your real 16-digit card number on shopping sites with a unique encrypted token, drastically lowering the risk if a merchant database gets leaked.',
    whyItMatters:
      'Fake social-media ads advertising 90% off phones or branded shoes steal card details or deliver empty boxes.',
    example:
      'Before ordering a jacket from a new website, Pooja checks the exact domain spelling, reads independent reviews, uses tokenized checkout or COD, and avoids entering card info over public Wi-Fi.',
    steps: [
      'Check the URL spelling carefully and confirm it starts with https://.',
      'Consent to card tokenization only on reputable, high-trust platforms.',
      'Never use public cafe/station Wi-Fi for banking or card checkouts.',
      'Use separate virtual/lower-limit cards or UPI when testing a new merchant.',
    ],
    mistakes: [
      'Trusting unbelievable Instagram ads offering flagship electronics for ₹999.',
      'Sending photos of the front and back of your card to customer support.',
    ],
    safetyTip: 'Your CVV (3 digits on the back) and OTP are strictly private—never share them even after ordering.',
    keyTakeaways: [
      'Tokenization protects your real card number from merchant data breaches.',
      'Avoid public Wi-Fi for any financial transaction.',
      'If a deal looks unrealistically cheap, verify the merchant first.',
    ],
    references: [rbi],
  },
  {
    id: 'digital-payment-limits-controls',
    number: 20,
    moduleId: 'digital-payments',
    title: 'Setting Transaction Limits & Two-Factor Security',
    summary: 'Daily UPI, net banking, and card caps that shrink your maximum fraud exposure.',
    category: 'Safety',
    level: 'Intermediate',
    readMinutes: 3,
    icon: 'Sliders',
    overview:
      'Most modern banking apps let you customize daily spending limits separately for ATM cash, online shopping, domestic taps, and international use. Lower limits act as a built-in safety brake.',
    whyItMatters:
      'Even if a card number leaks, a sensible ₹5,000 daily online cap prevents a catastrophic ₹1,00,000 drain.',
    example:
      'After helping his father set up mobile banking, Arun locks international card usage off, sets daily debit limit to ₹10,000, and enables biometric app lock on both phone and UPI app.',
    steps: [
      'Enable device lock + separate app lock on every banking and UPI app.',
      'Set daily card and net-banking limits to match your normal monthly spend.',
      'Turn off unused international or tap-and-pay channels by default.',
      'Keep SMS and email alerts enabled for every rupee (not just ₹1,000+).',
    ],
    mistakes: [
      'Leaving maximum ₹2 lakh/day default limits enabled when you rarely spend ₹5,000.',
      'Turning off low-value transaction alerts to "reduce notifications".',
    ],
    safetyTip: 'Scammers often test a stolen card with ₹10–₹50 debits first—instant alerts let you freeze the card before big hits.',
    keyTakeaways: [
      'Custom limits cap potential loss even during a breach.',
      'Small test alerts are your earliest warning signal.',
      'Never share OTPs or approve unexpected 2FA prompts.',
    ],
    references: [rbi, npci],
  },

  // MODULE 3: SAVING & SMART BUDGETING (21–30)
  {
    id: 'needs-vs-wants',
    number: 21,
    moduleId: 'saving-budgeting',
    title: 'Needs vs Wants: Smart Spending Clarity',
    summary: 'Separate essential living costs from lifestyle upgrades without feeling deprived.',
    category: 'Mindset',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Scale',
    overview:
      'A "Need" is required for health, shelter, work, or safety (rent, basic groceries, electricity, school fees). A "Want" improves comfort or fun (eating out, upgraded phones, weekend trips).',
    whyItMatters:
      'Budgeting isn’t about banning fun—it’s about funding needs and savings first so wants never push you into debt.',
    example:
      'A simple commuter phone or modest pair of shoes is a need; upgrading to a ₹70,000 flagship phone on EMI purely for status is a want.',
    steps: [
      'List last month’s expenses and label every item N (Need) or W (Want).',
      'Spot "grey-zone" upgrades (e.g., cooking gas = Need; food delivery 5 times/week = Want).',
      'Use the 48-hour rule before buying any non-essential item above ₹1,000.',
    ],
    mistakes: [
      'Calling convenience upgrades or peer-pressure purchases "needs".',
      'Making a budget so strict that you abandon it after two weeks.',
    ],
    safetyTip: 'Be wary of "Zero-Cost EMI" labels—they make wants feel cheap even when they eat future savings.',
    keyTakeaways: [
      'Needs keep life running; wants make life enjoyable.',
      'Pausing 48 hours removes most impulse purchases.',
      'Planned guilt-free fun keeps a budget sustainable.',
    ],
    references: [ncfe],
  },
  {
    id: '50-30-20-budget-rule',
    number: 22,
    moduleId: 'saving-budgeting',
    title: 'The 50 / 30 / 20 Budgeting Rule',
    summary: 'Divide monthly take-home pay into Needs, Wants, and Savings effortlessly.',
    category: 'Budgeting',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'PieChart',
    overview:
      'The 50/30/20 rule is the simplest starting framework for monthly income: 50% for Needs (rent, groceries, bills, EMIs), 30% for Wants (dining, hobbies, travel), and 20% for Savings & Debt Repayment.',
    whyItMatters:
      'Gives instant clarity without tracking 50 micro-categories. If rent is high in a metro city, adjust to 60/20/20—what matters is protecting your savings share first.',
    example:
      'On a ₹40,000 take-home salary: ₹20,000 goes to essentials, ₹12,000 to lifestyle & family fun, and ₹8,000 goes automatically to savings/SIP on payday.',
    steps: [
      'Calculate your true monthly take-home income after taxes and PF.',
      'Automate the 20% savings transfer on the 2nd of every month.',
      'Adjust ratios realistically for low-income or high-rent cities (e.g., 65/15/20).',
      'Review actual totals at month-end and tweak once.',
    ],
    formula: 'Savings = Take-Home Income − (Needs + Wants) — Best done FIRST!',
    mistakes: [
      'Saving only "whatever is left over" at the end of the month.',
      'Forgetting irregular annual bills (insurance, festivals, school fees).',
    ],
    safetyTip: 'Never share your full monthly budget spreadsheet or bank balance publicly on social media.',
    keyTakeaways: [
      'Pay yourself first by automating savings right after payday.',
      'Ratios are starting guides, not rigid laws—adjust to your life stage.',
      'Even 10% saved consistently builds powerful momentum.',
    ],
    references: [ncfe],
    relatedCalculatorId: 'budget',
  },
  {
    id: 'zero-based-and-envelope',
    number: 23,
    moduleId: 'saving-budgeting',
    title: 'Zero-Based & Envelope Budgeting Methods',
    summary: 'Give every single rupee a clear job before the month begins.',
    category: 'Budgeting',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Layers',
    overview:
      'In zero-based budgeting, Income minus every planned category (including savings and fun money) equals zero—every rupee has a purpose. The Envelope Method pairs this with separate digital buckets or cash envelopes for groceries, fuel, and outings.',
    whyItMatters:
      'Especially powerful for households with variable incomes, freelance earnings, or small shopkeepers who otherwise wonder "Where did all the cash go?"',
    example:
      'A family earmarks separate envelopes: ₹6,000 groceries, ₹2,500 utilities, ₹2,000 school supplies, ₹3,000 emergencies, ₹1,500 outings. When the outings envelope is empty, dining out pauses until next month.',
    steps: [
      'Start with your guaranteed base income (use your lowest recent month if variable).',
      'Assign fixed costs, savings goals, and variable envelopes until ₹0 remains unassigned.',
      'Move surplus from extra good months into an Income Buffer envelope.',
      'Track envelope balances once a week—takes under 5 minutes.',
    ],
    mistakes: [
      'Thinking "zero-based" means spending your balance down to zero.',
      'Constantly borrowing from the Emergency envelope for weekend treats.',
    ],
    safetyTip: 'Prefer separate bank accounts or sweep buckets over keeping huge sums of physical cash envelopes at home.',
    keyTakeaways: [
      'Every rupee receives a job—saving, spending, or investing.',
      'Works brilliantly for irregular/freelance cash flow.',
      'Weekly 5-minute check-ins beat stressful month-end regret.',
    ],
    references: [ncfe],
    relatedCalculatorId: 'budget',
  },
  {
    id: 'building-emergency-fund',
    number: 24,
    moduleId: 'saving-budgeting',
    title: 'Building Your 3–6 Month Emergency Fund',
    summary: 'Protect yourself against job loss, medical bills, or urgent repairs without debt.',
    category: 'Safety Net',
    level: 'Beginner',
    readMinutes: 5,
    icon: 'Umbrella',
    overview:
      'An emergency fund is safe, quickly accessible money kept solely for real emergencies—sudden illness, job loss, urgent home repair, or family travel. Aim for 3 months of essential expenses (6+ months if self-employed or sole earner).',
    whyItMatters:
      'Without an emergency cushion, one surprise ₹30,000 hospital bill forces people onto 36% APR credit cards or predatory loan apps.',
    example:
      'If essential monthly expenses are ₹20,000, a starter goal is ₹20,000 (1 month), then ₹60,000 (3 months), and finally ₹1,20,000 (6 months) split between savings and sweep-in FD/liquid funds.',
    steps: [
      'Add up ONLY essential monthly survival costs (rent, food, bills, EMIs, school fees).',
      'Start with a realistic mini-goal of ₹10,000–₹25,000 first.',
      'Keep it separate from your daily UPI spending account so you aren’t tempted.',
      'Refill the fund immediately after using it for a real emergency.',
    ],
    formula: 'Target Emergency Fund = Monthly Essential Expenses × 3 to 6',
    mistakes: [
      'Investing your emergency fund in volatile stocks or crypto.',
      'Dipping into it for festival sales, vacations, or phone upgrades.',
    ],
    safetyTip: 'Liquidity and safety matter far more than chasing an extra 2% return on your emergency fund.',
    keyTakeaways: [
      'Emergency funds are insurance against high-interest debt.',
      'Build in layers: 1 month → 3 months → 6 months.',
      'Store in safe, instant-access places (savings account, FD, liquid fund).',
    ],
    references: [ncfe, rbi],
    relatedCalculatorId: 'savings-goal',
  },
  {
    id: 'pay-yourself-first',
    number: 25,
    moduleId: 'saving-budgeting',
    title: 'Automating Savings ("Pay Yourself First")',
    summary: 'Remove willpower from the equation with payday auto-transfers.',
    category: 'Habits',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'CalendarCheck',
    overview:
      'Humans naturally spend whatever balance looks visible in their account. "Pay Yourself First" flips the habit: automate your savings transfer on the day income arrives, then live comfortably on the remaining amount.',
    whyItMatters:
      'Consistency beats occasional big bursts. Automated ₹2,000/month beats sporadic promises to save ₹10,000 "next month."',
    example:
      'Rohan’s salary lands on the 1st. On the 2nd, an automatic RD/SIP transfers ₹5,000 to a second bank account—so he effortlessly saves ₹60,000 a year without feeling stressed.',
    steps: [
      'Set auto-debit date 2–3 days after your regular salary or income credit date.',
      'Start small (even 5%–10%) so auto-debits never bounce.',
      'Increase your auto-savings by 5%–10% every year when income rises.',
    ],
    mistakes: [
      'Setting the auto-debit date on the 1st when salary sometimes arrives on the 3rd (causes bounce fees).',
      'Keeping daily spending and long-term savings in the exact same account.',
    ],
    safetyTip: 'Keep a small ₹2,000–₹5,000 cushion in the source account to prevent ECS/auto-debit return penalties.',
    keyTakeaways: [
      'Automation removes daily decision fatigue.',
      'Out of sight really helps savings stay untouched.',
      'Step up savings automatically after every raise.',
    ],
    references: [ncfe],
    relatedCalculatorId: 'savings-goal',
  },
  {
    id: 'tracking-daily-expenses',
    number: 26,
    moduleId: 'saving-budgeting',
    title: 'Simple Ways to Track Daily Expenses',
    summary: 'Pocket notebooks, weekly SMS reviews, and category buckets without burnout.',
    category: 'Tracking',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'ClipboardList',
    overview:
      'Most people underestimate small cash and UPI spends like tea, snacks, autos, and delivery fees by 30%–40%. Tracking doesn’t require complicated spreadsheets—just a quick daily or weekly log.',
    whyItMatters:
      'A ₹120/day unnoticed habit adds up to ₹43,800 in a single year—more than enough for a family holiday or emergency buffer.',
    example:
      'By logging only UPI transactions every Sunday evening into 4 categories (Food, Travel, Bills, Other), Sneha discovers she spent ₹4,600 on food delivery alone last month.',
    steps: [
      'Choose one friction-free tool: small diary, phone notes, or bank statement export.',
      'Use just 4–6 broad categories so you don’t quit.',
      'Set a 10-minute "Money Sunday" review every week.',
    ],
    mistakes: [
      'Creating 25 tiny categories and quitting by Day 4.',
      'Feeling guilty about past spending instead of adjusting next week.',
    ],
    safetyTip: 'Avoid third-party expense apps that demand your SMS inbox permission or bank login passwords.',
    keyTakeaways: [
      'Awareness naturally reduces wasteful spending by 10%–20%.',
      'Broad categories are easier to stick with long-term.',
      'Never hand bank passwords to expense-tracker apps.',
    ],
    references: [ncfe],
  },
  {
    id: 'sinking-funds-irregular-expenses',
    number: 27,
    moduleId: 'saving-budgeting',
    title: 'Sinking Funds for Planned Big Expenses',
    summary: 'Save monthly for school fees, festivals, repairs, and insurance renewals.',
    category: 'Planning',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Target',
    overview:
      'A sinking fund is money set aside gradually each month for a KNOWN upcoming expense—not a surprise emergency. Think Diwali gifts, annual car insurance, laptop replacement, or college tuition.',
    whyItMatters:
      'Stops predictable annual bills from feeling like sudden crises or forcing you onto loans.',
    example:
      'Knowing her scooter insurance (₹2,400) and sister’s wedding gift (₹9,600) total ₹12,000 in 12 months, Maya sets aside ₹1,000/month in an RD so the full cash is ready stress-free.',
    steps: [
      'List all non-monthly costs coming in the next 12 months.',
      'Divide each cost by the months remaining until it’s due.',
      'Add that monthly figure into your budget as a regular line item.',
    ],
    formula: 'Monthly Sinking Fund = Expected Expense ÷ Months Remaining',
    mistakes: [
      'Calling annual insurance renewals or festival shopping "emergencies".',
      'Forgetting annual maintenance, property tax, or school admission dates.',
    ],
    safetyTip: 'Short-term RDs or bank sub-accounts keep sinking funds separate from impulse spending.',
    keyTakeaways: [
      'Expected ≠ Emergency. Plan for predictable irregular bills.',
      'Small monthly contributions feel far lighter than one huge bill.',
      'Protects your real emergency fund from getting drained.',
    ],
    references: [ncfe],
    relatedCalculatorId: 'savings-goal',
  },
  {
    id: 'cutting-silent-money-leaks',
    number: 28,
    moduleId: 'saving-budgeting',
    title: 'Spotting Silent Money Leaks & Impulse Traps',
    summary: 'Beat flash sales, unused subscriptions, late fees, and delivery markups.',
    category: 'Smart Spending',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Scissors',
    overview:
      'Silent leaks are tiny, repeated charges that don’t feel painful individually—convenience fees, overlapping OTT apps, ATM non-network charges, late bill penalties, and "free delivery" top-up items.',
    whyItMatters:
      'Plugging ₹2,500/month in silent leaks frees up ₹30,000/year without reducing your actual happiness or standard of living.',
    example:
      'Unsubscribing from 3 unused apps, paying bills 3 days early, and checking grocery prices saves the Verma household ₹2,850 every month.',
    steps: [
      'Cancel any recurring subscription you haven’t used in the past 30 days.',
      'Remove saved cards from shopping apps to add healthy buying friction.',
      'Unsubscribe from promotional sale emails and disable flash-sale notifications.',
      'Compare total cart cost (including platform and delivery fees) before ordering.',
    ],
    mistakes: [
      'Spending ₹400 extra just to unlock a "free delivery" coupon.',
      'Ignoring ₹20–₹50 recurring charges as "too small to bother".',
    ],
    safetyTip: 'Never click urgency timers ("Only 2 left! 90% off!") from unknown stores.',
    keyTakeaways: [
      'Small recurring leaks compound into huge annual losses.',
      'Adding 10 seconds of friction stops impulse taps.',
      'Audit subscriptions every 90 days.',
    ],
    references: [ncfe],
  },
  {
    id: 'setting-smart-financial-goals',
    number: 29,
    moduleId: 'saving-budgeting',
    title: 'Setting SMART Financial Goals (Short, Mid, Long)',
    summary: 'Turn vague wishes into dated rupee targets matched with the right product.',
    category: 'Goals',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Flag',
    overview:
      '"I want to save more" rarely works. A SMART goal is Specific, Measurable, Achievable, Relevant, and Time-bound—and splits cleanly into Short-term (<3 yrs), Medium-term (3–7 yrs), and Long-term (7+ yrs).',
    whyItMatters:
      'Your time horizon tells you WHERE to put the money: safe FDs/RDs for short goals, balanced options for mid-term, and growth investments like equity index funds for long-term.',
    example:
      'Instead of "buy a bike someday," Kiran writes: "Save ₹90,000 for a commuter bike down payment in 18 months by putting ₹4,800/month in an RD."',
    steps: [
      'Write down 1 short-term, 1 medium-term, and 1 long-term goal.',
      'Attach a realistic rupee amount and target month/year.',
      'Adjust the target amount for inflation if the goal is 5+ years away.',
      'Use a Savings Goal or SIP calculator to find the exact monthly contribution.',
    ],
    mistakes: [
      'Putting money for next year’s wedding into volatile stocks.',
      'Leaving a 15-year retirement goal solely in a 3% savings account.',
    ],
    safetyTip: 'Review goals once a year—life changes, and your plan should bend rather than break.',
    keyTakeaways: [
      'Short-term goals need safety; long-term goals need inflation-beating growth.',
      'Clear deadlines turn saving into a motivating game.',
      'Adjust goals 5+ years out for inflation.',
    ],
    references: [ncfe, sebi],
    relatedCalculatorId: 'savings-goal',
  },
  {
    id: 'family-money-conversations',
    number: 30,
    moduleId: 'saving-budgeting',
    title: 'Monthly Family Money Check-In Routine',
    summary: 'Align partners, parents, and teens openly around shared goals and emergency info.',
    category: 'Family',
    level: 'Intermediate',
    readMinutes: 3,
    icon: 'Home',
    overview:
      'Money stress drops sharply when everyone in the household understands the monthly priorities, upcoming bills, and location of essential records. A calm 20-minute monthly chat prevents last-minute surprises.',
    whyItMatters:
      'Many families keep finances secret until an emergency strikes, leaving loved ones scrambling for account details, insurance papers, or passwords.',
    example:
      'On the 1st Sunday evening each month, Anita and her husband review savings progress, upcoming school fees, and festival plans—keeping everyone calm and aligned.',
    steps: [
      'Pick a calm time each month (never discuss money during an argument).',
      'Celebrate one small win (e.g., paid off a card, crossed ₹25k emergency reserve).',
      'Maintain a single offline emergency binder listing bank names, policies, and nominees.',
      'Involve teenagers with a small monthly pocket-money budget to teach early habits.',
    ],
    mistakes: [
      'Hiding loans or credit-card balances from a spouse until collection calls begin.',
      'Keeping zero written record of insurance policies or bank accounts.',
    ],
    safetyTip: 'Write policy numbers and bank names in your family binder—NEVER write ATM PINs, UPI PINs, or net-banking passwords on open paper.',
    keyTakeaways: [
      'Shared visibility lowers family money arguments.',
      'An offline emergency folder protects loved ones during crises.',
      'Teaching kids small budgets builds lifelong confidence.',
    ],
    references: [ncfe],
  },

  // MODULE 4: LOANS, CREDIT & DEBT (31–40)
  {
    id: 'how-loans-and-interest-work',
    number: 31,
    moduleId: 'loans-credit',
    title: 'How Loans, Principal, Tenure & Interest Work',
    summary: 'Understand total repayment cost, flat vs reducing-balance rates, and hidden fees.',
    category: 'Fundamentals',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Percent',
    overview:
      'When you borrow money, you repay both the Principal (amount borrowed) and Interest (the cost of borrowing). Always check whether a lender quotes a "reducing balance" rate or a misleading "flat" rate.',
    whyItMatters:
      'A 10% flat rate actually costs roughly 18%–19% on a reducing-balance basis—nearly double what it sounds like!',
    example:
      'Borrowing ₹1,00,000 for 2 years at 12% reducing balance costs ~₹12,976 in interest. The same ₹1,00,000 at 12% "flat rate" costs ₹24,000 in interest.',
    steps: [
      'Always ask the lender for the Annual Percentage Rate (APR) and Key Fact Statement (KFS).',
      'Check processing fees, GST on fees, stamp duty, and prepayment penalties.',
      'Compare total rupee payout (EMI × number of months + fees), not just the monthly EMI.',
    ],
    formula: 'Total Cost = (EMI × Total Months) + Processing & Other Fees',
    mistakes: [
      'Focusing only on "low monthly EMI" while stretching tenure and doubling total interest.',
      'Comparing a flat interest quote directly against a bank’s reducing-balance quote.',
    ],
    safetyTip: 'RBI mandates banks and NBFCs to provide a clear Key Fact Statement (KFS) showing all-in cost before you sign.',
    keyTakeaways: [
      'Longer tenure lowers EMI but raises total interest dramatically.',
      'A flat rate is far costlier than the same reducing-balance rate.',
      'Read the Key Fact Statement (KFS) before accepting any loan.',
    ],
    references: [rbi],
    relatedCalculatorId: 'emi',
  },
  {
    id: 'understanding-emi',
    number: 32,
    moduleId: 'loans-credit',
    title: 'Understanding EMI & Safe Debt-to-Income Ratio',
    summary: 'How each EMI splits into interest and principal, and the 35% safety ceiling.',
    category: 'EMIs',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Calculator',
    overview:
      'EMI (Equated Monthly Installment) keeps your monthly payment constant throughout a loan. Early EMIs pay mostly interest; later EMIs pay mostly principal.',
    whyItMatters:
      'Keeping total EMIs below 30%–35% of take-home income protects your savings and prevents monthly stress if an unexpected expense arises.',
    example:
      'On a ₹50,000 monthly take-home pay, safe total EMIs should stay below ₹15,000–₹17,500 combined (home, bike, education, consumer EMIs).',
    steps: [
      'Add up all existing EMIs before taking a new loan or phone installment.',
      'Use an EMI calculator to see how much total interest goes out over the full tenure.',
      'Whenever you get a bonus, check if a small partial prepayment cuts years off your loan.',
    ],
    formula: 'EMI = [P × r × (1+r)^n] ÷ [(1+r)^n − 1]',
    mistakes: [
      'Stacking multiple "small" ₹2,000–₹3,000 EMIs until half your salary disappears.',
      'Assuming prepayment penalties apply on floating-rate individual home loans (RBI bans them).',
    ],
    safetyTip: 'Keep every EMI auto-debit account funded 2 days early to avoid bounce charges and credit score hits.',
    keyTakeaways: [
      'Early loan years are interest-heavy; prepaying early saves the most.',
      'Aim for total EMIs under 30%–35% of monthly take-home pay.',
      'Floating-rate individual loans carry zero foreclosure fee under RBI rules.',
    ],
    references: [rbi],
    relatedCalculatorId: 'emi',
  },
  {
    id: 'credit-score-explained',
    number: 33,
    moduleId: 'loans-credit',
    title: 'Credit Scores (CIBIL, Experian, CRIF, Equifax)',
    summary: 'What builds a 750+ score, what hurts it, and how to check reports free.',
    category: 'Credit Score',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Gauge',
    overview:
      'A credit score is a 3-digit number (300 to 900) summarizing how reliably you repay loans and credit cards. Lenders look at scores from RBI-licensed bureaus (CIBIL, Experian, Equifax, CRIF High Mark).',
    whyItMatters:
      'A score of 750+ helps you qualify for faster approvals and lower home/car loan interest rates—saving lakhs of rupees over long tenures.',
    example:
      'Two borrowers taking a ₹30 lakh home loan for 20 years: a 0.5% lower rate earned by a strong score saves over ₹2 lakh in total interest.',
    steps: [
      'Pay EVERY EMI and credit-card bill in full before the due date (35% weight).',
      'Keep credit-card utilization below 30% of your total credit limit.',
      'Avoid applying for 4–5 loans or cards at once (each triggers a hard inquiry).',
      'Download your free annual credit report from each bureau to check for errors.',
    ],
    mistakes: [
      'Paying only the "Minimum Amount Due" on credit cards.',
      'Checking your score once and never spotting an identity-theft loan opened in your name.',
    ],
    safetyTip: 'Checking your OWN score (soft inquiry) NEVER reduces it—don’t pay shady "score-fix" agents.',
    keyTakeaways: [
      '750+ is generally treated as a strong score by Indian banks.',
      'Timely repayment and low utilization matter most.',
      'You are entitled to one free credit report every year from each bureau.',
    ],
    references: [rbi, cms],
  },
  {
    id: 'good-debt-vs-bad-debt',
    number: 34,
    moduleId: 'loans-credit',
    title: 'Good Debt vs Bad Debt',
    summary: 'Distinguish asset-building, income-boosting loans from high-interest traps.',
    category: 'Debt Strategy',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Scale',
    overview:
      'Not all loans are equal. "Good debt" funds something that grows your future earning power or builds a durable asset at reasonable interest (e.g., education, modest home, business tool). "Bad debt" funds depreciating lifestyle items at 18%–42% interest.',
    whyItMatters:
      'Borrowing ₹1 lakh to buy a sewing machine for tailoring income differs completely from borrowing ₹1 lakh on a credit card for a holiday.',
    example:
      'An education loan at 9% that boosts annual salary by ₹2 lakh pays for itself; a 36% APR personal loan for a wedding party burdens you for years.',
    steps: [
      'Ask: "Will this loan earn income, save rent, or raise skills—or just depreciate?"',
      'Compare the loan interest rate against your expected benefit or savings return.',
      'Always save up in advance for vacations, gadgets, and weddings when possible.',
    ],
    mistakes: [
      'Over-borrowing even on "good debt" (a house EMI that leaves zero room to breathe).',
      'Using personal loans to speculate in the stock market or crypto.',
    ],
    safetyTip: 'Even "good debt" becomes harmful if the EMI exceeds what your income can comfortably carry.',
    keyTakeaways: [
      'Good debt builds income or durable assets at sensible rates.',
      'Bad debt funds short-lived wants at high interest.',
      'Never borrow money to chase risky market tips.',
    ],
    references: [ncfe, rbi],
  },
  {
    id: 'credit-cards-smart-use',
    number: 35,
    moduleId: 'loans-credit',
    title: 'Using Credit Cards Without Falling Into Debt',
    summary: 'Interest-free grace period, statement vs due date, and minimum-due danger.',
    category: 'Credit Cards',
    level: 'Intermediate',
    readMinutes: 5,
    icon: 'CreditCard',
    overview:
      'A credit card is a short-term loan—NOT free extra income. If you pay the Total Amount Due before the due date every month, you get up to 45–50 days interest-free. If you leave even ₹100 unpaid, interest jumps to 30%–42% per year.',
    whyItMatters:
      'Paying only the "Minimum Amount Due" keeps your account from defaulting but triggers massive compounding finance charges plus 18% GST on interest.',
    example:
      'Spend ₹20,000 on a card with 3.5%/month interest (~42%/year). Paying only the 5% minimum due each month can take years and cost more than the original purchase in interest.',
    steps: [
      'Treat a credit card like a debit card: spend only what is already in your bank.',
      'Turn on Auto-Pay for "Total Amount Due" (never Minimum Due).',
      'Keep monthly usage under 30% of your credit limit.',
      'Never withdraw ATM cash using a credit card (interest starts from day 1!).',
    ],
    mistakes: [
      'Mistaking the "Minimum Amount Due" for an interest-free option.',
      'Chasing reward points by spending extra money you didn’t plan to spend.',
    ],
    safetyTip: 'Disable international usage and set a sensible per-transaction cap inside your card app.',
    keyTakeaways: [
      'Pay Total Amount Due in full every month—always.',
      'ATM cash withdrawals on credit cards trigger instant high interest + fees.',
      'Rewards only win if you pay zero interest and zero late fees.',
    ],
    references: [rbi, ncfe],
  },
  {
    id: 'education-loans-guide',
    number: 36,
    moduleId: 'loans-credit',
    title: 'Education Loans & Moratorium Rules',
    summary: 'Co-applicants, collateral rules, interest during study, and Section 80E.',
    category: 'Loans',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'GraduationCap',
    overview:
      'Education loans fund higher studies in India or abroad. Most include a moratorium period (course duration + 6–12 months) before EMIs start—though simple interest typically keeps accruing during the study years.',
    whyItMatters:
      'Paying even just the interest during college (if affordable) prevents compounding jump when you graduate.',
    example:
      'Check if your family qualifies for central government interest-subsidy schemes (like CSIS for eligible EWS students) on the official Vidya Lakshmi portal.',
    steps: [
      'Compare banks through official portals like Vidya Lakshmi before choosing a lender.',
      'Check collateral thresholds and whether a parent co-applicant is required.',
      'Remember Section 80E allows deduction on education-loan interest for up to 8 years (Old Regime).',
    ],
    mistakes: [
      'Assuming moratorium means interest stops adding up.',
      'Ignoring total repayment size compared to realistic starting salary in your field.',
    ],
    safetyTip: 'Borrow strictly for tuition and essential study expenses—not lifestyle upgrades during college.',
    keyTakeaways: [
      'Interest continues accruing during the study moratorium.',
      'Simple rule: aim for total loan ≤ your expected first-year gross salary.',
      'Keep sanction letters and interest certificates safe for tax deductions.',
    ],
    references: [rbi, ncfe],
    relatedCalculatorId: 'emi',
  },
  {
    id: 'home-loan-basics',
    number: 37,
    moduleId: 'loans-credit',
    title: 'Home Loan Basics: Fixed vs Floating & Prepayment',
    summary: 'Down payments, repo-linked rates, stamp duty, and saving lakhs via extra EMIs.',
    category: 'Loans',
    level: 'Intermediate',
    readMinutes: 5,
    icon: 'Home',
    overview:
      'A home loan is usually a family’s largest financial commitment (15–25 years). Banks generally lend 75%–90% of property value, meaning you need a down payment plus registration/stamp duty saved upfront.',
    whyItMatters:
      'Paying just 1 extra EMI per year on a 20-year floating home loan often cuts 3–4 years off the loan and saves lakhs in interest.',
    example:
      'On a ₹40 lakh loan at 8.75% for 20 years, total interest paid is ~₹44.9 lakh—more than the loan itself! Regular small prepayments shrink that steeply.',
    steps: [
      'Save 20% down payment + 7%–10% extra for registration, interiors, and moving.',
      'Prefer Repo-Linked (EBLR) floating rates for transparent rate resets.',
      'Choose "Reduce Tenure" rather than "Reduce EMI" when prepaying to save maximum interest.',
      'Check legal title clearance independently before paying booking advances.',
    ],
    mistakes: [
      'Draining your entire emergency fund for the down payment.',
      'Buying optional overpriced loan-protection insurance blindly bundled by agents.',
    ],
    safetyTip: 'You are never forced to buy insurance from the same bank issuing your home loan.',
    keyTakeaways: [
      'Always compare EBLR floating rates and total interest payable.',
      '1 extra EMI a year dramatically slashes total tenure.',
      'Protect your emergency fund even after buying a home.',
    ],
    references: [rbi],
    relatedCalculatorId: 'emi',
  },
  {
    id: 'debt-repayment-methods',
    number: 38,
    moduleId: 'loans-credit',
    title: 'Snowball vs Avalanche Debt Repayment',
    summary: 'Two proven step-by-step frameworks to clear multiple loans systematically.',
    category: 'Debt Strategy',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'TrendingDown',
    overview:
      'When juggling multiple debts, pay minimums on all of them first, then throw every extra rupee at ONE target loan. Avalanche targets the highest interest rate (saves most money); Snowball targets the smallest balance (builds fastest motivation).',
    whyItMatters:
      'Having one clear target stops scattered partial payments and gets you debt-free faster.',
    example:
      'With a 38% credit card (₹15k), 18% personal loan (₹40k), and 10% bike loan (₹30k), Avalanche attacks the 38% card first—stopping the heaviest interest bleed.',
    steps: [
      'Write down every debt: lender, remaining balance, interest rate, and minimum EMI.',
      'Commit to zero new borrowing while clearing existing high-interest debt.',
      'Pick Avalanche for maximum rupee savings or Snowball if you need a quick psychological win.',
      'Once Loan #1 ends, roll its entire EMI amount into Loan #2.',
    ],
    mistakes: [
      'Paying extra on a low-interest home loan while carrying 36% credit-card debt.',
      'Closing a paid loan without collecting the official No Objection Certificate (NOC).',
    ],
    safetyTip: 'Always download and archive the official Loan Closure Letter / NOC after final payment.',
    keyTakeaways: [
      'Avalanche = mathematically cheapest (highest interest rate first).',
      'Snowball = emotionally motivating (smallest balance first).',
      'Roll each finished EMI into the next loan for unstoppable speed.',
    ],
    references: [ncfe],
  },
  {
    id: 'personal-loans-bnpl-risks',
    number: 39,
    moduleId: 'loans-credit',
    title: 'Personal Loans & Buy-Now-Pay-Later (BNPL) Risks',
    summary: 'Why instant credit apps and split-payment buttons quietly overload budgets.',
    category: 'Caution',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'AlertTriangle',
    overview:
      'BNPL ("Pay in 3 parts" or "Pay next month") and instant personal loans feel frictionless, encouraging overspending. Late fees are steep, and missed BNPL dues appear on your credit report just like loans.',
    whyItMatters:
      'Using multiple BNPL services across food, clothes, and gadgets creates stacked repayment dates and accidental defaults.',
    example:
      'Four "tiny" ₹1,500 BNPL orders across different apps turn into a sudden ₹6,000 shortfall next month plus late penalties and a dropped credit score.',
    steps: [
      'Check if an instant credit app is partnered with an RBI-registered bank/NBFC.',
      'Count BNPL repayments inside your monthly budget immediately upon ordering.',
      'Avoid "Zero-Cost EMI" if the lender secretly embeds a processing fee + GST.',
    ],
    mistakes: [
      'Thinking BNPL accounts don’t count toward your CIBIL credit report.',
      'Taking a second instant loan to pay off the first instant loan.',
    ],
    safetyTip: 'Never grant camera, contacts, or photo-gallery permissions to any loan app—legitimate lenders don’t need your contacts.',
    keyTakeaways: [
      'BNPL is real debt that affects your credit score.',
      'Watch hidden processing fees even inside "zero-cost" offers.',
      'Never borrow from one app to repay another.',
    ],
    references: [rbi, sachet],
  },
  {
    id: 'avoiding-illegal-loan-apps',
    number: 40,
    moduleId: 'loans-credit',
    title: 'Spotting Illegal Loan Apps & Harassment Rules',
    summary: 'Verify RBI-regulated lenders, understand recovery limits, and report abuse.',
    category: 'Safety',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'ShieldAlert',
    overview:
      'Illegal loan apps trap urgent borrowers with 7-day repayment demands, deducted upfront "fees", and blackmail threats using stolen phone contacts. Only RBI-regulated banks and registered NBFCs are legally allowed to lend digitally.',
    whyItMatters:
      'Knowing RBI’s Fair Practices Code protects your dignity, privacy, and family from abusive recovery agents.',
    example:
      'A borrower clicks an SMS loan link and receives only ₹3,200 after ₹1,800 is cut as "service fees" on a ₹5,000 loan—classic red flag of an illegal loan shark app.',
    steps: [
      'Verify every digital lender’s registered NBFC name on RBI’s official website.',
      'Download apps only from official app stores, never APK files shared on WhatsApp.',
      'Know RBI rules: recovery agents cannot call before 8 AM or after 7 PM, threaten you, or message your contacts.',
      'Report illegal apps and harassment immediately on cybercrime.gov.in (1930) and RBI Sachet.',
    ],
    mistakes: [
      'Paying extra blackmail demands out of fear—scammers usually keep asking for more.',
      'Allowing unknown loan apps access to contacts, gallery, or SMS.',
    ],
    safetyTip: 'Keep screenshots of threats and transaction receipts, notify your bank, and file a report at 1930 or sachet.rbi.org.in.',
    keyTakeaways: [
      'Genuine lenders disclose full interest, tenure, and NBFC partner name upfront.',
      'Harassment and contact-list shaming are illegal.',
      'Report immediately to 1930 and RBI Sachet.',
    ],
    references: [rbi, OFFICIAL_REFS.cybercrime, OFFICIAL_REFS.sachet],
  },

  // MODULE 5: INVESTING FOUNDATIONS (41–50)
  {
    id: 'saving-vs-investing',
    number: 41,
    moduleId: 'investing-foundations',
    title: 'Saving vs Investing: When to Use Each',
    summary: 'Know why savings protect today while investments grow tomorrow.',
    category: 'Foundations',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Sprout',
    overview:
      'Saving sets aside money safely for near-term needs and emergencies (low risk, lower return). Investing puts money to work in productive assets—like equity funds, bonds, or gold—to outpace inflation over longer timelines.',
    whyItMatters:
      'Saving alone leaves you vulnerable to rising prices over 10–20 years; investing money you need in 6 months exposes you to sudden market dips.',
    example:
      'A ₹60,000 emergency reserve stays in a safe bank savings/FD (saving). ₹5,000/month for a child’s college 12 years away grows in diversified funds (investing).',
    steps: [
      'Build your emergency fund and essential insurance FIRST.',
      'Keep money needed within 0–3 years in safe savings, FDs, or liquid debt options.',
      'Invest money needed in 5+ years in inflation-beating assets.',
    ],
    mistakes: [
      'Starting high-risk stock trading before having even 1 month of emergency savings.',
      'Keeping retirement money in a 3% savings account for 25 years.',
    ],
    safetyTip: 'Always verify any investment platform is registered with SEBI, RBI, or PFRDA.',
    keyTakeaways: [
      'Saving = safety & liquidity for short horizons.',
      'Investing = long-term growth to beat inflation.',
      'You need both working together.',
    ],
    references: [sebi, ncfe],
  },
  {
    id: 'power-of-compounding',
    number: 42,
    moduleId: 'investing-foundations',
    title: 'Power of Compounding & Time in the Market',
    summary: 'How earning returns on past returns turns small habits into large wealth.',
    category: 'Growth',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'TrendingUp',
    overview:
      'Compounding means your returns begin generating their own returns. Early on it feels slow—but after 10–15 years, growth accelerates sharply like a rolling snowball.',
    whyItMatters:
      'Starting 5–10 years earlier with a small amount often beats starting late with double the monthly deposit.',
    example:
      'Investing ₹3,000/month at an illustrative 12% annual return: after 10 years you have ~₹6.97 lakh (invested ₹3.6L); after 20 years you have ~₹29.97 lakh (invested ₹7.2L); after 30 years you have ~₹1.05 crore (invested ₹10.8L)!',
    steps: [
      'Start with whatever small amount fits today—even ₹500–₹1,000/month.',
      'Avoid breaking long-term compounding early unless there is a true crisis.',
      'Test different tenures inside our Compound Interest & SIP calculators.',
    ],
    formula: 'A = P × (1 + r/n)^(n × t)',
    mistakes: [
      'Waiting until your salary is "big enough" to begin investing.',
      'Withdrawing profits every 2 years and resetting the snowball.',
    ],
    safetyTip: 'Note: Illustrative 12% examples show mathematical compounding—market returns vary and are not guaranteed.',
    keyTakeaways: [
      'Time matters even more than big starting capital.',
      'Use the Rule of 72: 72 ÷ annual return ≈ years to double money.',
      'Stay patient through normal ups and downs.',
    ],
    references: [ncfe, sebi],
    relatedCalculatorId: 'compound-interest',
  },
  {
    id: 'inflation-purchasing-power',
    number: 43,
    moduleId: 'investing-foundations',
    title: 'Inflation & Real Rate of Return',
    summary: 'Why ₹1,00,000 today buys much less in 10 years and how to calculate real growth.',
    category: 'Economics',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Flame',
    overview:
      'Inflation is the gradual rise in prices over time. If your investment earns 6% while prices rise 6%, your real return is 0%—your money didn’t grow in buying power.',
    whyItMatters:
      'Healthcare and college education often inflate faster than general groceries (8%–10%/year). Planning in "today’s prices" underfunds future goals.',
    example:
      'A family monthly budget of ₹30,000 today costs roughly ₹53,700 in 10 years at 6% annual inflation, and ~₹96,200 in 20 years.',
    steps: [
      'Estimate future goals with 6%–7% inflation (8%+ for higher education/health).',
      'Compare after-tax investment returns against inflation to see your real return.',
      'Include long-term growth assets alongside FDs to stay ahead of rising prices.',
    ],
    formula: 'Future Cost = Present Cost × (1 + Inflation Rate)^Years',
    mistakes: [
      'Targeting ₹50 lakh for retirement in 25 years forgetting what ₹50 lakh will actually buy then.',
      'Judging returns only before tax and inflation.',
    ],
    safetyTip: 'Be skeptical of "guaranteed 100% safe" products claiming double inflation returns with zero risk.',
    keyTakeaways: [
      'Inflation silently shrinks idle cash every single year.',
      'Real Return ≈ Investment Return − Tax − Inflation.',
      'Use the Inflation Calculator before locking long-term targets.',
    ],
    references: [rbi, ncfe],
    relatedCalculatorId: 'inflation',
  },
  {
    id: 'risk-and-return-relationship',
    number: 44,
    moduleId: 'investing-foundations',
    title: 'Risk vs Return & Your Risk Profile',
    summary: 'Match investment volatility to your age, income stability, and sleep quality.',
    category: 'Risk',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Activity',
    overview:
      'Higher potential returns come with higher short-term uncertainty (risk). Safe options like FDs or PPF move smoothly; equities move up and down in the short run while rewarding patience over long horizons.',
    whyItMatters:
      'Taking too much risk causes panic-selling at a loss; taking too little risk causes inflation to eat away long-term goals.',
    example:
      'If a temporary 15% drop in portfolio value makes you lose sleep and sell everything immediately, a heavy 100% equity allocation does not match your true risk tolerance.',
    steps: [
      'Measure BOTH your ability to take risk (time horizon, stable income) and willingness (comfort with dips).',
      'Never invest money required in the next 3 years into high-volatility assets.',
      'Keep your asset mix calm enough to hold through a market downturn.',
    ],
    mistakes: [
      'Copying a friend’s aggressive portfolio without sharing their income or timeline.',
      'Believing anyone who promises "high returns with zero risk".',
    ],
    safetyTip: 'No risk = lower return. High promised return + "zero risk" is the classic hallmark of a scam.',
    keyTakeaways: [
      'Risk and potential return always move together.',
      'Time horizon reduces equity volatility risk significantly.',
      'Choose a mix that lets you sleep peacefully.',
    ],
    references: [sebi, ncfe],
  },
  {
    id: 'diversification-asset-allocation',
    number: 45,
    moduleId: 'investing-foundations',
    title: 'Diversification & Asset Allocation',
    summary: 'Don’t put all eggs in one basket—balance equity, debt, gold, and cash.',
    category: 'Strategy',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'PieChart',
    overview:
      'Asset allocation decides how you split wealth across major buckets: Equity (growth), Debt/FDs/PPF (stability), Gold (crisis hedge), and Cash (liquidity). Diversification spreads risk inside each bucket.',
    whyItMatters:
      'Research consistently shows asset allocation drives most of your portfolio’s stability and smoothness—far more than picking one lucky stock.',
    example:
      'A moderate 30-year-old earning steadily might hold 60% diversified equity funds, 30% EPF/PPF/debt, and 10% gold—rebalancing once a year.',
    steps: [
      'Pick a simple target mix matching your horizon (e.g., 60/30/10).',
      'Spread equity across broad index/diversified funds rather than 1–2 company tips.',
      'Rebalance once a year if one asset grows far above its target share.',
    ],
    mistakes: [
      'Putting 100% of family savings into land/real estate or one company’s shares.',
      'Buying 15 overlapping funds thinking "more funds = more diversification".',
    ],
    safetyTip: 'Avoid keeping more than 10%–15% of net worth in any single speculative theme or single company stock.',
    keyTakeaways: [
      'Different assets shine in different economic seasons.',
      'Simple 3–4 bucket portfolios outperform messy overlapping lists.',
      'Rebalance calmly once a year.',
    ],
    references: [sebi, ncfe],
  },
  {
    id: 'ppf-and-small-savings',
    number: 46,
    moduleId: 'investing-foundations',
    title: 'PPF, NSC & Post Office Small Savings Schemes',
    summary: 'Government-backed safe options with EEE tax benefits and steady compounding.',
    category: 'Govt Schemes',
    level: 'Beginner',
    readMinutes: 4,
    icon: 'Landmark',
    overview:
      'Public Provident Fund (PPF), National Savings Certificate (NSC), Senior Citizen Savings Scheme (SCSS), and Post Office MIS are sovereign-backed schemes managed by the Government of India with rates reviewed quarterly.',
    whyItMatters:
      'PPF offers EEE (Exempt-Exempt-Exempt) status—contributions qualify under 80C (Old Regime), interest is tax-free, and maturity payout is tax-free.',
    example:
      'Putting ₹2,500/month (₹30,000/yr) into PPF for 15 years at an illustrative 7.1% builds roughly ₹8.14 lakh—completely tax-free on maturity.',
    steps: [
      'Open PPF at a post office or authorized bank; minimum ₹500/year, maximum ₹1.5 lakh/year.',
      'Deposit before the 5th of each month to earn interest for that full month.',
      'Remember PPF has a 15-year tenure (extendable in 5-year blocks).',
    ],
    mistakes: [
      'Depositing after the 5th and losing an entire month of PPF interest.',
      'Forgetting the ₹500 minimum yearly deposit (causes account deactivation).',
    ],
    safetyTip: 'Verify current quarterly interest rates on the official India Post / Ministry of Finance notifications.',
    keyTakeaways: [
      'Backed directly by the Government of India.',
      'PPF combines long-term safety with tax-free compounding.',
      'Deposit between the 1st and 5th of the month for best interest.',
    ],
    references: [ncfe, rbi],
    relatedCalculatorId: 'compound-interest',
  },
  {
    id: 'sukanya-samriddhi-yojana',
    number: 47,
    moduleId: 'investing-foundations',
    title: 'Sukanya Samriddhi Yojana (SSY)',
    summary: 'Dedicated sovereign-backed savings scheme for a girl child’s education & future.',
    category: 'Govt Schemes',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'Heart',
    overview:
      'SSY is a government-backed account parents/guardians can open for a girl child aged below 10 years. It generally offers one of the highest interest rates among small savings schemes with full EEE tax-free growth.',
    whyItMatters:
      'Creates a disciplined, dedicated education reserve insulated from household spending temptations.',
    example:
      'Deposits can run for 15 years (min ₹250, max ₹1.5 lakh/year) and the account matures 21 years from opening, with partial withdrawal (up to 50%) allowed after age 18 for higher education.',
    steps: [
      'Open at a post office or participating bank with the girl child’s birth certificate and parent KYC.',
      'Limit: maximum 2 accounts per family (exceptions for twins/triplets).',
      'Deposit before the 5th of the month for full-month interest.',
    ],
    mistakes: [
      'Putting 100% of a child’s 15-year education fund only in SSY when inflation-beating equity funds may also help.',
      'Waiting past age 10 to open the account.',
    ],
    safetyTip: 'Always open SSY directly at authorized banks/post offices—never via commission agents.',
    keyTakeaways: [
      'Must be opened before the girl child turns 10.',
      'Tax-free interest and maturity with sovereign safety.',
      'Pair with a diversified fund for long horizons if comfortable with moderate risk.',
    ],
    references: [ncfe, rbi],
  },
  {
    id: 'gold-investment-options',
    number: 48,
    moduleId: 'investing-foundations',
    title: 'Ways to Hold Gold: Jewellery, ETFs & Digital',
    summary: 'Compare making charges, purity, liquidity, storage risks, and portfolio role.',
    category: 'Commodities',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Coins',
    overview:
      'Gold acts as a traditional hedge against currency weakness and crises—not a high-growth engine. You can hold it as physical jewellery/coins, Gold ETFs/Mutual Funds, or legacy Sovereign Gold Bonds (traded secondary).',
    whyItMatters:
      'Jewellery carries 10%–25% making charges plus 3% GST and storage risk, meaning gold prices must rise sharply just to break even.',
    example:
      'On ₹1,00,000 of gold jewellery with 15% making charges + GST, you hold roughly ₹84,000 worth of actual gold value. Gold ETFs hold 99.5%+ pure gold with zero making charges.',
    steps: [
      'Limit total gold to ~5%–10% of your overall long-term portfolio.',
      'Buy physical jewellery only for wearing—check BIS Hallmark (HUID 6-digit code).',
      'Use regulated Gold ETFs or Gold Mutual Funds for pure financial exposure.',
    ],
    mistakes: [
      'Buying jewellery purely as an "investment" expecting full resale value.',
      'Using unregulated "digital gold" apps without understanding custodian backing.',
    ],
    safetyTip: 'Always verify the BIS Hallmark HUID code on gold jewellery through the official BIS Care app.',
    keyTakeaways: [
      'Gold protects purchasing power during uncertainty; keep allocation modest (5%–10%).',
      'Jewellery making charges erode investment returns immediately.',
      'Gold ETFs/funds give transparent pricing and easy liquidity.',
    ],
    references: [sebi, rbi],
  },
  {
    id: 'government-bonds-tbills',
    number: 49,
    moduleId: 'investing-foundations',
    title: 'Government Bonds, T-Bills & RBI Retail Direct',
    summary: 'Lend directly to the Government of India safely for short or long terms.',
    category: 'Fixed Income',
    level: 'Intermediate',
    readMinutes: 4,
    icon: 'Building2',
    overview:
      'Treasury Bills (T-Bills: 91, 182, 364 days) and Government Securities (G-Secs: 5–40 years) are debt instruments issued by the Government of India. Everyday individuals can buy them directly with zero brokerage via RBI Retail Direct.',
    whyItMatters:
      'Offer sovereign safety (zero default risk) and predictable yields, often competitive with or higher than major bank FDs.',
    example:
      'A 91-day T-Bill is bought at a slight discount (say ₹9,835) and repays ₹10,000 at maturity—your gain is ₹165 safely in 3 months.',
    steps: [
      'Use T-Bills for short 3–12 month goals.',
      'Hold long-term G-Secs to maturity to avoid market price swings.',
      'Explore the official rbiretaildirect.org.in portal to learn auction calendars.',
    ],
    mistakes: [
      'Assuming long-term G-Sec market prices never dip if sold before maturity (interest-rate risk).',
      'Confusing corporate high-yield bonds with sovereign government bonds.',
    ],
    safetyTip: 'Never trust private bond platforms advertising "government-like safety" for low-rated private corporate debt.',
    keyTakeaways: [
      'T-Bills suit short-term parking; G-Secs suit long-term fixed income.',
      'Zero credit default risk when backed by Govt. of India.',
      'RBI Retail Direct offers direct access with no middleman fees.',
    ],
    references: [rbi],
  },
  {
    id: 'avoiding-get-rich-quick',
    number: 50,
    moduleId: 'investing-foundations',
    title: 'Reality Check: Avoiding Get-Rich-Quick Traps',
    summary: 'Why realistic compounding (8%–12%) beats doubling-money promises every time.',
    category: 'Investor Wisdom',
    level: 'Beginner',
    readMinutes: 3,
    icon: 'AlertOctagon',
    overview:
      'Legitimate wealth building is steady and sometimes boring. Any scheme promising "double your money in 6 months," "daily 2% guaranteed profit," or "secret AI trading bot" is mathematically unsustainable.',
    whyItMatters:
      'One scam loss can wipe out 5 years of hard-earned savings in a single afternoon.',
    example:
      'A "2% daily return" sounds tiny—yet compounded for 250 days it would turn ₹10,000 into ₹14,00,000+. No honest business can produce that reliably.',
    steps: [
      'Benchmark any pitch against realistic Indian returns: FD ~6%–7.5%, long-term diversified equity historically ~10%–13% (not guaranteed).',
      'Pause immediately if pressured to decide "before midnight" or recruit friends for bonuses.',
      'Verify SEBI / RBI registration before sending even ₹100.',
    ],
    mistakes: [
      'Chasing big returns after receiving a tiny "test profit" payout (classic pig-butchering scam).',
      'Investing borrowed money into speculative tips or Telegram groups.',
    ],
    safetyTip: 'If you cannot explain in two sentences how the product earns profits legally, walk away.',
    keyTakeaways: [
      'Guaranteed high return is the #1 universal fraud red flag.',
      'Early "profit withdrawals" are bait used in Ponzi scams.',
      'Slow, steady, regulated investing wins permanently.',
    ],
    references: [sebi, OFFICIAL_REFS.sachet],
  },
];
