import type { Language } from '../types';
import type { AnalyticsPresetCategoryKey } from '../utils/financialAnalytics';

export interface AnalyticsStrings {
  dashboardTitle: string;
  dashboardSubtitle: string;
  hypotheticalBadge: string;
  actualDataBadge: string;
  disclaimerNote: string;
  inputsHeading: string;
  resetDefaults: string;
  // Inputs
  currentCost: string;
  inflationRate: string;
  interestRate: string;
  timeHorizon: string;
  monthlySavings: string;
  initialSavings: string;
  targetAmount: string;
  compoundingFreq: string;
  freqYearly: string;
  freqQuarterly: string;
  freqMonthly: string;
  adjustTargetLabel: string;
  yearsUnit: string;
  perYearUnit: string;
  perMonthUnit: string;
  // Validation
  errInvalid: string;
  errNegative: string;
  errRangeRate: string;
  errRangeYears: string;
  // KPI Summary
  kpiFutureCost: string;
  kpiPurchasingPower: string;
  kpiNominalSavings: string;
  kpiRealSavings: string;
  kpiTotalContributed: string;
  kpiInvestmentGains: string;
  kpiRealReturn: string;
  kpiSavingsGap: string;
  kpiGoalSurplus: string;
  kpiErosion: string;
  kpiMultiplier: string;
  // Goal Tracker
  goalHeading: string;
  goalTargetLabel: string;
  goalProjectedLabel: string;
  goalProgressLabel: string;
  goalOnTrack: string;
  goalShortfall: string;
  goalReachedInYear: string;
  goalNotReached: string;
  goalExtraMonthlyNeeded: string;
  // Tabs
  tabOverview: string;
  tabCategories: string;
  tabScenarios: string;
  tabTable: string;
  // Chart titles & axes
  chartFutureCostTitle: string;
  chartSavingsGrowthTitle: string;
  chartPurchasingPowerTitle: string;
  chartYearlyCompareTitle: string;
  chartReturnVsInflationTitle: string;
  chartCategoryPieTitle: string;
  chartCategoryBarTitle: string;
  chartMonthlyTrendTitle: string;
  chartScenarioCompareTitle: string;
  axisYear: string;
  axisAmountINR: string;
  axisRatePct: string;
  axisMonth: string;
  axisCategory: string;
  // Legends
  legendFutureCost: string;
  legendCurrentCost: string;
  legendNominalSavings: string;
  legendRealSavings: string;
  legendContributed: string;
  legendTarget: string;
  legendPurchasingPower: string;
  legendNominalReturn: string;
  legendInflation: string;
  legendRealReturn: string;
  legendActualSpend: string;
  legendProjectedMonthly: string;
  legendTodayAnnual: string;
  legendFutureAnnual: string;
  legendSavingsGap: string;
  // Category section
  categoriesHeading: string;
  categoriesSubtitle: string;
  categoriesToggleToday: string;
  categoriesToggleFuture: string;
  addCategoryTitle: string;
  customCategoryName: string;
  customCategoryPlaceholder: string;
  monthlyCostLabel: string;
  addCategoryBtn: string;
  removeLabel: string;
  confirmDeleteCategory: string;
  totalCurrentMonthly: string;
  totalFutureMonthly: string;
  weightedInflation: string;
  catEmptyState: string;
  catErrName: string;
  catErrCost: string;
  catLabels: Record<AnalyticsPresetCategoryKey, string>;
  // Monthly Trend
  trendEmptyTitle: string;
  trendEmptyBody: string;
  trendSyncNote: string;
  openExpenseTracker: string;
  // Scenarios
  scenariosHeading: string;
  scenariosSubtitle: string;
  scenarioNamePlaceholder: string;
  saveScenarioBtn: string;
  scenarioLimitNote: string;
  scenarioEmpty: string;
  loadScenario: string;
  deleteScenario: string;
  confirmDeleteScenario: string;
  selectedForCompare: string;
  compareScenariosLabel: string;
  selectUpTo3: string;
  scenarioColName: string;
  scenarioColInflation: string;
  scenarioColInterest: string;
  scenarioColYears: string;
  scenarioColMonthlySave: string;
  scenarioColFutureCost: string;
  scenarioColNominalSave: string;
  scenarioColRealSave: string;
  scenarioColGap: string;
  // Table
  tableHeading: string;
  tableYear: string;
  tableAnnualCost: string;
  tableMonthlyCost: string;
  tablePurchasingPower: string;
  tableContributed: string;
  tableNominalSavings: string;
  tableRealSavings: string;
  tableGains: string;
  tableTarget: string;
  tableGap: string;
  tableErosion: string;
  // Export
  exportCsv: string;
  exportPdf: string;
  exportSuccessCsv: string;
  cancel: string;
  confirm: string;
  noDataChart: string;
}

export const ANALYTICS_I18N: Record<Language, AnalyticsStrings> = {
  en: {
    dashboardTitle: 'Advanced Financial Analytics & Inflation Simulator',
    dashboardSubtitle:
      'Model future costs, purchasing power erosion, inflation-adjusted savings, compound growth, category costs, and goal gaps in real time.',
    hypotheticalBadge: 'Hypothetical Projection',
    actualDataBadge: 'Actual Expense Tracker Data',
    disclaimerNote:
      'Projections shown here are mathematical simulations based on your inputs — not guaranteed returns or live market quotes. Actual spending trends use only your recorded Expense Tracker entries.',
    inputsHeading: 'Simulation Inputs',
    resetDefaults: 'Reset',
    currentCost: 'Current Cost / Annual Expense',
    inflationRate: 'Inflation Rate',
    interestRate: 'Investment / Interest Rate',
    timeHorizon: 'Time Horizon',
    monthlySavings: 'Monthly Savings',
    initialSavings: 'Starting Savings',
    targetAmount: 'Financial Goal Target',
    compoundingFreq: 'Compounding Frequency',
    freqYearly: 'Yearly',
    freqQuarterly: 'Quarterly',
    freqMonthly: 'Monthly',
    adjustTargetLabel: 'Adjust goal target for inflation',
    yearsUnit: 'yr',
    perYearUnit: '% / yr',
    perMonthUnit: '/ mo',
    errInvalid: 'Enter a valid number.',
    errNegative: 'Value cannot be negative.',
    errRangeRate: 'Rate must be between 0% and 50%.',
    errRangeYears: 'Time horizon must be between 1 and 50 years.',
    kpiFutureCost: 'Future Cost',
    kpiPurchasingPower: 'Purchasing Power Today',
    kpiNominalSavings: 'Nominal Savings',
    kpiRealSavings: 'Inflation-Adjusted Savings',
    kpiTotalContributed: 'Total Contributed',
    kpiInvestmentGains: 'Compound Gains',
    kpiRealReturn: 'Real Return (Fisher)',
    kpiSavingsGap: 'Savings Gap',
    kpiGoalSurplus: 'Projected Surplus',
    kpiErosion: 'Value Lost to Inflation',
    kpiMultiplier: 'Cost Multiplier',
    goalHeading: 'Financial Goal Tracking',
    goalTargetLabel: 'Effective Goal Target',
    goalProjectedLabel: 'Projected Corpus',
    goalProgressLabel: 'Goal Progress',
    goalOnTrack: 'On track to meet your goal!',
    goalShortfall: 'Shortfall projected against target',
    goalReachedInYear: 'Target reached in Year',
    goalNotReached: 'Target not reached within horizon',
    goalExtraMonthlyNeeded: 'Extra monthly savings needed',
    tabOverview: 'Overview & Charts',
    tabCategories: 'Categories',
    tabScenarios: 'Scenarios (Compare 3)',
    tabTable: 'Annual Data Table',
    chartFutureCostTitle: 'Future Cost Growth Projection',
    chartSavingsGrowthTitle: 'Savings Growth: Nominal vs Inflation-Adjusted',
    chartPurchasingPowerTitle: 'Purchasing Power Decay Over Time',
    chartYearlyCompareTitle: 'Yearly Comparison: Cost vs Savings vs Target',
    chartReturnVsInflationTitle: 'Inflation vs Investment Return Comparison',
    chartCategoryPieTitle: 'Category-wise Expense Distribution',
    chartCategoryBarTitle: 'Category Expenditure: Today vs Future (Annual)',
    chartMonthlyTrendTitle: 'Monthly Spending Trend (Actual Expense Data)',
    chartScenarioCompareTitle: 'Saved Scenario Comparison (Projected Savings)',
    axisYear: 'Year',
    axisAmountINR: 'Amount (INR)',
    axisRatePct: 'Annual Rate (%)',
    axisMonth: 'Month',
    axisCategory: 'Category',
    legendFutureCost: 'Future Cost',
    legendCurrentCost: 'Today’s Cost',
    legendNominalSavings: 'Nominal Savings',
    legendRealSavings: 'Real Savings (Today’s ₹)',
    legendContributed: 'Total Contributed',
    legendTarget: 'Goal Target',
    legendPurchasingPower: 'Purchasing Power',
    legendNominalReturn: 'Nominal Return',
    legendInflation: 'Inflation Rate',
    legendRealReturn: 'Real Return',
    legendActualSpend: 'Actual Spend',
    legendProjectedMonthly: 'Hypothetical Monthly Cost',
    legendTodayAnnual: 'Today (Annual)',
    legendFutureAnnual: 'Future (Annual)',
    legendSavingsGap: 'Savings Gap',
    categoriesHeading: 'Category-wise Financial Analysis',
    categoriesSubtitle:
      'Customize inflation rates and monthly costs across Groceries, College Tuition, Medical, Rent, Family Goals, or your own custom categories.',
    categoriesToggleToday: 'Today',
    categoriesToggleFuture: 'Future',
    addCategoryTitle: 'Add Custom Category',
    customCategoryName: 'Category Name',
    customCategoryPlaceholder: 'e.g. Parents Care, Vehicle, Travel',
    monthlyCostLabel: 'Monthly Cost (₹)',
    addCategoryBtn: 'Add Category',
    removeLabel: 'Remove',
    confirmDeleteCategory: 'Remove this category from your analysis?',
    totalCurrentMonthly: 'Current Monthly Total',
    totalFutureMonthly: 'Future Monthly Total',
    weightedInflation: 'Weighted Avg Inflation',
    catEmptyState: 'No categories yet. Add a custom category above to visualize distribution.',
    catErrName: 'Please enter a category name (at least 2 characters).',
    catErrCost: 'Enter a valid non-negative monthly cost.',
    catLabels: {
      groceries: 'Groceries',
      tuition: 'College Tuition Fees',
      medical: 'Medical Expenses',
      rent: 'House Rent',
      family_goals: 'Family Goals & Events',
      custom: 'Custom',
    },
    trendEmptyTitle: 'No actual expenses recorded yet',
    trendEmptyBody:
      'We never display fake spending data. Add real transactions in the Expense Tracker to compare your actual monthly trend here.',
    trendSyncNote: 'Showing real transactions saved in your PocketSaathi Expense Tracker (last 12 months).',
    openExpenseTracker: 'Open Expense Tracker',
    scenariosHeading: 'Compare Saved Hypothetical Scenarios',
    scenariosSubtitle:
      'Save your current simulation parameters and compare up to 3 scenarios side-by-side.',
    scenarioNamePlaceholder: 'Scenario name (e.g. Conservative FD, SIP Growth)',
    saveScenarioBtn: 'Save Scenario',
    scenarioLimitNote: 'Scenarios are stored locally per user profile.',
    scenarioEmpty: 'No saved scenarios yet. Save your first scenario above to start comparing.',
    loadScenario: 'Load',
    deleteScenario: 'Delete',
    confirmDeleteScenario: 'Delete this saved scenario?',
    selectedForCompare: 'Comparing',
    compareScenariosLabel: 'Side-by-Side Comparison',
    selectUpTo3: 'Select up to 3 scenarios to compare on the chart and table.',
    scenarioColName: 'Scenario',
    scenarioColInflation: 'Inflation',
    scenarioColInterest: 'Return',
    scenarioColYears: 'Years',
    scenarioColMonthlySave: 'Monthly Save',
    scenarioColFutureCost: 'Future Cost',
    scenarioColNominalSave: 'Nominal Savings',
    scenarioColRealSave: 'Real Savings',
    scenarioColGap: 'Gap / Surplus',
    tableHeading: 'Annual Projection Data Table',
    tableYear: 'Year',
    tableAnnualCost: 'Annual Cost',
    tableMonthlyCost: 'Monthly Cost',
    tablePurchasingPower: 'Purchasing Power',
    tableContributed: 'Contributed',
    tableNominalSavings: 'Nominal Savings',
    tableRealSavings: 'Real Savings',
    tableGains: 'Gains',
    tableTarget: 'Target',
    tableGap: 'Gap / Surplus',
    tableErosion: 'Erosion %',
    exportCsv: 'Export CSV',
    exportPdf: 'Print / PDF',
    exportSuccessCsv: 'CSV downloaded.',
    cancel: 'Cancel',
    confirm: 'Confirm',
    noDataChart: 'Fix input errors or add data to render this chart.',
  },
  te: {
    dashboardTitle: 'అధునాతన ఆర్థిక విశ్లేషణ & ద్రవ్యోల్బణ సిమ్యులేటర్',
    dashboardSubtitle:
      'భవిష్యత్ ఖర్చులు, కొనుగోలు శక్తి తగ్గుదల, ద్రవ్యోల్బణ-సర్దుబాటు పొదుపు, చక్రవడ్డీ వృద్ధి, విభాగాల వారీ ఖర్చులు మరియు లక్ష్య వ్యత్యాసాన్ని తక్షణమే అంచనా వేయండి.',
    hypotheticalBadge: 'ఊహాత్మక అంచనా',
    actualDataBadge: 'వాస్తవ ఖర్చుల ట్రాకర్ డేటా',
    disclaimerNote:
      'ఇక్కడ చూపే అంచనాలు మీ ఇన్‌పుట్‌ల ఆధారంగా చేసిన గణిత అనుకరణలు మాత్రమే — హామీ ఇచ్చిన రాబడి కాదు. వాస్తవ ఖర్చుల ట్రెండ్ మీ Expense Tracker నమోదులను మాత్రమే ఉపయోగిస్తుంది.',
    inputsHeading: 'సిమ్యులేషన్ ఇన్‌పుట్‌లు',
    resetDefaults: 'రీసెట్',
    currentCost: 'ప్రస్తుత ఖర్చు / వార్షిక వ్యయం',
    inflationRate: 'ద్రవ్యోల్బణ రేటు',
    interestRate: 'పెట్టుబడి / వడ్డీ రేటు',
    timeHorizon: 'సమయ పరిధి',
    monthlySavings: 'నెలవారీ పొదుపు',
    initialSavings: 'ప్రారంభ పొదుపు',
    targetAmount: 'ఆర్థిక లక్ష్య మొత్తం',
    compoundingFreq: 'చక్రవడ్డీ విధానం',
    freqYearly: 'వార్షికం',
    freqQuarterly: 'త్రైమాసికం',
    freqMonthly: 'నెలవారీ',
    adjustTargetLabel: 'ద్రవ్యోల్బణానికి అనుగుణంగా లక్ష్యాన్ని సర్దుబాటు చేయండి',
    yearsUnit: 'సం.',
    perYearUnit: '% / సం.',
    perMonthUnit: '/ నెల',
    errInvalid: 'సరైన సంఖ్యను నమోదు చేయండి.',
    errNegative: 'విలువ రుణాత్మకంగా ఉండకూడదు.',
    errRangeRate: 'రేటు 0% నుండి 50% మధ్య ఉండాలి.',
    errRangeYears: 'సమయ పరిధి 1 నుండి 50 సంవత్సరాల మధ్య ఉండాలి.',
    kpiFutureCost: 'భవిష్యత్ ఖర్చు',
    kpiPurchasingPower: 'నేటి కొనుగోలు శక్తి',
    kpiNominalSavings: 'మొత్తం పొదుపు (నామమాత్రపు)',
    kpiRealSavings: 'ద్రవ్యోల్బణ-సర్దుబాటు పొదుపు',
    kpiTotalContributed: 'మొత్తం పెట్టుబడి',
    kpiInvestmentGains: 'చక్రవడ్డీ లాభాలు',
    kpiRealReturn: 'వాస్తవ రాబడి (ఫిషర్)',
    kpiSavingsGap: 'పొదుపు లోటు',
    kpiGoalSurplus: 'అంచనా అదనపు మొత్తం',
    kpiErosion: 'ద్రవ్యోల్బణంతో కోల్పోయిన విలువ',
    kpiMultiplier: 'ఖర్చు గుణకం',
    goalHeading: 'ఆర్థిక లక్ష్య ట్రాకింగ్',
    goalTargetLabel: 'అవసరమైన లక్ష్య మొత్తం',
    goalProjectedLabel: 'అంచనా నిధి',
    goalProgressLabel: 'లక్ష్య పురోగతి',
    goalOnTrack: 'మీ లక్ష్యాన్ని చేరుకునే దిశలో ఉన్నారు!',
    goalShortfall: 'లక్ష్యానికి ఇంకా లోటు అంచనా',
    goalReachedInYear: 'లక్ష్యం చేరుకునే సంవత్సరం:',
    goalNotReached: 'ఈ వ్యవధిలో లక్ష్యం చేరుకోలేదు',
    goalExtraMonthlyNeeded: 'అదనపు నెలవారీ పొదుపు అవసరం',
    tabOverview: 'సమీక్ష & చార్ట్‌లు',
    tabCategories: 'విభాగాలు',
    tabScenarios: 'దృశ్యాలు (3 పోల్చండి)',
    tabTable: 'వార్షిక డేటా పట్టిక',
    chartFutureCostTitle: 'భవిష్యత్ ఖర్చు వృద్ధి అంచనా',
    chartSavingsGrowthTitle: 'పొదుపు వృద్ధి: నామమాత్రపు vs వాస్తవ విలువ',
    chartPurchasingPowerTitle: 'కాలక్రమేణా కొనుగోలు శక్తి తగ్గుదల',
    chartYearlyCompareTitle: 'వార్షిక పోలిక: ఖర్చు vs పొదుపు vs లక్ష్యం',
    chartReturnVsInflationTitle: 'ద్రవ్యోల్బణం vs పెట్టుబడి రాబడి పోలిక',
    chartCategoryPieTitle: 'విభాగాల వారీ ఖర్చు పంపిణీ',
    chartCategoryBarTitle: 'విభాగాల వ్యయం: నేడు vs భవిష్యత్తు (వార్షికం)',
    chartMonthlyTrendTitle: 'నెలవారీ ఖర్చుల ట్రెండ్ (వాస్తవ డేటా)',
    chartScenarioCompareTitle: 'సేవ్ చేసిన దృశ్యాల పోలిక (అంచనా పొదుపు)',
    axisYear: 'సంవత్సరం',
    axisAmountINR: 'మొత్తం (INR)',
    axisRatePct: 'వార్షిక రేటు (%)',
    axisMonth: 'నెల',
    axisCategory: 'విభాగం',
    legendFutureCost: 'భవిష్యత్ ఖర్చు',
    legendCurrentCost: 'నేటి ఖర్చు',
    legendNominalSavings: 'నామమాత్రపు పొదుపు',
    legendRealSavings: 'వాస్తవ పొదుపు (నేటి ₹)',
    legendContributed: 'మొత్తం పెట్టుబడి',
    legendTarget: 'లక్ష్యం',
    legendPurchasingPower: 'కొనుగోలు శక్తి',
    legendNominalReturn: 'నామమాత్రపు రాబడి',
    legendInflation: 'ద్రవ్యోల్బణం',
    legendRealReturn: 'వాస్తవ రాబడి',
    legendActualSpend: 'వాస్తవ ఖర్చు',
    legendProjectedMonthly: 'ఊహాత్మక నెలవారీ ఖర్చు',
    legendTodayAnnual: 'నేడు (వార్షికం)',
    legendFutureAnnual: 'భవిష్యత్తు (వార్షికం)',
    legendSavingsGap: 'పొదుపు లోటు',
    categoriesHeading: 'విభాగాల వారీ ఆర్థిక విశ్లేషణ',
    categoriesSubtitle:
      'కిరాణా, కాలేజీ ఫీజులు, వైద్య ఖర్చులు, ఇంటి అద్దె, కుటుంబ లక్ష్యాలు లేదా మీ కస్టమ్ విభాగాల కోసం ద్రవ్యోల్బణ రేట్లను మార్చండి.',
    categoriesToggleToday: 'నేడు',
    categoriesToggleFuture: 'భవిష్యత్తు',
    addCategoryTitle: 'కస్టమ్ విభాగాన్ని జోడించండి',
    customCategoryName: 'విభాగం పేరు',
    customCategoryPlaceholder: 'ఉదా. తల్లిదండ్రుల సంరక్షణ, వాహనం, ప్రయాణం',
    monthlyCostLabel: 'నెలవారీ ఖర్చు (₹)',
    addCategoryBtn: 'విభాగాన్ని జోడించండి',
    removeLabel: 'తొలగించు',
    confirmDeleteCategory: 'ఈ విభాగాన్ని విశ్లేషణ నుండి తొలగించాలా?',
    totalCurrentMonthly: 'ప్రస్తుత నెలవారీ మొత్తం',
    totalFutureMonthly: 'భవిష్యత్ నెలవారీ మొత్తం',
    weightedInflation: 'సగటు ద్రవ్యోల్బణం',
    catEmptyState: 'ఇంకా విభాగాలు లేవు. పంపిణీ చూడటానికి పై ఫారమ్‌లో జోడించండి.',
    catErrName: 'కనీసం 2 అక్షరాలతో విభాగం పేరు నమోదు చేయండి.',
    catErrCost: 'సరైన నెలవారీ ఖర్చు నమోదు చేయండి.',
    catLabels: {
      groceries: 'కిరాణా సామాగ్రి',
      tuition: 'కాలేజీ ట్యూషన్ ఫీజులు',
      medical: 'వైద్య ఖర్చులు',
      rent: 'ఇంటి అద్దె',
      family_goals: 'కుటుంబ లక్ష్యాలు & వేడుకలు',
      custom: 'కస్టమ్',
    },
    trendEmptyTitle: 'ఇంకా వాస్తవ ఖర్చులు నమోదు చేయబడలేదు',
    trendEmptyBody:
      'మేము నకిలీ డేటాను చూపము. మీ వాస్తవ నెలవారీ ట్రెండ్‌ను పోల్చడానికి ఖర్చుల ట్రాకర్‌లో లావాదేవీలను జోడించండి.',
    trendSyncNote: 'మీ PocketSaathi ఖర్చుల ట్రాకర్‌లో సేవ్ చేసిన వాస్తవ లావాదేవీలు (గత 12 నెలలు).',
    openExpenseTracker: 'ఖర్చుల ట్రాకర్ తెరవండి',
    scenariosHeading: 'సేవ్ చేసిన ఊహాత్మక దృశ్యాలను పోల్చండి',
    scenariosSubtitle: 'మీ ప్రస్తుత సెట్టింగ్‌లను సేవ్ చేసి గరిష్టంగా 3 దృశ్యాలను పక్కపక్కనే పోల్చండి.',
    scenarioNamePlaceholder: 'దృశ్యం పేరు (ఉదా. సేఫ్ FD, SIP వృద్ధి)',
    saveScenarioBtn: 'దృశ్యం సేవ్ చేయండి',
    scenarioLimitNote: 'దృశ్యాలు మీ ప్రొఫైల్ కోసం లోకల్‌గా సేవ్ చేయబడతాయి.',
    scenarioEmpty: 'సేవ్ చేసిన దృశ్యాలు లేవు. పోల్చడానికి పైన సేవ్ చేయండి.',
    loadScenario: 'లోడ్ చేయండి',
    deleteScenario: 'తొలగించు',
    confirmDeleteScenario: 'ఈ సేవ్ చేసిన దృశ్యాన్ని తొలగించాలా?',
    selectedForCompare: 'పోల్చుతున్నవి',
    compareScenariosLabel: 'పక్కపక్కనే పోలిక',
    selectUpTo3: 'చార్ట్ మరియు పట్టికలో పోల్చడానికి గరిష్టంగా 3 దృశ్యాలను ఎంచుకోండి.',
    scenarioColName: 'దృశ్యం',
    scenarioColInflation: 'ద్రవ్యోల్బణం',
    scenarioColInterest: 'రాబడి',
    scenarioColYears: 'సంవత్సరాలు',
    scenarioColMonthlySave: 'నెలవారీ పొదుపు',
    scenarioColFutureCost: 'భవిష్యత్ ఖర్చు',
    scenarioColNominalSave: 'నామమాత్రపు పొదుపు',
    scenarioColRealSave: 'వాస్తవ పొదుపు',
    scenarioColGap: 'లోటు / మిగులు',
    tableHeading: 'వార్షిక అంచనా డేటా పట్టిక',
    tableYear: 'సంవత్సరం',
    tableAnnualCost: 'వార్షిక ఖర్చు',
    tableMonthlyCost: 'నెలవారీ ఖర్చు',
    tablePurchasingPower: 'కొనుగోలు శక్తి',
    tableContributed: 'పెట్టుబడి',
    tableNominalSavings: 'నామమాత్రపు పొదుపు',
    tableRealSavings: 'వాస్తవ పొదుపు',
    tableGains: 'లాభాలు',
    tableTarget: 'లక్ష్యం',
    tableGap: 'లోటు / మిగులు',
    tableErosion: 'తరుగుదల %',
    exportCsv: 'CSV ఎగుమతి',
    exportPdf: 'ప్రింట్ / PDF',
    exportSuccessCsv: 'CSV డౌన్‌లోడ్ అయింది.',
    cancel: 'రద్దు చేయండి',
    confirm: 'నిర్ధారించండి',
    noDataChart: 'ఈ చార్ట్ చూడటానికి ఇన్‌పుట్ లోపాలను సరిచేయండి.',
  },
  hi: {
    dashboardTitle: 'उन्नत वित्तीय विश्लेषण और मुद्रास्फीति सिम्युलेटर',
    dashboardSubtitle:
      'भविष्य की लागत, क्रय शक्ति में गिरावट, महंगाई-समायोजित बचत, चक्रवृद्धि वृद्धि, श्रेणी-वार खर्च और लक्ष्य अंतर का तुरंत विश्लेषण करें।',
    hypotheticalBadge: 'काल्पनिक अनुमान',
    actualDataBadge: 'वास्तविक खर्च ट्रैकर डेटा',
    disclaimerNote:
      'यहाँ दिखाए गए अनुमान आपके इनपुट पर आधारित गणितीय मॉडल हैं — गारंटीकृत रिटर्न नहीं। वास्तविक खर्च ट्रेंड केवल आपके Expense Tracker रिकॉर्ड का उपयोग करता है।',
    inputsHeading: 'सिमुलेशन इनपुट',
    resetDefaults: 'रीसेट',
    currentCost: 'वर्तमान लागत / वार्षिक खर्च',
    inflationRate: 'मुद्रास्फीति दर',
    interestRate: 'निवेश / ब्याज दर',
    timeHorizon: 'समय अवधि',
    monthlySavings: 'मासिक बचत',
    initialSavings: 'प्रारंभिक बचत',
    targetAmount: 'वित्तीय लक्ष्य राशि',
    compoundingFreq: 'चक्रवृद्धि आवृत्ति',
    freqYearly: 'वार्षिक',
    freqQuarterly: 'तिमाही',
    freqMonthly: 'मासिक',
    adjustTargetLabel: 'महंगाई के अनुसार लक्ष्य समायोजित करें',
    yearsUnit: 'वर्ष',
    perYearUnit: '% / वर्ष',
    perMonthUnit: '/ माह',
    errInvalid: 'सही संख्या दर्ज करें।',
    errNegative: 'मान ऋणात्मक नहीं हो सकता।',
    errRangeRate: 'दर 0% से 50% के बीच होनी चाहिए।',
    errRangeYears: 'समय अवधि 1 से 50 वर्ष के बीच होनी चाहिए।',
    kpiFutureCost: 'भविष्य की लागत',
    kpiPurchasingPower: 'आज की क्रय शक्ति',
    kpiNominalSavings: 'नाममात्र बचत',
    kpiRealSavings: 'महंगाई-समायोजित बचत',
    kpiTotalContributed: 'कुल योगदान',
    kpiInvestmentGains: 'चक्रवृद्धि लाभ',
    kpiRealReturn: 'वास्तविक रिटर्न (फिशर)',
    kpiSavingsGap: 'बचत अंतर (कमी)',
    kpiGoalSurplus: 'अनुमानित अधिशेष',
    kpiErosion: 'महंगाई से घटा मूल्य',
    kpiMultiplier: 'लागत गुणक',
    goalHeading: 'वित्तीय लक्ष्य ट्रैकिंग',
    goalTargetLabel: 'प्रभावी लक्ष्य राशि',
    goalProjectedLabel: 'अनुमानित कोष',
    goalProgressLabel: 'लक्ष्य प्रगति',
    goalOnTrack: 'आप अपने लक्ष्य की सही दिशा में हैं!',
    goalShortfall: 'लक्ष्य से अनुमानित कमी',
    goalReachedInYear: 'लक्ष्य प्राप्ति वर्ष:',
    goalNotReached: 'इस अवधि में लक्ष्य पूरा नहीं हुआ',
    goalExtraMonthlyNeeded: 'अतिरिक्त मासिक बचत आवश्यक',
    tabOverview: 'सारांश और चार्ट',
    tabCategories: 'श्रेणियाँ',
    tabScenarios: 'परिदृश्य (3 तुलना)',
    tabTable: 'वार्षिक डेटा तालिका',
    chartFutureCostTitle: 'भविष्य की लागत वृद्धि अनुमान',
    chartSavingsGrowthTitle: 'बचत वृद्धि: नाममात्र बनाम महंगाई-समायोजित',
    chartPurchasingPowerTitle: 'समय के साथ क्रय शक्ति में गिरावट',
    chartYearlyCompareTitle: 'वार्षिक तुलना: लागत बनाम बचत बनाम लक्ष्य',
    chartReturnVsInflationTitle: 'मुद्रास्फीति बनाम निवेश रिटर्न तुलना',
    chartCategoryPieTitle: 'श्रेणी-वार खर्च वितरण',
    chartCategoryBarTitle: 'श्रेणी व्यय: आज बनाम भविष्य (वार्षिक)',
    chartMonthlyTrendTitle: 'मासिक खर्च ट्रेंड (वास्तविक डेटा)',
    chartScenarioCompareTitle: 'सहेजे गए परिदृश्यों की तुलना (अनुमानित बचत)',
    axisYear: 'वर्ष',
    axisAmountINR: 'राशि (INR)',
    axisRatePct: 'वार्षिक दर (%)',
    axisMonth: 'माह',
    axisCategory: 'श्रेणी',
    legendFutureCost: 'भविष्य की लागत',
    legendCurrentCost: 'आज की लागत',
    legendNominalSavings: 'नाममात्र बचत',
    legendRealSavings: 'वास्तविक बचत (आज के ₹)',
    legendContributed: 'कुल योगदान',
    legendTarget: 'लक्ष्य',
    legendPurchasingPower: 'क्रय शक्ति',
    legendNominalReturn: 'नाममात्र रिटर्न',
    legendInflation: 'मुद्रास्फीति',
    legendRealReturn: 'वास्तविक रिटर्न',
    legendActualSpend: 'वास्तविक खर्च',
    legendProjectedMonthly: 'काल्पनिक मासिक लागत',
    legendTodayAnnual: 'आज (वार्षिक)',
    legendFutureAnnual: 'भविष्य (वार्षिक)',
    legendSavingsGap: 'बचत अंतर',
    categoriesHeading: 'श्रेणी-वार वित्तीय विश्लेषण',
    categoriesSubtitle:
      'राशन, कॉलेज फीस, चिकित्सा खर्च, घर का किराया, पारिवारिक लक्ष्य या अपनी कस्टम श्रेणियों की महंगाई दर बदलें।',
    categoriesToggleToday: 'आज',
    categoriesToggleFuture: 'भविष्य',
    addCategoryTitle: 'कस्टम श्रेणी जोड़ें',
    customCategoryName: 'श्रेणी का नाम',
    customCategoryPlaceholder: 'उदा. माता-पिता की देखभाल, वाहन, यात्रा',
    monthlyCostLabel: 'मासिक लागत (₹)',
    addCategoryBtn: 'श्रेणी जोड़ें',
    removeLabel: 'हटाएँ',
    confirmDeleteCategory: 'क्या इस श्रेणी को विश्लेषण से हटाना चाहते हैं?',
    totalCurrentMonthly: 'वर्तमान मासिक कुल',
    totalFutureMonthly: 'भविष्य का मासिक कुल',
    weightedInflation: 'भारित औसत मुद्रास्फीति',
    catEmptyState: 'अभी कोई श्रेणी नहीं है। ऊपर नई श्रेणी जोड़ें।',
    catErrName: 'कम से कम 2 अक्षरों का श्रेणी नाम दर्ज करें।',
    catErrCost: 'सही मासिक लागत दर्ज करें।',
    catLabels: {
      groceries: 'किराना / राशन',
      tuition: 'कॉलेज ट्यूशन फीस',
      medical: 'चिकित्सा खर्च',
      rent: 'घर का किराया',
      family_goals: 'पारिवारिक लक्ष्य और कार्यक्रम',
      custom: 'कस्टम',
    },
    trendEmptyTitle: 'अभी कोई वास्तविक खर्च दर्ज नहीं है',
    trendEmptyBody:
      'हम नकली खर्च डेटा नहीं दिखाते। अपना वास्तविक मासिक ट्रेंड देखने के लिए Expense Tracker में लेन-देन जोड़ें।',
    trendSyncNote: 'आपके PocketSaathi Expense Tracker में सहेजे गए वास्तविक लेन-देन (पिछले 12 महीने)।',
    openExpenseTracker: 'खर्च ट्रैकर खोलें',
    scenariosHeading: 'सहेजे गए काल्पनिक परिदृश्यों की तुलना करें',
    scenariosSubtitle: 'वर्तमान सेटिंग्स सहेजें और अधिकतम 3 परिदृश्यों की साथ-साथ तुलना करें।',
    scenarioNamePlaceholder: 'परिदृश्य का नाम (उदा. सुरक्षित FD, SIP ग्रोथ)',
    saveScenarioBtn: 'परिदृश्य सहेजें',
    scenarioLimitNote: 'परिदृश्य आपकी प्रोफ़ाइल के अनुसार लोकल रूप से सहेजे जाते हैं।',
    scenarioEmpty: 'अभी कोई सहेजा गया परिदृश्य नहीं है। तुलना के लिए ऊपर सहेजें।',
    loadScenario: 'लोड करें',
    deleteScenario: 'हटाएँ',
    confirmDeleteScenario: 'क्या इस सहेजे गए परिदृश्य को हटाना चाहते हैं?',
    selectedForCompare: 'तुलना में',
    compareScenariosLabel: 'साथ-साथ तुलना',
    selectUpTo3: 'चार्ट और तालिका में तुलना के लिए अधिकतम 3 परिदृश्य चुनें।',
    scenarioColName: 'परिदृश्य',
    scenarioColInflation: 'मुद्रास्फीति',
    scenarioColInterest: 'रिटर्न',
    scenarioColYears: 'वर्ष',
    scenarioColMonthlySave: 'मासिक बचत',
    scenarioColFutureCost: 'भविष्य लागत',
    scenarioColNominalSave: 'नाममात्र बचत',
    scenarioColRealSave: 'वास्तविक बचत',
    scenarioColGap: 'कमी / अधिशेष',
    tableHeading: 'वार्षिक अनुमान डेटा तालिका',
    tableYear: 'वर्ष',
    tableAnnualCost: 'वार्षिक लागत',
    tableMonthlyCost: 'मासिक लागत',
    tablePurchasingPower: 'क्रय शक्ति',
    tableContributed: 'योगदान',
    tableNominalSavings: 'नाममात्र बचत',
    tableRealSavings: 'वास्तविक बचत',
    tableGains: 'लाभ',
    tableTarget: 'लक्ष्य',
    tableGap: 'कमी / अधिशेष',
    tableErosion: 'क्षरण %',
    exportCsv: 'CSV निर्यात',
    exportPdf: 'प्रिंट / PDF',
    exportSuccessCsv: 'CSV डाउनलोड हो गई।',
    cancel: 'रद्द करें',
    confirm: 'पुष्टि करें',
    noDataChart: 'यह चार्ट देखने के लिए इनपुट त्रुटियाँ ठीक करें।',
  },
  ta: {
    dashboardTitle: 'மேம்பட்ட நிதி பகுப்பாய்வு & பணவீக்க சிமுலேட்டர்',
    dashboardSubtitle:
      'எதிர்கால செலவுகள், வாங்கும் சக்தி குறைவு, பணவீக்க-சரிசெய்யப்பட்ட சேமிப்பு, கூட்டுவட்டி வளர்ச்சி, வகை வாரியான செலவுகள் மற்றும் இலக்கு இடைவெளியை உடனடியாகக் கணக்கிடுங்கள்.',
    hypotheticalBadge: 'கற்பனை கணிப்பு',
    actualDataBadge: 'உண்மையான செலவு கண்காணிப்பு தரவு',
    disclaimerNote:
      'இங்கு காட்டப்படும் கணிப்புகள் உங்கள் உள்ளீடுகளை அடிப்படையாகக் கொண்ட கணித மாதிரிகள் மட்டுமே — உத்தரவாத வருமானம் அல்ல. உண்மையான செலவுப் போக்கு உங்கள் Expense Tracker பதிவுகளை மட்டுமே பயன்படுத்துகிறது.',
    inputsHeading: 'சிமுலேஷன் உள்ளீடுகள்',
    resetDefaults: 'மீட்டமை',
    currentCost: 'தற்போதைய செலவு / ஆண்டு செலவு',
    inflationRate: 'பணவீக்க விகிதம்',
    interestRate: 'முதலீடு / வட்டி விகிதம்',
    timeHorizon: 'கால அளவு',
    monthlySavings: 'மாதாந்திர சேமிப்பு',
    initialSavings: 'தொடக்க சேமிப்பு',
    targetAmount: 'நிதி இலக்கு தொகை',
    compoundingFreq: 'கூட்டுவட்டி முறை',
    freqYearly: 'ஆண்டுதோறும்',
    freqQuarterly: 'காலாண்டு',
    freqMonthly: 'மாதாந்திரம்',
    adjustTargetLabel: 'பணவீக்கத்திற்கு ஏற்ப இலக்கை சரிசெய்',
    yearsUnit: 'ஆண்டு',
    perYearUnit: '% / ஆண்டு',
    perMonthUnit: '/ மாதம்',
    errInvalid: 'சரியான எண்ணை உள்ளிடவும்.',
    errNegative: 'மதிப்பு எதிர்மறையாக இருக்கக் கூடாது.',
    errRangeRate: 'விகிதம் 0% முதல் 50% வரை இருக்க வேண்டும்.',
    errRangeYears: 'கால அளவு 1 முதல் 50 ஆண்டுகள் வரை இருக்க வேண்டும்.',
    kpiFutureCost: 'எதிர்கால செலவு',
    kpiPurchasingPower: 'இன்றைய வாங்கும் சக்தி',
    kpiNominalSavings: 'மொத்த சேமிப்பு (பெயரளவு)',
    kpiRealSavings: 'பணவீக்க-சரிசெய்யப்பட்ட சேமிப்பு',
    kpiTotalContributed: 'மொத்த முதலீடு',
    kpiInvestmentGains: 'கூட்டுவட்டி லாபம்',
    kpiRealReturn: 'உண்மையான வருமானம் (ஃபிஷர்)',
    kpiSavingsGap: 'சேமிப்பு இடைவெளி',
    kpiGoalSurplus: 'கணிக்கப்பட்ட உபரி',
    kpiErosion: 'பணவீக்கத்தால் இழந்த மதிப்பு',
    kpiMultiplier: 'செலவு மடங்கு',
    goalHeading: 'நிதி இலக்கு கண்காணிப்பு',
    goalTargetLabel: 'தேவையான இலக்கு தொகை',
    goalProjectedLabel: 'கணிக்கப்பட்ட நிதி',
    goalProgressLabel: 'இலக்கு முன்னேற்றம்',
    goalOnTrack: 'நீங்கள் உங்கள் இலக்கை அடைய சரியான பாதையில் உள்ளீர்கள்!',
    goalShortfall: 'இலக்கிற்கு கணிக்கப்பட்ட பற்றாக்குறை',
    goalReachedInYear: 'இலக்கு எட்டும் ஆண்டு:',
    goalNotReached: 'இந்த காலத்தில் இலக்கு எட்டப்படவில்லை',
    goalExtraMonthlyNeeded: 'கூடுதல் மாதாந்திர சேமிப்பு தேவை',
    tabOverview: 'சுருக்கம் & வரைபடங்கள்',
    tabCategories: 'வகைகள்',
    tabScenarios: 'காட்சிகள் (3 ஒப்பீடு)',
    tabTable: 'ஆண்டு தரவு அட்டவணை',
    chartFutureCostTitle: 'எதிர்கால செலவு வளர்ச்சி கணிப்பு',
    chartSavingsGrowthTitle: 'சேமிப்பு வளர்ச்சி: பெயரளவு vs பணவீக்க-சரிசெய்யப்பட்ட',
    chartPurchasingPowerTitle: 'காலப்போக்கில் வாங்கும் சக்தி சரிவு',
    chartYearlyCompareTitle: 'ஆண்டு ஒப்பீடு: செலவு vs சேமிப்பு vs இலக்கு',
    chartReturnVsInflationTitle: 'பணவீக்கம் vs முதலீட்டு வருமான ஒப்பீடு',
    chartCategoryPieTitle: 'வகை வாரியான செலவு பகிர்வு',
    chartCategoryBarTitle: 'வகை செலவு: இன்று vs எதிர்காலம் (ஆண்டு)',
    chartMonthlyTrendTitle: 'மாதாந்திர செலவுப் போக்கு (உண்மையான தரவு)',
    chartScenarioCompareTitle: 'சேமித்த காட்சிகளின் ஒப்பீடு (கணிக்கப்பட்ட சேமிப்பு)',
    axisYear: 'ஆண்டு',
    axisAmountINR: 'தொகை (INR)',
    axisRatePct: 'ஆண்டு விகிதம் (%)',
    axisMonth: 'மாதம்',
    axisCategory: 'வகை',
    legendFutureCost: 'எதிர்கால செலவு',
    legendCurrentCost: 'இன்றைய செலவு',
    legendNominalSavings: 'பெயரளவு சேமிப்பு',
    legendRealSavings: 'உண்மையான சேமிப்பு (இன்றைய ₹)',
    legendContributed: 'மொத்த முதலீடு',
    legendTarget: 'இலக்கு',
    legendPurchasingPower: 'வாங்கும் சக்தி',
    legendNominalReturn: 'பெயரளவு வருமானம்',
    legendInflation: 'பணவீக்கம்',
    legendRealReturn: 'உண்மையான வருமானம்',
    legendActualSpend: 'உண்மையான செலவு',
    legendProjectedMonthly: 'கற்பனை மாதாந்திர செலவு',
    legendTodayAnnual: 'இன்று (ஆண்டு)',
    legendFutureAnnual: 'எதிர்காலம் (ஆண்டு)',
    legendSavingsGap: 'சேமிப்பு இடைவெளி',
    categoriesHeading: 'வகை வாரியான நிதி பகுப்பாய்வு',
    categoriesSubtitle:
      'மளிகை, கல்லூரி கட்டணம், மருத்துவம், வீட்டு வாடகை, குடும்ப இலக்குகள் அல்லது தனிப்பயன் வகைகளுக்கான பணவீக்க விகிதங்களை மாற்றவும்.',
    categoriesToggleToday: 'இன்று',
    categoriesToggleFuture: 'எதிர்காலம்',
    addCategoryTitle: 'தனிப்பயன் வகையைச் சேர்',
    customCategoryName: 'வகை பெயர்',
    customCategoryPlaceholder: 'எ.கா. பெற்றோர் பராமரிப்பு, வாகனம், பயணம்',
    monthlyCostLabel: 'மாதாந்திர செலவு (₹)',
    addCategoryBtn: 'வகையைச் சேர்',
    removeLabel: 'நீக்கு',
    confirmDeleteCategory: 'இந்த வகையை பகுப்பாய்விலிருந்து நீக்கவா?',
    totalCurrentMonthly: 'தற்போதைய மாதாந்திர மொத்தம்',
    totalFutureMonthly: 'எதிர்கால மாதாந்திர மொத்தம்',
    weightedInflation: 'சராசரி பணவீக்கம்',
    catEmptyState: 'இன்னும் வகைகள் இல்லை. மேலே புதிய வகையைச் சேர்க்கவும்.',
    catErrName: 'குறைந்தது 2 எழுத்துகளில் வகை பெயரை உள்ளிடவும்.',
    catErrCost: 'சரியான மாதாந்திர செலவை உள்ளிடவும்.',
    catLabels: {
      groceries: 'மளிகை பொருட்கள்',
      tuition: 'கல்லூரி கல்விக் கட்டணம்',
      medical: 'மருத்துவ செலவுகள்',
      rent: 'வீட்டு வாடகை',
      family_goals: 'குடும்ப இலக்குகள் & நிகழ்வுகள்',
      custom: 'தனிப்பயன்',
    },
    trendEmptyTitle: 'இன்னும் உண்மையான செலவுகள் பதிவு செய்யப்படவில்லை',
    trendEmptyBody:
      'நாங்கள் போலி தரவைக் காட்ட மாட்டோம். உண்மையான மாதாந்திரப் போக்கைப் பார்க்க Expense Tracker-ல் பரிவர்த்தனைகளைச் சேர்க்கவும்.',
    trendSyncNote: 'உங்கள் PocketSaathi Expense Tracker-ல் சேமிக்கப்பட்ட உண்மையான பரிவர்த்தனைகள் (கடந்த 12 மாதங்கள்).',
    openExpenseTracker: 'செலவு கண்காணிப்பைத் திற',
    scenariosHeading: 'சேமித்த கற்பனை காட்சிகளை ஒப்பிடுக',
    scenariosSubtitle: 'தற்போதைய அமைப்புகளைச் சேமித்து 3 காட்சிகள் வரை அருகருகே ஒப்பிடுங்கள்.',
    scenarioNamePlaceholder: 'காட்சி பெயர் (எ.கா. பாதுகாப்பான FD, SIP வளர்ச்சி)',
    saveScenarioBtn: 'காட்சியைச் சேமி',
    scenarioLimitNote: 'காட்சிகள் உங்கள் சுயவிவரத்தில் உள்ளூராக சேமிக்கப்படும்.',
    scenarioEmpty: 'சேமித்த காட்சிகள் இல்லை. ஒப்பிட மேலே சேமிக்கவும்.',
    loadScenario: 'ஏற்று',
    deleteScenario: 'நீக்கு',
    confirmDeleteScenario: 'இந்த சேமித்த காட்சியை நீக்கவா?',
    selectedForCompare: 'ஒப்பிடுபவை',
    compareScenariosLabel: 'அருகருகே ஒப்பீடு',
    selectUpTo3: 'வரைபடம் மற்றும் அட்டவணையில் ஒப்பிட 3 காட்சிகள் வரை தேர்வு செய்யவும்.',
    scenarioColName: 'காட்சி',
    scenarioColInflation: 'பணவீக்கம்',
    scenarioColInterest: 'வருமானம்',
    scenarioColYears: 'ஆண்டுகள்',
    scenarioColMonthlySave: 'மாதாந்திர சேமிப்பு',
    scenarioColFutureCost: 'எதிர்கால செலவு',
    scenarioColNominalSave: 'பெயரளவு சேமிப்பு',
    scenarioColRealSave: 'உண்மையான சேமிப்பு',
    scenarioColGap: 'இடைவெளி / உபரி',
    tableHeading: 'ஆண்டு கணிப்பு தரவு அட்டவணை',
    tableYear: 'ஆண்டு',
    tableAnnualCost: 'ஆண்டு செலவு',
    tableMonthlyCost: 'மாதாந்திர செலவு',
    tablePurchasingPower: 'வாங்கும் சக்தி',
    tableContributed: 'முதலீடு',
    tableNominalSavings: 'பெயரளவு சேமிப்பு',
    tableRealSavings: 'உண்மையான சேமிப்பு',
    tableGains: 'லாபம்',
    tableTarget: 'இலக்கு',
    tableGap: 'இடைவெளி / உபரி',
    tableErosion: 'தேய்மானம் %',
    exportCsv: 'CSV ஏற்றுமதி',
    exportPdf: 'அச்சிடு / PDF',
    exportSuccessCsv: 'CSV பதிவிறக்கம் செய்யப்பட்டது.',
    cancel: 'ரத்து செய்',
    confirm: 'உறுதிப்படுத்து',
    noDataChart: 'இந்த வரைபடத்தைப் பார்க்க உள்ளீட்டுப் பிழைகளைச் சரிசெய்யவும்.',
  },
};
