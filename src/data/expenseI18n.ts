import type { ExpenseCategory, Language, PaymentMethod } from '../types';

export interface ExpenseTranslations {
  pageEyebrow: string;
  pageTitle: string;
  pageSubtitle: string;
  addExpenseBtn: string;
  setBudgetsBtn: string;
  exportCsvBtn: string;
  isolatedAccountBadge: string;
  isolatedGuestBadge: string;
  // Dashboard KPI cards
  totalToday: string;
  totalThisWeek: string;
  totalThisMonth: string;
  totalThisYear: string;
  avgDailySpending: string;
  highestCategory: string;
  noCategoryYet: string;
  transactionsCount: string;
  // Budgets
  budgetSectionTitle: string;
  weeklyBudgetTitle: string;
  monthlyBudgetTitle: string;
  budgetSetLabel: string;
  budgetSpentLabel: string;
  budgetRemainingLabel: string;
  budgetOverspentLabel: string;
  budgetNotSet: string;
  budgetAlertWarning: string;
  budgetAlertOver: string;
  budgetOnTrack: string;
  budgetModalTitle: string;
  budgetWeeklyInput: string;
  budgetMonthlyInput: string;
  budgetSaveBtn: string;
  budgetSavedToast: string;
  budgetValidationError: string;
  // Charts
  categoryChartTitle: string;
  categoryChartSubtitle: string;
  monthlyChartTitle: string;
  monthlyChartSubtitle: string;
  chartEmptyTitle: string;
  chartEmptyDesc: string;
  chartAmountLabel: string;
  chartShareLabel: string;
  // Form
  formAddTitle: string;
  formEditTitle: string;
  labelName: string;
  placeholderName: string;
  labelAmount: string;
  placeholderAmount: string;
  labelDate: string;
  labelCategory: string;
  labelPaymentMethod: string;
  labelNotes: string;
  placeholderNotes: string;
  btnSaveExpense: string;
  btnUpdateExpense: string;
  btnCancel: string;
  // Validation & Duplicate warnings
  errNameRequired: string;
  errAmountInvalid: string;
  errAmountPositive: string;
  errDateInvalid: string;
  duplicateWarningTitle: string;
  duplicateWarningDesc: string;
  duplicateConfirmBtn: string;
  // Toasts
  toastAdded: string;
  toastUpdated: string;
  toastDeleted: string;
  toastExported: string;
  // Delete Confirmation Modal
  deleteConfirmTitle: string;
  deleteConfirmDesc: string;
  deleteConfirmBtn: string;
  // Search & Filters
  filtersTitle: string;
  searchPlaceholder: string;
  filterAllCategories: string;
  filterAllPayments: string;
  filterDateFrom: string;
  filterDateTo: string;
  filterMinAmount: string;
  filterMaxAmount: string;
  filterClearBtn: string;
  filterShowingCount: string;
  // Transaction History & Recent
  recentTitle: string;
  historyTitle: string;
  colDate: string;
  colName: string;
  colCategory: string;
  colPayment: string;
  colAmount: string;
  colActions: string;
  actionEdit: string;
  actionDelete: string;
  // Empty states
  emptyTitle: string;
  emptyDesc: string;
  emptyFilteredTitle: string;
  emptyFilteredDesc: string;
  // Categories & Payment Methods
  categories: Record<ExpenseCategory, string>;
  paymentMethods: Record<PaymentMethod, string>;
}

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'food',
  'groceries',
  'transport',
  'bills',
  'rent',
  'shopping',
  'health',
  'education',
  'entertainment',
  'other',
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  'upi',
  'cash',
  'card',
  'bank_transfer',
  'wallet',
];

export const EXPENSE_I18N: Record<Language, ExpenseTranslations> = {
  en: {
    pageEyebrow: 'Daily Money Management',
    pageTitle: 'Expense Tracker',
    pageSubtitle: 'Track every rupee you spend across days, weeks, months, and years with clear budgets and live charts.',
    addExpenseBtn: 'Add Expense',
    setBudgetsBtn: 'Set Budgets',
    exportCsvBtn: 'Export CSV',
    isolatedAccountBadge: 'Private account storage',
    isolatedGuestBadge: 'Guest local storage',
    totalToday: 'Today',
    totalThisWeek: 'This Week',
    totalThisMonth: 'This Month',
    totalThisYear: 'This Year',
    avgDailySpending: 'Avg. Daily Spend',
    highestCategory: 'Top Category',
    noCategoryYet: 'None yet',
    transactionsCount: 'transactions',
    budgetSectionTitle: 'Budget vs Actual Spending',
    weeklyBudgetTitle: 'Weekly Budget',
    monthlyBudgetTitle: 'Monthly Budget',
    budgetSetLabel: 'Budget',
    budgetSpentLabel: 'Spent',
    budgetRemainingLabel: 'Remaining',
    budgetOverspentLabel: 'Overspent by',
    budgetNotSet: 'No budget set yet. Click "Set Budgets" to add a limit.',
    budgetAlertWarning: 'Approaching budget limit (80%+ used).',
    budgetAlertOver: 'Budget exceeded! Review your spending carefully.',
    budgetOnTrack: 'Spending is within your planned budget.',
    budgetModalTitle: 'Set Weekly & Monthly Budgets',
    budgetWeeklyInput: 'Weekly Budget Limit (₹)',
    budgetMonthlyInput: 'Monthly Budget Limit (₹)',
    budgetSaveBtn: 'Save Budgets',
    budgetSavedToast: 'Budgets updated successfully.',
    budgetValidationError: 'Budget amounts must be zero or positive numbers.',
    categoryChartTitle: 'Category-Wise Spending',
    categoryChartSubtitle: 'Breakdown of this month’s expenses by category',
    monthlyChartTitle: 'Monthly Spending Trend',
    monthlyChartSubtitle: 'Total expenses across all 12 months of the current year',
    chartEmptyTitle: 'No chart data yet',
    chartEmptyDesc: 'Add your first expense to see live category and monthly charts.',
    chartAmountLabel: 'Amount',
    chartShareLabel: 'Share',
    formAddTitle: 'Add Daily Expense',
    formEditTitle: 'Edit Expense',
    labelName: 'Expense Name',
    placeholderName: 'e.g., Lunch, Metro Ticket, Milk',
    labelAmount: 'Amount (₹)',
    placeholderAmount: 'e.g., 250',
    labelDate: 'Date',
    labelCategory: 'Category',
    labelPaymentMethod: 'Payment Method',
    labelNotes: 'Notes (Optional)',
    placeholderNotes: 'Add any extra detail or receipt note...',
    btnSaveExpense: 'Save Expense',
    btnUpdateExpense: 'Update Expense',
    btnCancel: 'Cancel',
    errNameRequired: 'Please enter an expense name (at least 2 characters).',
    errAmountInvalid: 'Please enter a valid number for the amount.',
    errAmountPositive: 'Amount must be greater than zero.',
    errDateInvalid: 'Please select a valid date.',
    duplicateWarningTitle: 'Possible Duplicate Transaction',
    duplicateWarningDesc: 'A matching expense with the same name, amount, date, and category already exists. Save anyway?',
    duplicateConfirmBtn: 'Save Anyway',
    toastAdded: 'Expense added successfully.',
    toastUpdated: 'Expense updated successfully.',
    toastDeleted: 'Expense deleted.',
    toastExported: 'Expenses exported to CSV.',
    deleteConfirmTitle: 'Delete Expense?',
    deleteConfirmDesc: 'This action will permanently remove this transaction and recalculate all totals and charts.',
    deleteConfirmBtn: 'Delete',
    filtersTitle: 'Search & Filter Transactions',
    searchPlaceholder: 'Search by name, notes, or category...',
    filterAllCategories: 'All Categories',
    filterAllPayments: 'All Payment Methods',
    filterDateFrom: 'From Date',
    filterDateTo: 'To Date',
    filterMinAmount: 'Min ₹',
    filterMaxAmount: 'Max ₹',
    filterClearBtn: 'Clear Filters',
    filterShowingCount: 'Showing',
    recentTitle: 'Recent Transactions',
    historyTitle: 'Transaction History',
    colDate: 'Date',
    colName: 'Expense',
    colCategory: 'Category',
    colPayment: 'Payment',
    colAmount: 'Amount',
    colActions: 'Actions',
    actionEdit: 'Edit',
    actionDelete: 'Delete',
    emptyTitle: 'No expenses recorded yet',
    emptyDesc: 'Start tracking your daily spending by clicking "Add Expense". All totals, budgets, and charts update automatically.',
    emptyFilteredTitle: 'No matching expenses found',
    emptyFilteredDesc: 'Try adjusting your search text, date range, category, or amount filters.',
    categories: {
      food: 'Food & Dining',
      groceries: 'Groceries',
      transport: 'Transport & Fuel',
      bills: 'Bills & Utilities',
      rent: 'Rent & Housing',
      shopping: 'Shopping',
      health: 'Health & Medical',
      education: 'Education',
      entertainment: 'Entertainment',
      other: 'Other',
    },
    paymentMethods: {
      upi: 'UPI',
      cash: 'Cash',
      card: 'Debit / Credit Card',
      bank_transfer: 'Bank Transfer',
      wallet: 'Digital Wallet',
    },
  },
  te: {
    pageEyebrow: 'రోజువారీ డబ్బు నిర్వహణ',
    pageTitle: 'ఖర్చుల ట్రాకర్',
    pageSubtitle: 'రోజువారీ, వారపు, నెలవారీ మరియు వార్షిక ఖర్చులను స్పష్టమైన బడ్జెట్ మరియు లైవ్ చార్ట్‌లతో సులభంగా ట్రాక్ చేయండి.',
    addExpenseBtn: 'ఖర్చు జోడించండి',
    setBudgetsBtn: 'బడ్జెట్ సెట్ చేయండి',
    exportCsvBtn: 'CSV డౌన్‌లోడ్',
    isolatedAccountBadge: 'వ్యక్తిగత ఖాతా నిల్వ',
    isolatedGuestBadge: 'అతిథి లోకల్ నిల్వ',
    totalToday: 'ఈరోజు',
    totalThisWeek: 'ఈ వారం',
    totalThisMonth: 'ఈ నెల',
    totalThisYear: 'ఈ సంవత్సరం',
    avgDailySpending: 'సగటు రోజువారీ ఖర్చు',
    highestCategory: 'అత్యధిక ఖర్చు వర్గం',
    noCategoryYet: 'ఇంకా లేవు',
    transactionsCount: 'లావాదేవీలు',
    budgetSectionTitle: 'బడ్జెట్ మరియు వాస్తవ ఖర్చు',
    weeklyBudgetTitle: 'వారపు బడ్జెట్',
    monthlyBudgetTitle: 'నెలవారీ బడ్జెట్',
    budgetSetLabel: 'బడ్జెట్',
    budgetSpentLabel: 'ఖర్చు చేసినది',
    budgetRemainingLabel: 'మిగిలినది',
    budgetOverspentLabel: 'పరిమితి మించి ఖర్చు',
    budgetNotSet: 'ఇంకా బడ్జెట్ సెట్ చేయలేదు. పరిమితి జోడించడానికి "బడ్జెట్ సెట్ చేయండి" పై క్లిక్ చేయండి.',
    budgetAlertWarning: 'బడ్జెట్ పరిమితికి చేరువలో ఉన్నారు (80%+ ఉపయోగించబడింది).',
    budgetAlertOver: 'బడ్జెట్ పరిమితి మించిపోయింది! మీ ఖర్చులను సమీక్షించండి.',
    budgetOnTrack: 'మీ ఖర్చు ప్రణాళికాబద్ధమైన బడ్జెట్‌లోనే ఉంది.',
    budgetModalTitle: 'వారపు & నెలవారీ బడ్జెట్‌లను సెట్ చేయండి',
    budgetWeeklyInput: 'వారపు బడ్జెట్ పరిమితి (₹)',
    budgetMonthlyInput: 'నెలవారీ బడ్జెట్ పరిమితి (₹)',
    budgetSaveBtn: 'బడ్జెట్ సేవ్ చేయండి',
    budgetSavedToast: 'బడ్జెట్ విజయవంతంగా అప్‌డేట్ చేయబడింది.',
    budgetValidationError: 'బడ్జెట్ మొత్తాలు సున్నా లేదా ధనాత్మక సంఖ్యలు అయి ఉండాలి.',
    categoryChartTitle: 'వర్గాల వారీ ఖర్చులు',
    categoryChartSubtitle: 'ఈ నెల ఖర్చుల విభజన వర్గాల వారీగా',
    monthlyChartTitle: 'నెలవారీ ఖర్చుల ధోరణి',
    monthlyChartSubtitle: 'ప్రస్తుత సంవత్సరంలోని మొత్తం 12 నెలల ఖర్చులు',
    chartEmptyTitle: 'ఇంకా చార్ట్ డేటా లేదు',
    chartEmptyDesc: 'వర్గాల వారీ మరియు నెలవారీ చార్ట్‌లను చూడటానికి మీ మొదటి ఖర్చును జోడించండి.',
    chartAmountLabel: 'మొత్తం',
    chartShareLabel: 'వాటా',
    formAddTitle: 'రోజువారీ ఖర్చును జోడించండి',
    formEditTitle: 'ఖర్చును సవరించండి',
    labelName: 'ఖర్చు పేరు',
    placeholderName: 'ఉదా., భోజనం, బస్ టికెట్, పాలు',
    labelAmount: 'మొత్తం (₹)',
    placeholderAmount: 'ఉదా., 250',
    labelDate: 'తేదీ',
    labelCategory: 'వర్గం',
    labelPaymentMethod: 'చెల్లింపు విధానం',
    labelNotes: 'గమనికలు (ఐచ్ఛికం)',
    placeholderNotes: 'అదనపు వివరాలు లేదా రసీదు గమనికను జోడించండి...',
    btnSaveExpense: 'ఖర్చు సేవ్ చేయండి',
    btnUpdateExpense: 'ఖర్చు అప్‌డేట్ చేయండి',
    btnCancel: 'రద్దు చేయండి',
    errNameRequired: 'దయచేసి ఖర్చు పేరును నమోదు చేయండి (కనీసం 2 అక్షరాలు).',
    errAmountInvalid: 'దయచేసి మొత్తానికి సరైన సంఖ్యను నమోదు చేయండి.',
    errAmountPositive: 'మొత్తం సున్నా కంటే ఎక్కువగా ఉండాలి.',
    errDateInvalid: 'దయచేసి సరైన తేదీని ఎంచుకోండి.',
    duplicateWarningTitle: 'ఒకే విధమైన లావాదేవీ ఉంది',
    duplicateWarningDesc: 'అదే పేరు, మొత్తం, తేదీ మరియు వర్గంతో ఖర్చు ఇప్పటికే ఉంది. అయినప్పటికీ సేవ్ చేయాలా?',
    duplicateConfirmBtn: 'అయినా సేవ్ చేయండి',
    toastAdded: 'ఖర్చు విజయవంతంగా జోడించబడింది.',
    toastUpdated: 'ఖర్చు విజయవంతంగా అప్‌డేట్ చేయబడింది.',
    toastDeleted: 'ఖర్చు తొలగించబడింది.',
    toastExported: 'ఖర్చులు CSV ఫైల్‌గా ఎగుమతి చేయబడ్డాయి.',
    deleteConfirmTitle: 'ఖర్చును తొలగించాలా?',
    deleteConfirmDesc: 'ఈ చర్య ఈ లావాదేవీని శాశ్వతంగా తొలగిస్తుంది మరియు అన్ని మొత్తాలు, చార్ట్‌లను మళ్ళీ లెక్కిస్తుంది.',
    deleteConfirmBtn: 'తొలగించండి',
    filtersTitle: 'లావాదేవీలను వెతకండి & ఫిల్టర్ చేయండి',
    searchPlaceholder: 'పేరు, గమనికలు లేదా వర్గం ద్వారా వెతకండి...',
    filterAllCategories: 'అన్ని వర్గాలు',
    filterAllPayments: 'అన్ని చెల్లింపు విధానాలు',
    filterDateFrom: 'ప్రారంభ తేదీ',
    filterDateTo: 'ముగింపు తేదీ',
    filterMinAmount: 'కనిష్ట ₹',
    filterMaxAmount: 'గరిష్ట ₹',
    filterClearBtn: 'ఫిల్టర్‌లను క్లియర్ చేయండి',
    filterShowingCount: 'చూపిస్తున్నవి',
    recentTitle: 'ఇటీవలి లావాదేవీలు',
    historyTitle: 'లావాదేవీల చరిత్ర',
    colDate: 'తేదీ',
    colName: 'ఖర్చు',
    colCategory: 'వర్గం',
    colPayment: 'చెల్లింపు',
    colAmount: 'మొత్తం',
    colActions: 'చర్యలు',
    actionEdit: 'సవరించండి',
    actionDelete: 'తొలగించండి',
    emptyTitle: 'ఇంకా ఏ ఖర్చులు నమోదు చేయలేదు',
    emptyDesc: 'మీ రోజువారీ ఖర్చులను ట్రాక్ చేయడానికి "ఖర్చు జోడించండి" పై క్లిక్ చేయండి. అన్ని మొత్తాలు మరియు చార్ట్‌లు స్వయంచాలకంగా అప్‌డేట్ అవుతాయి.',
    emptyFilteredTitle: 'సరిపోయే ఖర్చులు కనుగొనబడలేదు',
    emptyFilteredDesc: 'దయచేసి మీ శోధన పదం, తేదీ పరిధి, వర్గం లేదా మొత్తం ఫిల్టర్‌లను మార్చి ప్రయత్నించండి.',
    categories: {
      food: 'ఆహారం & భోజనం',
      groceries: 'కిరాణా సామాగ్రి',
      transport: 'రవాణా & ఇంధనం',
      bills: 'బిల్లులు & యుటిలిటీస్',
      rent: 'అద్దె & గృహం',
      shopping: 'షాపింగ్',
      health: 'ఆరోగ్యం & వైద్యం',
      education: 'విద్య',
      entertainment: 'వినోదం',
      other: 'ఇతరములు',
    },
    paymentMethods: {
      upi: 'యూపీఐ (UPI)',
      cash: 'నగదు',
      card: 'డెబిట్ / క్రెడిట్ కార్డ్',
      bank_transfer: 'బ్యాంక్ బదిలీ',
      wallet: 'డిజిటల్ వాలెట్',
    },
  },
  hi: {
    pageEyebrow: 'दैनिक धन प्रबंधन',
    pageTitle: 'खर्च ट्रैकर',
    pageSubtitle: 'स्पष्ट बजट और लाइव चार्ट के साथ अपने दैनिक, साप्ताहिक, मासिक और वार्षिक हर खर्च को ट्रैक करें।',
    addExpenseBtn: 'खर्च जोड़ें',
    setBudgetsBtn: 'बजट सेट करें',
    exportCsvBtn: 'CSV डाउनलोड',
    isolatedAccountBadge: 'निजी खाता संग्रहण',
    isolatedGuestBadge: 'अतिथि लोकल संग्रहण',
    totalToday: 'आज',
    totalThisWeek: 'इस सप्ताह',
    totalThisMonth: 'इस महीने',
    totalThisYear: 'इस वर्ष',
    avgDailySpending: 'औसत दैनिक खर्च',
    highestCategory: 'शीर्ष खर्च श्रेणी',
    noCategoryYet: 'अभी कोई नहीं',
    transactionsCount: 'लेन-देन',
    budgetSectionTitle: 'बजट बनाम वास्तविक खर्च',
    weeklyBudgetTitle: 'साप्ताहिक बजट',
    monthlyBudgetTitle: 'मासिक बजट',
    budgetSetLabel: 'बजट',
    budgetSpentLabel: 'खर्च किया',
    budgetRemainingLabel: 'शेष राशि',
    budgetOverspentLabel: 'सीमा से अधिक खर्च',
    budgetNotSet: 'अभी कोई बजट सेट नहीं है। सीमा जोड़ने के लिए "बजट सेट करें" पर क्लिक करें।',
    budgetAlertWarning: 'आप बजट सीमा के करीब हैं (80%+ उपयोग हो चुका है)।',
    budgetAlertOver: 'बजट सीमा पार हो गई! कृपया अपने खर्चों की समीक्षा करें।',
    budgetOnTrack: 'आपका खर्च योजना के अनुसार बजट के भीतर है।',
    budgetModalTitle: 'साप्ताहिक और मासिक बजट सेट करें',
    budgetWeeklyInput: 'साप्ताहिक बजट सीमा (₹)',
    budgetMonthlyInput: 'मासिक बजट सीमा (₹)',
    budgetSaveBtn: 'बजट सहेजें',
    budgetSavedToast: 'बजट सफलतापूर्वक अपडेट किया गया।',
    budgetValidationError: 'बजट राशि शून्य या धनात्मक संख्या होनी चाहिए।',
    categoryChartTitle: 'श्रेणी-वार खर्च',
    categoryChartSubtitle: 'इस महीने के खर्चों का श्रेणी के अनुसार विवरण',
    monthlyChartTitle: 'मासिक खर्च रुझान',
    monthlyChartSubtitle: 'चालू वर्ष के सभी 12 महीनों का कुल खर्च',
    chartEmptyTitle: 'अभी कोई चार्ट डेटा नहीं है',
    chartEmptyDesc: 'श्रेणी और मासिक चार्ट देखने के लिए अपना पहला खर्च जोड़ें।',
    chartAmountLabel: 'राशि',
    chartShareLabel: 'हिस्सा',
    formAddTitle: 'दैनिक खर्च जोड़ें',
    formEditTitle: 'खर्च संपादित करें',
    labelName: 'खर्च का नाम',
    placeholderName: 'उदा., भोजन, मेट्रो टिकट, दूध',
    labelAmount: 'राशि (₹)',
    placeholderAmount: 'उदा., 250',
    labelDate: 'तारीख',
    labelCategory: 'श्रेणी',
    labelPaymentMethod: 'भुगतान विधि',
    labelNotes: 'नोट्स (वैकल्पिक)',
    placeholderNotes: 'कोई अतिरिक्त विवरण या रसीद नोट जोड़ें...',
    btnSaveExpense: 'खर्च सहेजें',
    btnUpdateExpense: 'खर्च अपडेट करें',
    btnCancel: 'रद्द करें',
    errNameRequired: 'कृपया खर्च का नाम दर्ज करें (कम से कम 2 अक्षर)।',
    errAmountInvalid: 'कृपया राशि के लिए एक मान्य संख्या दर्ज करें।',
    errAmountPositive: 'राशि शून्य से अधिक होनी चाहिए।',
    errDateInvalid: 'कृपया एक मान्य तारीख चुनें।',
    duplicateWarningTitle: 'संभावित डुप्लिकेट लेन-देन',
    duplicateWarningDesc: 'इसी नाम, राशि, तारीख और श्रेणी का खर्च पहले से मौजूद है। क्या फिर भी सहेजना है?',
    duplicateConfirmBtn: 'फिर भी सहेजें',
    toastAdded: 'खर्च सफलतापूर्वक जोड़ा गया।',
    toastUpdated: 'खर्च सफलतापूर्वक अपडेट किया गया।',
    toastDeleted: 'खर्च हटा दिया गया।',
    toastExported: 'खर्च CSV के रूप में निर्यात किए गए।',
    deleteConfirmTitle: 'खर्च हटाएँ?',
    deleteConfirmDesc: 'यह क्रिया इस लेन-देन को स्थायी रूप से हटा देगी और सभी कुल व चार्ट पुनः गणना करेगी।',
    deleteConfirmBtn: 'हटाएँ',
    filtersTitle: 'लेन-देन खोजें और फ़िल्टर करें',
    searchPlaceholder: 'नाम, नोट्स या श्रेणी से खोजें...',
    filterAllCategories: 'सभी श्रेणियाँ',
    filterAllPayments: 'सभी भुगतान विधियाँ',
    filterDateFrom: 'तारीख से',
    filterDateTo: 'तारीख तक',
    filterMinAmount: 'न्यूनतम ₹',
    filterMaxAmount: 'अधिकतम ₹',
    filterClearBtn: 'फ़िल्टर साफ़ करें',
    filterShowingCount: 'दिखा रहे हैं',
    recentTitle: 'हाल के लेन-देन',
    historyTitle: 'लेन-देन इतिहास',
    colDate: 'तारीख',
    colName: 'खर्च',
    colCategory: 'श्रेणी',
    colPayment: 'भुगतान',
    colAmount: 'राशि',
    colActions: 'क्रियाएँ',
    actionEdit: 'संपादित करें',
    actionDelete: 'हटाएँ',
    emptyTitle: 'अभी कोई खर्च दर्ज नहीं है',
    emptyDesc: 'अपने दैनिक खर्च ट्रैक करने के लिए "खर्च जोड़ें" पर क्लिक करें। सभी कुल, बजट और चार्ट अपने आप अपडेट होंगे।',
    emptyFilteredTitle: 'कोई मेल खाने वाला खर्च नहीं मिला',
    emptyFilteredDesc: 'कृपया अपनी खोज, तारीख सीमा, श्रेणी या राशि फ़िल्टर बदलकर देखें।',
    categories: {
      food: 'भोजन और डाइनिंग',
      groceries: 'किराना सामान',
      transport: 'परिवहन और ईंधन',
      bills: 'बिल और यूटिलिटीज',
      rent: 'किराया और आवास',
      shopping: 'खरीदारी',
      health: 'स्वास्थ्य और चिकित्सा',
      education: 'शिक्षा',
      entertainment: 'मनोरंजन',
      other: 'अन्य',
    },
    paymentMethods: {
      upi: 'यूपीआई (UPI)',
      cash: 'नकद',
      card: 'डेबिट / क्रेडिट कार्ड',
      bank_transfer: 'बैंक ट्रांसफ़र',
      wallet: 'डिजिटल वॉलेट',
    },
  },
  ta: {
    pageEyebrow: 'தினசரி பண மேலாண்மை',
    pageTitle: 'செலவு கண்காணிப்பி',
    pageSubtitle: 'தெளிவான பட்ஜெட் மற்றும் நேரடி வரைபடங்களுடன் உங்கள் தினசரி, வாராந்திர, மாதாந்திர மற்றும் வருடாந்திர செலவுகளைக் கண்காணிக்கவும்.',
    addExpenseBtn: 'செலவைச் சேர்',
    setBudgetsBtn: 'பட்ஜெட் அமை',
    exportCsvBtn: 'CSV பதிவிறக்கு',
    isolatedAccountBadge: 'தனிப்பட்ட கணக்கு சேமிப்பு',
    isolatedGuestBadge: 'விருந்தினர் உள்ளூர் சேமிப்பு',
    totalToday: 'இன்று',
    totalThisWeek: 'இந்த வாரம்',
    totalThisMonth: 'இந்த மாதம்',
    totalThisYear: 'இந்த ஆண்டு',
    avgDailySpending: 'சராசரி தினசரி செலவு',
    highestCategory: 'அதிக செலவு வகை',
    noCategoryYet: 'இன்னும் இல்லை',
    transactionsCount: 'பரிவர்த்தனைகள்',
    budgetSectionTitle: 'பட்ஜெட் மற்றும் உண்மையான செலவு',
    weeklyBudgetTitle: 'வாராந்திர பட்ஜெட்',
    monthlyBudgetTitle: 'மாதாந்திர பட்ஜெட்',
    budgetSetLabel: 'பட்ஜெட்',
    budgetSpentLabel: 'செலவு செய்தது',
    budgetRemainingLabel: 'மீதமுள்ளது',
    budgetOverspentLabel: 'வரம்பை மீறிய செலவு',
    budgetNotSet: 'பட்ஜெட் இன்னும் அமைக்கப்படவில்லை. வரம்பைச் சேர்க்க "பட்ஜெட் அமை" என்பதைக் கிளிக் செய்யவும்.',
    budgetAlertWarning: 'பட்ஜெட் வரம்பை நெருங்கிவிட்டீர்கள் (80%+ பயன்படுத்தப்பட்டது).',
    budgetAlertOver: 'பட்ஜெட் வரம்பு மீறப்பட்டது! உங்கள் செலவுகளைச் சரிபார்க்கவும்.',
    budgetOnTrack: 'உங்கள் செலவு திட்டமிட்ட பட்ஜெட்டிற்குள் உள்ளது.',
    budgetModalTitle: 'வாராந்திர & மாதாந்திர பட்ஜெட் அமை',
    budgetWeeklyInput: 'வாராந்திர பட்ஜெட் வரம்பு (₹)',
    budgetMonthlyInput: 'மாதாந்திர பட்ஜெட் வரம்பு (₹)',
    budgetSaveBtn: 'பட்ஜெட்டைச் சேமி',
    budgetSavedToast: 'பட்ஜெட் வெற்றிகரமாகப் புதுப்பிக்கப்பட்டது.',
    budgetValidationError: 'பட்ஜெட் தொகை பூஜ்ஜியம் அல்லது நேர்மறை எண்ணாக இருக்க வேண்டும்.',
    categoryChartTitle: 'வகை வாரியான செலவு',
    categoryChartSubtitle: 'இந்த மாதச் செலவுகளின் வகை வாரியான விவரம்',
    monthlyChartTitle: 'மாதாந்திர செலவுப் போக்கு',
    monthlyChartSubtitle: 'நடப்பு ஆண்டின் 12 மாத மொத்தச் செலவுகள்',
    chartEmptyTitle: 'வரைபடத் தரவு இன்னும் இல்லை',
    chartEmptyDesc: 'வகை மற்றும் மாதாந்திர வரைபடங்களைப் பார்க்க உங்கள் முதல் செலவைச் சேர்க்கவும்.',
    chartAmountLabel: 'தொகை',
    chartShareLabel: 'பங்கு',
    formAddTitle: 'தினசரி செலவைச் சேர்',
    formEditTitle: 'செலவைத் திருத்து',
    labelName: 'செலவு பெயர்',
    placeholderName: 'எ.கா., மதிய உணவு, பேருந்து டிக்கெட், பால்',
    labelAmount: 'தொகை (₹)',
    placeholderAmount: 'எ.கா., 250',
    labelDate: 'தேதி',
    labelCategory: 'வகை',
    labelPaymentMethod: 'கட்டண முறை',
    labelNotes: 'குறிப்புகள் (விருப்பமானது)',
    placeholderNotes: 'கூடுதல் விவரம் அல்லது ரசீது குறிப்பைச் சேர்க்கவும்...',
    btnSaveExpense: 'செலவைச் சேமி',
    btnUpdateExpense: 'செலவைப் புதுப்பி',
    btnCancel: 'ரத்து செய்',
    errNameRequired: 'செலவு பெயரை உள்ளிடவும் (குறைந்தது 2 எழுத்துகள்).',
    errAmountInvalid: 'தொகைக்கு சரியான எண்ணை உள்ளிடவும்.',
    errAmountPositive: 'தொகை பூஜ்ஜியத்தை விட அதிகமாக இருக்க வேண்டும்.',
    errDateInvalid: 'சரியான தேதியைத் தேர்ந்தெடுக்கவும்.',
    duplicateWarningTitle: 'ஒரே மாதிரியான பரிவர்த்தனை உள்ளது',
    duplicateWarningDesc: 'இதே பெயர், தொகை, தேதி மற்றும் வகையுடன் செலவு ஏற்கனவே உள்ளது. இருப்பினும் சேமிக்கவா?',
    duplicateConfirmBtn: 'இருப்பினும் சேமி',
    toastAdded: 'செலவு வெற்றிகரமாகச் சேர்க்கப்பட்டது.',
    toastUpdated: 'செலவு வெற்றிகரமாகப் புதுப்பிக்கப்பட்டது.',
    toastDeleted: 'செலவு நீக்கப்பட்டது.',
    toastExported: 'செலவுகள் CSV கோப்பாகப் பதிவிறக்கப்பட்டன.',
    deleteConfirmTitle: 'செலவை நீக்கவா?',
    deleteConfirmDesc: 'இந்தச் செயல் இப்பரிவர்த்தனையை நிரந்தரமாக நீக்கி, அனைத்து மொத்தத் தொகை மற்றும் வரைபடங்களை மறுகணக்கிடும்.',
    deleteConfirmBtn: 'நீக்கு',
    filtersTitle: 'பரிவர்த்தனைகளைத் தேடு & வடிகட்டு',
    searchPlaceholder: 'பெயர், குறிப்புகள் அல்லது வகையால் தேடு...',
    filterAllCategories: 'அனைத்து வகைகள்',
    filterAllPayments: 'அனைத்து கட்டண முறைகள்',
    filterDateFrom: 'தொடக்கத் தேதி',
    filterDateTo: 'முடிவுத் தேதி',
    filterMinAmount: 'குறைந்தபட்ச ₹',
    filterMaxAmount: 'அதிகபட்ச ₹',
    filterClearBtn: 'வடிகட்டிகளை அழி',
    filterShowingCount: 'காட்டுவது',
    recentTitle: 'சமீபத்திய பரிவர்த்தனைகள்',
    historyTitle: 'பரிவர்த்தனை வரலாறு',
    colDate: 'தேதி',
    colName: 'செலவு',
    colCategory: 'வகை',
    colPayment: 'கட்டணம்',
    colAmount: 'தொகை',
    colActions: 'செயல்கள்',
    actionEdit: 'திருத்து',
    actionDelete: 'நீக்கு',
    emptyTitle: 'இன்னும் செலவுகள் எதுவும் சேர்க்கப்படவில்லை',
    emptyDesc: 'உங்கள் தினசரி செலவுகளைக் கண்காணிக்க "செலவைச் சேர்" என்பதைக் கிளிக் செய்யவும். அனைத்து மொத்தங்களும் வரைபடங்களும் தானாகப் புதுப்பிக்கப்படும்.',
    emptyFilteredTitle: 'பொருந்தும் செலவுகள் எதுவும் இல்லை',
    emptyFilteredDesc: 'தேடல் சொல், தேதி வரம்பு, வகை அல்லது தொகை வடிகட்டிகளை மாற்றி முயற்சிக்கவும்.',
    categories: {
      food: 'உணவு & சிற்றுண்டி',
      groceries: 'மளிகைப் பொருட்கள்',
      transport: 'போக்குவரத்து & எரிபொருள்',
      bills: 'பில்கள் & சேவைகள்',
      rent: 'வாடகை & வீடு',
      shopping: 'ஷாப்பிங்',
      health: 'சுகாதாரம் & மருத்துவம்',
      education: 'கல்வி',
      entertainment: 'பொழுதுபோக்கு',
      other: 'மற்றவை',
    },
    paymentMethods: {
      upi: 'யூபிஐ (UPI)',
      cash: 'ரொக்கம்',
      card: 'டெபிட் / கிரெடிட் கார்டு',
      bank_transfer: 'வங்கிப் பரிமாற்றம்',
      wallet: 'டிஜிட்டல் வாலெட்',
    },
  },
};
