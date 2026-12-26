import type { FaqItem } from '../types';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-upi',
    question: 'What is UPI and how do I use it safely?',
    keywords: ['upi', 'vpa', 'pin', 'gpay', 'phonepe', 'paytm', 'bhim', 'digital payment'],
    category: 'Digital Payments',
    answer:
      'UPI (Unified Payments Interface) is India’s free 24×7 bank-to-bank payment system run by NPCI. It links your bank account to a simple ID so you can pay by QR code or phone number. Safety rule: you ONLY enter your UPI PIN to SEND money—never to receive money or refunds.',
    tip: 'Always check the verified receiver name shown on screen before typing your PIN.',
    relatedModuleId: 'digital-payments',
    relatedFeatureId: 'what-is-upi',
  },
  {
    id: 'faq-electricity',
    question: 'How can I pay electricity, water, or gas bills online?',
    keywords: ['electricity', 'bill', 'bbps', 'water', 'gas', 'recharge', 'fastag', 'utility'],
    category: 'Digital Payments',
    answer:
      'Open the Bill Pay / BBPS section inside your official bank app or trusted UPI app, pick your state utility board, enter your Consumer/CA number, fetch the live bill to confirm your name and amount, and pay safely. Save the digital receipt ID.',
    tip: 'Ignore SMS warnings claiming "power will be cut tonight—call this mobile number."',
    relatedModuleId: 'digital-payments',
    relatedFeatureId: 'bill-payments-bbps',
  },
  {
    id: 'faq-qr-scam',
    question: 'Do I need to scan a QR code or enter my PIN to receive money?',
    keywords: ['qr', 'scan', 'receive', 'olx', 'refund', 'scam', 'fraud'],
    category: 'Fraud Safety',
    answer:
      'NO — never! Scanning a QR code and entering your UPI PIN always DEDUCTS money from your bank account. To receive money, you only share your UPI ID or mobile number—you never enter a PIN or OTP.',
    tip: 'Decline unknown "Collect Requests" inside UPI apps right away.',
    relatedModuleId: 'fraud-safety',
    relatedFeatureId: 'otp-pin-cvv-golden-rule',
  },
  {
    id: 'faq-1930',
    question: 'Someone cheated me online — what should I do immediately?',
    keywords: ['cheated', 'stolen', 'scam', '1930', 'cyber', 'hacked', 'fraud', 'money gone'],
    category: 'Fraud Safety',
    answer:
      'Act within the Golden Hour (first 1–2 hours): (1) Call National Cyber Crime Helpline 1930 and file at cybercrime.gov.in; (2) Call your bank’s official 24×7 number to freeze UPI/cards/net banking; (3) Keep screenshots, phone numbers, and UTR reference numbers.',
    tip: 'Never pay private Instagram "recovery hackers"—official cyber help is 100% free.',
    relatedModuleId: 'fraud-safety',
    relatedFeatureId: 'reporting-cyber-fraud-1930',
  },
  {
    id: 'faq-emergency',
    question: 'How much emergency fund should I save?',
    keywords: ['emergency', 'fund', 'buffer', 'rainy day', 'job loss', 'savings'],
    category: 'Saving & Budgeting',
    answer:
      'Aim for 3 months of essential living costs (rent, groceries, bills, EMIs, school fees) if salaried, or 6+ months if self-employed or sole earner. Start small with ₹10,000–₹25,000 first and keep it in a safe, easily accessible savings account or sweep-in FD.',
    relatedModuleId: 'saving-budgeting',
    relatedFeatureId: 'building-emergency-fund',
    relatedCalculatorId: 'savings-goal',
  },
  {
    id: 'faq-503020',
    question: 'What is the 50/30/20 budgeting rule?',
    keywords: ['50/30/20', 'budget', 'salary', 'plan', 'rule', 'needs', 'wants'],
    category: 'Saving & Budgeting',
    answer:
      'Split monthly take-home pay into three clean buckets: 50% for Needs (rent, food, utilities, EMIs), 30% for Wants (dining, entertainment, travel), and 20% for Savings & extra debt repayment. Adjust ratios if rent is high—just keep automating savings first.',
    relatedModuleId: 'saving-budgeting',
    relatedFeatureId: '50-30-20-budget-rule',
    relatedCalculatorId: 'budget',
  },
  {
    id: 'faq-cibil',
    question: 'How can I build or improve my CIBIL credit score?',
    keywords: ['cibil', 'credit score', 'experian', 'loan approval', '750'],
    category: 'Loans & Credit',
    answer:
      'Pay every EMI and credit-card TOTAL bill in full before the due date, keep card utilization under 30% of your limit, avoid applying for many loans at once, and check your free annual credit report to fix errors.',
    tip: 'Checking your own credit score does NOT lower it.',
    relatedModuleId: 'loans-credit',
    relatedFeatureId: 'credit-score-explained',
  },
  {
    id: 'faq-min-due',
    question: 'Is it safe to pay only the Minimum Amount Due on a credit card?',
    keywords: ['minimum due', 'credit card', 'interest', 'apr', 'bill'],
    category: 'Loans & Credit',
    answer:
      'No. Paying only the Minimum Due prevents an immediate default fee, but the remaining unpaid balance starts charging roughly 30%–42% annual interest plus GST immediately. Always auto-pay the Total Amount Due.',
    relatedModuleId: 'loans-credit',
    relatedFeatureId: 'credit-cards-smart-use',
  },
  {
    id: 'faq-neft-rtgs',
    question: 'What is the difference between NEFT, IMPS, and RTGS?',
    keywords: ['neft', 'rtgs', 'imps', 'transfer', 'difference', 'large amount'],
    category: 'Digital Payments',
    answer:
      'UPI is best for quick everyday transfers (usually up to ₹1L/day). IMPS sends up to ₹5L instantly 24×7. NEFT works for any amount free online in half-hourly batches 24×7. RTGS is for instant high-value transfers of ₹2 lakh and above.',
    relatedModuleId: 'digital-payments',
    relatedFeatureId: 'neft-rtgs-imps-guide',
  },
  {
    id: 'faq-sip',
    question: 'Is a SIP guaranteed to make money?',
    keywords: ['sip', 'mutual fund', 'guaranteed', 'return', 'loss', 'safe'],
    category: 'Mutual Funds',
    answer:
      'No. A SIP (Systematic Investment Plan) is simply a disciplined monthly method to invest in mutual funds. Equity funds fluctuate in the short term—they reward patience over 5–7+ years via compounding and rupee-cost averaging, not guarantees.',
    relatedModuleId: 'mutual-funds-markets',
    relatedFeatureId: 'sip-and-rupee-cost-averaging',
    relatedCalculatorId: 'sip',
  },
  {
    id: 'faq-direct-regular',
    question: 'Direct vs Regular mutual fund — which should beginners know?',
    keywords: ['direct', 'regular', 'expense ratio', 'commission', 'mutual fund'],
    category: 'Mutual Funds',
    answer:
      'Both invest in the exact same stocks or bonds. Regular plans charge distributor commission every year inside the expense ratio; Direct plans skip commissions so more returns stay with you.',
    relatedModuleId: 'mutual-funds-markets',
    relatedFeatureId: 'direct-vs-regular-expense-ratio',
  },
  {
    id: 'faq-dicgc',
    question: 'Is my money safe if a bank collapses?',
    keywords: ['bank fail', 'dicgc', '5 lakh', 'safe', 'deposit insurance'],
    category: 'Banking Basics',
    answer:
      'Yes, up to ₹5 lakh per depositor per RBI-scheduled bank under DICGC insurance (principal + interest combined across savings, FD, RD, and current accounts). If your safe deposits exceed ₹5 lakh, spread them across two insured banks.',
    relatedModuleId: 'banking-basics',
    relatedFeatureId: 'dicgc-deposit-insurance',
  },
  {
    id: 'faq-ppf',
    question: 'When should I deposit into my PPF account each month?',
    keywords: ['ppf', '5th', 'interest', 'tax free', 'post office'],
    category: 'Investing',
    answer:
      'Deposit between the 1st and 5th of the month. PPF calculates interest on the lowest balance between the 5th and end of each month, so early deposits earn interest for that full month.',
    relatedModuleId: 'investing-foundations',
    relatedFeatureId: 'ppf-and-small-savings',
  },
  {
    id: 'faq-term-vs-endowment',
    question: 'Should I buy Term Life Insurance or a money-back endowment plan?',
    keywords: ['term', 'endowment', 'lic', 'insurance', 'money back', 'ulip'],
    category: 'Insurance',
    answer:
      'For pure family protection, Term Insurance gives vastly higher cover at a much lower annual cost. Bundled endowment/money-back plans usually deliver modest cover and modest returns (~4%–5%). Keep insurance separate from long-term investing.',
    relatedModuleId: 'insurance-protection',
    relatedFeatureId: 'why-insurance-is-not-investment',
  },
  {
    id: 'faq-ctc-inhand',
    question: 'Why is my in-hand salary much less than CTC divided by 12?',
    keywords: ['ctc', 'in hand', 'salary slip', 'pf', 'tds', 'take home'],
    category: 'Taxes & Income',
    answer:
      'CTC (Cost to Company) includes employer PF, gratuity, medical benefits, and variable bonuses that don’t hit your monthly bank account. Subtract employee PF, professional tax, and TDS to find true take-home pay.',
    relatedModuleId: 'taxes-compliance',
    relatedFeatureId: 'understanding-salary-slip',
    relatedCalculatorId: 'salary',
  },
  {
    id: 'faq-digital-arrest',
    question: 'What is a "Digital Arrest" call?',
    keywords: ['digital arrest', 'police', 'customs', 'skype', 'video call', 'parcel'],
    category: 'Fraud Safety',
    answer:
      'It is 100% a scam. Real Indian police, CBI, customs, or courts NEVER arrest people over Skype/WhatsApp video calls or demand transfers to "safe RBI verification accounts." Hang up immediately and speak with family.',
    relatedModuleId: 'fraud-safety',
    relatedFeatureId: 'job-task-and-parcel-scams',
  },
  {
    id: 'faq-ai-offline',
    question: 'Is Ask PocketSaathi an AI chatbot or connected to my bank?',
    keywords: ['ai', 'chatbot', 'bank', 'api', 'privacy', 'data', 'safe', 'offline'],
    category: 'About PocketSaathi',
    answer:
      'No — Ask PocketSaathi is an honest, offline educational FAQ matcher running entirely inside your browser. There is no backend database, no live AI server, no live bank API, and no tracking. PocketSaathi never asks for passwords, OTPs, UPI PINs, or CVVs.',
  },
  {
    id: 'faq-itr-refund',
    question: 'How do I claim a TDS refund?',
    keywords: ['tds', 'refund', 'itr', 'income tax', 'return'],
    category: 'Taxes & Income',
    answer:
      'Log in to incometax.gov.in, verify Form 26AS and AIS, file your annual ITR matching your income and TDS, and e-Verify within 30 days. Refunds are credited straight to your pre-validated bank account—never via SMS links.',
    relatedModuleId: 'taxes-compliance',
    relatedFeatureId: 'how-to-file-itr',
  },
  {
    id: 'faq-nominee-will',
    question: 'If I add a nominee to my bank account, do I still need a Will?',
    keywords: ['nominee', 'will', 'heir', 'death', 'inheritance'],
    category: 'Life Planning',
    answer:
      'Yes, ideally both. A nominee helps the bank release funds quickly without lengthy hurdles, acting as a trustee. A Will legally decides who permanently owns your assets.',
    relatedModuleId: 'business-retirement',
    relatedFeatureId: 'wills-and-estate-hygiene',
  },
  {
    id: 'faq-inflation',
    question: 'Why does inflation matter when setting long-term goals?',
    keywords: ['inflation', 'prices', 'future cost', 'real return', 'retirement'],
    category: 'Investing',
    answer:
      'At 6% annual inflation, everyday expenses roughly double every 12 years. Saving ₹50,000/month in today’s value won’t cover the same lifestyle in 20 years unless your long-term savings beat inflation.',
    relatedModuleId: 'investing-foundations',
    relatedFeatureId: 'inflation-purchasing-power',
    relatedCalculatorId: 'inflation',
  },
  {
    id: 'faq-ombudsman',
    question: 'My bank charged unfair fees and won’t reply. What can I do?',
    keywords: ['ombudsman', 'complaint', 'unfair', 'fee', 'penalty', 'rbi', 'cms'],
    category: 'Fraud Safety',
    answer:
      'Submit a calm written complaint to the bank first and save the ticket number. If unresolved after 30 days (or rejected unfairly), escalate completely FREE at RBI’s Integrated Ombudsman Portal: cms.rbi.org.in.',
    relatedModuleId: 'fraud-safety',
    relatedFeatureId: 'rbi-ombudsman-consumer-rights',
  },
  {
    id: 'faq-failed-atm',
    question: 'ATM deducted money without dispensing cash — what now?',
    keywords: ['atm', 'cash not dispensed', 'debited', 'failed', 'refund', 't+5'],
    category: 'Banking Basics',
    answer:
      'Save the printed slip and SMS alert, avoid waiting weeks, and log a complaint inside your bank app or branch. Under RBI rules, banks must auto-reverse failed ATM debits within T+5 working days or pay ₹100/day compensation.',
    relatedModuleId: 'banking-basics',
    relatedFeatureId: 'atm-debit-card-safety',
  },
];
