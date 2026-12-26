import type { Language } from '../types';

export interface Translations {
  brandTagline: string;
  navLearn: string;
  navLabs: string;
  navCalculators: string;
  navExpenses: string;
  navAnalytics: string;
  navSimulator: string;
  navAsk: string;
  navDashboard: string;
  navTakeAssessment: string;
  navSupport: string;
  navAdmin: string;
  navProfile: string;
  navSettings: string;
  navQuizzes: string;
  searchPlaceholder: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  exploreBtn: string;
  getStartedBtn: string;
  statModules: string;
  statFeatures: string;
  statCalculators: string;
  statQuestions: string;
  openAiAssistant: string;
  aiAssistantTitle: string;
  footerNotice: string;
  lightMode: string;
  darkMode: string;
  soundOn: string;
  soundOff: string;
  soundLabel: string;
  languageLabel: string;
  quickLinksTitle: string;
  startQuiz: string;
  viewAllModules: string;
  bookmark: string;
  bookmarked: string;
  markComplete: string;
  completed: string;
  // Lesson Detail
  simpleExplanation: string;
  whyItMatters: string;
  indianExample: string;
  actionChecklist: string;
  commonMistakes: string;
  safetyWarning: string;
  keyTakeaways: string;
  officialReferences: string;
  myLessonNotes: string;
  saveNote: string;
  noteSaved: string;
  downloadSheet: string;
  relatedLessons: string;
  // Quiz & Assessment
  leaderboardTitle: string;
  randomizeQuestions: string;
  customPractice: string;
  retake: string;
  // Simulator
  simHealthScore: string;
  simMonthlyReport: string;
  simDownloadReport: string;
  simTitle: string;
  simSubtitle: string;
  simStart: string;
  simNextScenario: string;
  simChangeProfile: string;
  // Calculator Centre
  calcCentreTitle: string;
  calcCentreSubtitle: string;
  calcAllCategories: string;
  calcBackToCentre: string;
  calcFormula: string;
  calcAssumptions: string;
  calcRealExample: string;
  calcSaveSnapshot: string;
  calcSavedSnapshots: string;
  // Dashboard & Roadmap
  dashWelcome: string;
  dashLevel: string;
  dashDailyGoal: string;
  dashRoadmap: string;
  dashWeeklyTarget: string;
  dashRecommendedNext: string;
  dashRecentLessons: string;
  dashAchievements: string;
  dashQuizPerformance: string;
  dashEditProfile: string;
  // Profile & Settings
  profileTitle: string;
  profileSubtitle: string;
  profileRetakeOnboarding: string;
  settingsTitle: string;
  settingsSubtitle: string;
  settingsThemeDesc: string;
  settingsSoundDesc: string;
  settingsLangDesc: string;
  settingsMotionNote: string;
  settingsClearCache: string;
  settingsCacheCleared: string;
  settingsResetProgress: string;
  // Support & Legal
  supportTitle: string;
  supportSubtitle: string;
  submitFeedback: string;
  privacyPolicy: string;
  termsConditions: string;
  financialDisclaimer: string;
  // AI
  voiceInput: string;
  retryPrompt: string;
  languageNoteBanner: string;
  translatingLabel: string;
  // Common actions & errors
  loading: string;
  errorGeneric: string;
  signIn: string;
  signOut: string;
  cancel: string;
  save: string;
  optional: string;
  skip: string;
  back: string;
  continueBtn: string;
  dayStreak: string;
  exploreModule: string;
  lessonsLabel: string;
  // Official footer note
  officialPortalsTitle: string;
  disclaimerShort: string;
  // Additional UI & Chatbot keys
  skipToMain: string;
  chatPlaceholder: string;
  chatClearHistory: string;
  chatSignInRequired: string;
  chatSuggestedTitle: string;
  chatStopGenerating: string;
  chatOfflineFallback: string;
  gamesTitle: string;
  labsTitle: string;
  certificatesTitle: string;
  monthlyReportTitle: string;
  budgetLabTitle: string;
  investmentPlaygroundTitle: string;
  scamDetectiveTitle: string;
  aiMentorTitle: string;
  lessonUnpublishedTitle: string;
  lessonUnpublishedDesc: string;
  translationUnavailable: string;
}

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'English',
  hi: 'हिन्दी',
  ta: 'தமிழ்',
  te: 'తెలుగు',
};

export const I18N: Record<Language, Translations> = {
  en: {
    brandTagline: 'Understand Money. Manage Money. Grow Financially.',
    navLearn: 'Learn',
    navLabs: 'Labs',
    navCalculators: 'Calculators',
    navExpenses: 'Expenses',
    navAnalytics: 'Analytics',
    navSimulator: 'Simulator',
    navAsk: 'Ask FAQ',
    navDashboard: 'Dashboard',
    navTakeAssessment: 'Assessment',
    navSupport: 'Support',
    navAdmin: 'Admin',
    navProfile: 'Profile',
    navSettings: 'Settings',
    navQuizzes: 'Quizzes',
    searchPlaceholder: 'Search 95 lessons, calculators, quizzes, FAQs...',
    heroEyebrow: 'Personalized Financial Literacy for India',
    heroHeadline: 'Your Money. Your Future. Your Saathi.',
    heroTitle: 'Understand Money. Manage Money. Grow Financially.',
    heroSubtitle:
      'Learn banking, UPI safety, smart budgeting, credit scores, investing, insurance, taxes, and fraud defense through 10 structured modules, 95 practical lessons, 16 dedicated calculators, and an animated Money Life Simulator.',
    heroPrimaryCta: 'Get Started',
    heroSecondaryCta: 'Explore Modules',
    exploreBtn: 'Explore',
    getStartedBtn: 'Get Started',
    statModules: 'Core Modules',
    statFeatures: 'Practical Lessons',
    statCalculators: 'Dedicated Calculators',
    statQuestions: 'Assessment Questions',
    openAiAssistant: 'PocketSaathi AI',
    aiAssistantTitle: 'PocketSaathi AI',
    footerNotice:
      'PocketSaathi 2.0 is an educational platform. It never asks for bank passwords, OTPs, UPI PINs, or card CVVs, and does not provide personalized investment advice.',
    lightMode: 'Light',
    darkMode: 'Dark',
    soundOn: 'Sound On',
    soundOff: 'Sound Off',
    soundLabel: 'Sound effects',
    languageLabel: 'Language',
    quickLinksTitle: 'Quick Links',
    startQuiz: 'Start Quiz',
    viewAllModules: 'Explore all 10 modules',
    bookmark: 'Save Bookmark',
    bookmarked: 'Bookmarked',
    markComplete: 'Mark Complete',
    completed: 'Completed',
    simpleExplanation: 'Simple explanation',
    whyItMatters: 'Why it matters in real life',
    indianExample: 'Practical Indian example (₹)',
    actionChecklist: 'Step-by-step action checklist',
    commonMistakes: 'Common mistakes to avoid',
    safetyWarning: 'Safety warning',
    keyTakeaways: 'Key takeaways',
    officialReferences: 'Official references',
    myLessonNotes: 'My personal lesson notes',
    saveNote: 'Save Note',
    noteSaved: 'Saved',
    downloadSheet: 'Download Study Sheet',
    relatedLessons: 'Related lessons',
    leaderboardTitle: 'Community Leaderboard',
    randomizeQuestions: 'Randomize questions',
    customPractice: 'Custom Topic Practice',
    retake: 'Retake',
    simHealthScore: 'Financial Health Score',
    simMonthlyReport: 'Monthly Performance Report',
    simDownloadReport: 'Download Report',
    simTitle: 'Money Life Simulator',
    simSubtitle: 'Experience real Indian money decisions — first salary, vehicle, education loan, emergency bills, home buying, marriage, retirement, and investments.',
    simStart: 'Start Simulation',
    simNextScenario: 'Next Scenario',
    simChangeProfile: 'Change Profile',
    calcCentreTitle: 'Calculator Centre',
    calcCentreSubtitle: 'Choose any dedicated calculator for interactive sliders, exact formulas, graphs, real Indian examples, and educational assumptions.',
    calcAllCategories: 'All Calculators',
    calcBackToCentre: 'Back to Calculator Centre',
    calcFormula: 'Formula',
    calcAssumptions: 'Assumptions & Accuracy Note',
    calcRealExample: 'Real-world Indian example',
    calcSaveSnapshot: 'Save Snapshot',
    calcSavedSnapshots: 'Saved Comparisons',
    dashWelcome: 'Welcome back',
    dashLevel: 'Financial Level',
    dashDailyGoal: 'Daily Learning Target',
    dashRoadmap: 'Your Personalized Roadmap',
    dashWeeklyTarget: 'Weekly Target',
    dashRecommendedNext: 'Recommended Next Lesson',
    dashRecentLessons: 'Recently Visited Lessons',
    dashAchievements: 'Achievements & Badges',
    dashQuizPerformance: 'Quiz Performance',
    dashEditProfile: 'Edit Profile',
    profileTitle: 'Your Financial Profile',
    profileSubtitle: 'Manage your learning stage, daily targets, goals, and personalized roadmap preferences.',
    profileRetakeOnboarding: 'Update Onboarding Profile',
    settingsTitle: 'App Settings',
    settingsSubtitle: 'Customize language, theme, sound effects, motion accessibility, and saved data.',
    settingsThemeDesc: 'Switch smoothly between crisp Light and comfortable Dark themes.',
    settingsSoundDesc: 'Subtle interaction sounds for quizzes, achievements, and simulator choices. Never autoplays.',
    settingsLangDesc: 'Translate navigation, lessons, quizzes, calculators, and AI responses across English, Hindi, Tamil, and Telugu.',
    settingsMotionNote: 'PocketSaathi automatically respects your device’s reduced-motion accessibility setting.',
    settingsClearCache: 'Clear Translation Cache',
    settingsCacheCleared: 'Translation cache cleared',
    settingsResetProgress: 'Reset Local Progress',
    supportTitle: 'Help Centre & Feedback',
    supportSubtitle: 'Report an issue, suggest a new lesson, or reach official financial helplines in India.',
    submitFeedback: 'Submit Feedback',
    privacyPolicy: 'Privacy Policy',
    termsConditions: 'Terms & Conditions',
    financialDisclaimer: 'Financial Education Disclaimer',
    voiceInput: 'Voice input',
    retryPrompt: 'Retry last question',
    languageNoteBanner: 'Full UI, modules, lessons, quizzes, calculators, and PocketSaathi AI adapt automatically when you switch languages.',
    translatingLabel: 'Translating content...',
    loading: 'Loading...',
    errorGeneric: 'Something went wrong. Please try again.',
    signIn: 'Sign in',
    signOut: 'Sign out',
    cancel: 'Cancel',
    save: 'Save',
    optional: 'Optional',
    skip: 'Skip for now',
    back: 'Back',
    continueBtn: 'Continue',
    dayStreak: 'day streak',
    exploreModule: 'Explore Module',
    lessonsLabel: 'lessons',
    officialPortalsTitle: 'Official Indian Reference Portals',
    disclaimerShort: 'Educational illustrations only — verify current rates and rules on official portals.',
    skipToMain: 'Skip to main content',
    chatPlaceholder: 'Ask about UPI, SIP, budgeting, credit, tax, or scams...',
    chatClearHistory: 'Clear chat',
    chatSignInRequired: 'Sign in with a verified email to unlock live AI responses.',
    chatSuggestedTitle: 'Suggested questions',
    chatStopGenerating: 'Stop',
    chatOfflineFallback: 'Live AI is unavailable. Try our 22 offline FAQs instead.',
    gamesTitle: 'Financial Games',
    labsTitle: 'Interactive Financial Labs',
    certificatesTitle: 'Certificates',
    monthlyReportTitle: 'Monthly Report',
    budgetLabTitle: 'Budget Lab',
    investmentPlaygroundTitle: 'Investment Playground',
    scamDetectiveTitle: 'Scam Detective',
    aiMentorTitle: 'AI Financial Mentor',
    lessonUnpublishedTitle: 'Lesson temporarily unpublished',
    lessonUnpublishedDesc: 'This lesson is currently hidden by an administrator. Please check back later.',
    translationUnavailable: 'Dynamic translation requires verified sign-in and a configured server Gemini API key.',
  },
  hi: {
    brandTagline: 'पैसे को समझें। सही प्रबंधन करें। आर्थिक रूप से बढ़ें।',
    navLearn: 'सीखें',
    navLabs: 'लैब्स',
    navCalculators: 'कैलकुलेटर',
    navExpenses: 'खर्च',
    navAnalytics: 'एनालिटिक्स',
    navSimulator: 'सिम्युलेटर',
    navAsk: 'सवाल-जवाब',
    navDashboard: 'डैशबोर्ड',
    navTakeAssessment: 'मूल्यांकन',
    navSupport: 'सहायता',
    navAdmin: 'एडमिन',
    navProfile: 'प्रोफ़ाइल',
    navSettings: 'सेटिंग्स',
    navQuizzes: 'क्विज़',
    searchPlaceholder: '95 पाठ, कैलकुलेटर, क्विज़ और प्रश्न खोजें...',
    heroEyebrow: 'भारत के लिए सरल और स्मार्ट वित्तीय शिक्षा',
    heroHeadline: 'आपका पैसा। आपका भविष्य। आपका साथी।',
    heroTitle: 'पैसे को समझें। सही प्रबंधन करें। आर्थिक रूप से बढ़ें।',
    heroSubtitle:
      '10 मॉड्यूल, 95 व्यावहारिक पाठ, 16 कैलकुलेटर और एनिमेटेड मनी लाइफ सिम्युलेटर के साथ बैंकिंग, UPI सुरक्षा, बजट, क्रेडिट, निवेश, बीमा, टैक्स और धोखाधड़ी से बचाव सीखें।',
    heroPrimaryCta: 'शुरू करें',
    heroSecondaryCta: 'मॉड्यूल देखें',
    exploreBtn: 'देखें',
    getStartedBtn: 'शुरू करें',
    statModules: 'मुख्य मॉड्यूल',
    statFeatures: 'व्यावहारिक पाठ',
    statCalculators: 'समर्पित कैलकुलेटर',
    statQuestions: 'मूल्यांकन प्रश्न',
    openAiAssistant: 'PocketSaathi AI',
    aiAssistantTitle: 'PocketSaathi AI',
    footerNotice:
      'PocketSaathi 2.0 केवल शिक्षा के लिए है। यह कभी भी बैंक पासवर्ड, OTP, UPI PIN या CVV नहीं मांगता।',
    lightMode: 'लाइट',
    darkMode: 'डार्क',
    soundOn: 'साउंड चालू',
    soundOff: 'साउंड बंद',
    soundLabel: 'साउंड इफ़ेक्ट्स',
    languageLabel: 'भाषा',
    quickLinksTitle: 'त्वरित लिंक',
    startQuiz: 'क्विज़ शुरू करें',
    viewAllModules: 'सभी 10 मॉड्यूल देखें',
    bookmark: 'सहेजें',
    bookmarked: 'सहेजा गया',
    markComplete: 'पूर्ण चिह्नित करें',
    completed: 'पूर्ण',
    simpleExplanation: 'सरल व्याख्या',
    whyItMatters: 'वास्तविक जीवन में यह क्यों महत्वपूर्ण है',
    indianExample: 'भारतीय उदाहरण (₹)',
    actionChecklist: 'चरण-दर-चरण कार्य सूची',
    commonMistakes: 'इन सामान्य गलतियों से बचें',
    safetyWarning: 'सुरक्षा चेतावनी',
    keyTakeaways: 'मुख्य बातें',
    officialReferences: 'आधिकारिक स्रोत',
    myLessonNotes: 'मेरे निजी नोट्स',
    saveNote: 'नोट सहेजें',
    noteSaved: 'सहेजा गया',
    downloadSheet: 'स्टडी शीट डाउनलोड करें',
    relatedLessons: 'संबंधित पाठ',
    leaderboardTitle: 'लीडरबोर्ड',
    randomizeQuestions: 'प्रश्न क्रम बदलें',
    customPractice: 'विषय-आधारित अभ्यास',
    retake: 'फिर से प्रयास करें',
    simHealthScore: 'वित्तीय स्वास्थ्य स्कोर',
    simMonthlyReport: 'मासिक प्रदर्शन रिपोर्ट',
    simDownloadReport: 'रिपोर्ट डाउनलोड करें',
    simTitle: 'मनी लाइफ सिम्युलेटर',
    simSubtitle: 'पहली सैलरी, वाहन, शिक्षा ऋण, आपातकालीन खर्च, घर, शादी, रिटायरमेंट और निवेश जैसे वास्तविक भारतीय वित्तीय निर्णय आज़माएं।',
    simStart: 'सिमुलेशन शुरू करें',
    simNextScenario: 'अगला परिदृश्य',
    simChangeProfile: 'प्रोफ़ाइल बदलें',
    calcCentreTitle: 'कैलकुलेटर केंद्र',
    calcCentreSubtitle: 'स्लाइडर, सटीक फ़ॉर्मूले, ग्राफ़ और भारतीय उदाहरणों के साथ कोई भी कैलकुलेटर चुनें।',
    calcAllCategories: 'सभी कैलकुलेटर',
    calcBackToCentre: 'कैलकुलेटर केंद्र पर वापस जाएं',
    calcFormula: 'फ़ॉर्मूला',
    calcAssumptions: 'मान्यताएँ और सटीकता नोट',
    calcRealExample: 'वास्तविक भारतीय उदाहरण',
    calcSaveSnapshot: 'स्नैपशॉट सहेजें',
    calcSavedSnapshots: 'सहेजी गई तुलनाएँ',
    dashWelcome: 'वापस स्वागत है',
    dashLevel: 'वित्तीय स्तर',
    dashDailyGoal: 'दैनिक सीखने का लक्ष्य',
    dashRoadmap: 'आपका व्यक्तिगत रोडमैप',
    dashWeeklyTarget: 'साप्ताहिक लक्ष्य',
    dashRecommendedNext: 'अगला सुझाया गया पाठ',
    dashRecentLessons: 'हाल में देखे गए पाठ',
    dashAchievements: 'उपलब्धियाँ और बैज',
    dashQuizPerformance: 'क्विज़ प्रदर्शन',
    dashEditProfile: 'प्रोफ़ाइल संपादित करें',
    profileTitle: 'आपकी वित्तीय प्रोफ़ाइल',
    profileSubtitle: 'अपना सीखने का स्तर, दैनिक लक्ष्य और रोडमैप प्राथमिकताएँ प्रबंधित करें।',
    profileRetakeOnboarding: 'ऑनबोर्डिंग प्रोफ़ाइल अपडेट करें',
    settingsTitle: 'ऐप सेटिंग्स',
    settingsSubtitle: 'भाषा, थीम, साउंड इफ़ेक्ट्स और सहेजे गए डेटा को नियंत्रित करें।',
    settingsThemeDesc: 'लाइट और डार्क थीम के बीच आसानी से बदलें।',
    settingsSoundDesc: 'क्विज़, उपलब्धियों और सिम्युलेटर के लिए हल्के साउंड इफ़ेक्ट्स। अपने आप नहीं बजते।',
    settingsLangDesc: 'हिन्दी, अंग्रेज़ी, तमिल और तेलुगु में पूरे ऐप और AI उत्तरों का अनुवाद करें।',
    settingsMotionNote: 'यह ऐप आपके डिवाइस की कम-मोशन (Reduced Motion) सेटिंग का स्वतः पालन करता है।',
    settingsClearCache: 'अनुवाद कैश साफ़ करें',
    settingsCacheCleared: 'अनुवाद कैश साफ़ हो गया',
    settingsResetProgress: 'लोकल प्रगति रीसेट करें',
    supportTitle: 'सहायता केंद्र और फ़ीडबैक',
    supportSubtitle: 'कोई समस्या रिपोर्ट करें, नए पाठ का सुझाव दें, या आधिकारिक हेल्पलाइन देखें।',
    submitFeedback: 'फ़ीडबैक भेजें',
    privacyPolicy: 'गोपनीयता नीति',
    termsConditions: 'नियम एवं शर्तें',
    financialDisclaimer: 'वित्तीय शिक्षा अस्वीकरण',
    voiceInput: 'आवाज़ से लिखें',
    retryPrompt: 'फिर से पूछें',
    languageNoteBanner: 'भाषा बदलने पर नेविगेशन, पाठ, क्विज़, कैलकुलेटर और PocketSaathi AI हिन्दी में स्वतः अनुकूलित होते हैं।',
    translatingLabel: 'अनुवाद हो रहा है...',
    loading: 'लोड हो रहा है...',
    errorGeneric: 'कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
    signIn: 'साइन इन',
    signOut: 'साइन आउट',
    cancel: 'रद्द करें',
    save: 'सहेजें',
    optional: 'वैकल्पिक',
    skip: 'अभी छोड़ें',
    back: 'पीछे',
    continueBtn: 'आगे बढ़ें',
    dayStreak: 'दिन की स्ट्रीक',
    exploreModule: 'मॉड्यूल देखें',
    lessonsLabel: 'पाठ',
    officialPortalsTitle: 'आधिकारिक भारतीय पोर्टल',
    disclaimerShort: 'केवल शैक्षिक उदाहरण — वर्तमान दरें आधिकारिक पोर्टल पर जांचें।',
    skipToMain: 'मुख्य सामग्री पर जाएं',
    chatPlaceholder: 'UPI, SIP, बजट, क्रेडिट, टैक्स या धोखाधड़ी के बारे में पूछें...',
    chatClearHistory: 'चैट साफ़ करें',
    chatSignInRequired: 'लाइव AI उत्तरों के लिए कृपया सत्यापित ईमेल से साइन इन करें।',
    chatSuggestedTitle: 'सुझाए गए प्रश्न',
    chatStopGenerating: 'रोकें',
    chatOfflineFallback: 'लाइव AI उपलब्ध नहीं है। हमारे 22 ऑफ़लाइन प्रश्न देखें।',
    gamesTitle: 'वित्तीय खेल',
    labsTitle: 'इंटरैक्टिव वित्तीय लैब्स',
    certificatesTitle: 'प्रमाणपत्र',
    monthlyReportTitle: 'मासिक रिपोर्ट',
    budgetLabTitle: 'बजट लैब',
    investmentPlaygroundTitle: 'निवेश प्लेग्राउंड',
    scamDetectiveTitle: 'स्कैम डिटेक्टिव',
    aiMentorTitle: 'AI वित्तीय मेंटर',
    lessonUnpublishedTitle: 'पाठ अस्थायी रूप से अप्रकाशित है',
    lessonUnpublishedDesc: 'यह पाठ वर्तमान में व्यवस्थापक द्वारा छिपाया गया है। कृपया बाद में देखें।',
    translationUnavailable: 'लाइव अनुवाद के लिए सत्यापित साइन-इन और सर्वर Gemini API कुंजी आवश्यक है।',
  },
  ta: {
    brandTagline: 'பணத்தை புரிந்துகொள்ளுங்கள். நிர்வகியுங்கள். வளருங்கள்.',
    navLearn: 'கற்க',
    navLabs: 'ஆய்வகம்',
    navCalculators: 'கணிப்பான்கள்',
    navExpenses: 'செலவுகள்',
    navAnalytics: 'பகுப்பாய்வு',
    navSimulator: 'சிமுலேட்டர்',
    navAsk: 'கேள்விகள்',
    navDashboard: 'டாஷ்போர்ட்',
    navTakeAssessment: 'மதிப்பீடு',
    navSupport: 'உதவி',
    navAdmin: 'நிர்வாகம்',
    navProfile: 'சுயவிவரம்',
    navSettings: 'அமைப்புகள்',
    navQuizzes: 'வினாடி வினா',
    searchPlaceholder: '95 பாடங்கள், கணிப்பான்கள், வினாடி வினா தேடுக...',
    heroEyebrow: 'அனைவருக்கும் எளிய நிதிக் கல்வி',
    heroHeadline: 'உங்கள் பணம். உங்கள் எதிர்காலம். உங்கள் சாத்தி.',
    heroTitle: 'பணத்தை புரிந்துகொள்ளுங்கள். நிர்வகியுங்கள். வளருங்கள்.',
    heroSubtitle:
      '10 தொகுதிகள், 95 நடைமுறைப் பாடங்கள், 16 கணிப்பான்கள் மற்றும் சிமுலேட்டர் மூலம் வங்கி, UPI பாதுகாப்பு, பட்ஜெட், கடன், முதலீடு, வரி மற்றும் மோசடித் தடுப்பு ஆகியவற்றைக் கற்றுக்கொள்ளுங்கள்.',
    heroPrimaryCta: 'தொடங்குங்கள்',
    heroSecondaryCta: 'தொகுதிகளைக் காண்க',
    exploreBtn: 'காண்க',
    getStartedBtn: 'தொடங்குங்கள்',
    statModules: 'முக்கிய தொகுதிகள்',
    statFeatures: 'நடைமுறைப் பாடங்கள்',
    statCalculators: 'தனி கணிப்பான்கள்',
    statQuestions: 'மதிப்பீட்டு கேள்விகள்',
    openAiAssistant: 'PocketSaathi AI',
    aiAssistantTitle: 'PocketSaathi AI',
    footerNotice:
      'PocketSaathi 2.0 ஒரு கல்வி தளம் மட்டுமே. இது ஒருபோதும் கடவுச்சொல், OTP, UPI PIN அல்லது CVV கேட்காது.',
    lightMode: 'ஒளி',
    darkMode: 'இருள்',
    soundOn: 'ஒலி இயக்கம்',
    soundOff: 'ஒலி நிறுத்தம்',
    soundLabel: 'ஒலி விளைவுகள்',
    languageLabel: 'மொழி',
    quickLinksTitle: 'விரைவு இணைப்புகள்',
    startQuiz: 'வினாடி வினா தொடங்கு',
    viewAllModules: '10 தொகுதிகளையும் காண்க',
    bookmark: 'சேமி',
    bookmarked: 'சேமிக்கப்பட்டது',
    markComplete: 'முடிந்தது எனக் குறி',
    completed: 'முடிந்தது',
    simpleExplanation: 'எளிய விளக்கம்',
    whyItMatters: 'நடைமுறை வாழ்க்கையில் முக்கியத்துவம்',
    indianExample: 'இந்திய எடுத்துக்காட்டு (₹)',
    actionChecklist: 'படிப்படியான செயல் பட்டியல்',
    commonMistakes: 'தவிர்க்க வேண்டிய தவறுகள்',
    safetyWarning: 'பாதுகாப்பு எச்சரிக்கை',
    keyTakeaways: 'முக்கிய குறிப்புகள்',
    officialReferences: 'அதிகாரப்பூர்வ ஆதாரங்கள்',
    myLessonNotes: 'எனது பாடம் குறிப்புகள்',
    saveNote: 'குறிப்பை சேமி',
    noteSaved: 'சேமிக்கப்பட்டது',
    downloadSheet: 'பாடத் தாளை பதிவிறக்கு',
    relatedLessons: 'தொடர்புடைய பாடங்கள்',
    leaderboardTitle: 'முன்னணிப் பட்டியல்',
    randomizeQuestions: 'கேள்விகளை மாற்று',
    customPractice: 'சிறப்பு பயிற்சி',
    retake: 'மீண்டும் முயற்சிக்கவும்',
    simHealthScore: 'நிதி ஆரோக்கிய மதிப்பெண்',
    simMonthlyReport: 'மாதாந்திர செயல்திறன் அறிக்கை',
    simDownloadReport: 'அறிக்கையை பதிவிறக்கு',
    simTitle: 'மனி லைஃப் சிமுலேட்டர்',
    simSubtitle: 'முதல் சம்பளம், வாகனம், கல்விக்கடன், அவசர செலவு, வீடு, திருமணம், ஓய்வுக்காலம் மற்றும் முதலீட்டு முடிவுகளை பயிற்சி செய்யுங்கள்.',
    simStart: 'சிமுலேஷன் தொடங்கு',
    simNextScenario: 'அடுத்த சூழ்நிலை',
    simChangeProfile: 'சுயவிவரத்தை மாற்று',
    calcCentreTitle: 'கணிப்பான் மையம்',
    calcCentreSubtitle: 'ஸ்லைடர்கள், சூத்திரங்கள், வரைபடங்கள் மற்றும் இந்திய எடுத்துக்காட்டுகளுடன் தனித்தனி கணிப்பான்களைப் பயன்படுத்துங்கள்.',
    calcAllCategories: 'அனைத்து கணிப்பான்கள்',
    calcBackToCentre: 'கணிப்பான் மையத்திற்கு திரும்பு',
    calcFormula: 'சூத்திரம்',
    calcAssumptions: 'அனுமானங்கள் & துல்லிய குறிப்பு',
    calcRealExample: 'நடைமுறை இந்திய எடுத்துக்காட்டு',
    calcSaveSnapshot: 'ஒப்பீட்டை சேமி',
    calcSavedSnapshots: 'சேமித்த ஒப்பீடுகள்',
    dashWelcome: 'மீண்டும் வருக',
    dashLevel: 'நிதி நிலை',
    dashDailyGoal: 'தினசரி கற்றல் இலக்கு',
    dashRoadmap: 'உங்கள் தனிப்பட்ட வழிகாட்டி',
    dashWeeklyTarget: 'வாராந்திர இலக்கு',
    dashRecommendedNext: 'அடுத்த பரிந்துரைக்கப்பட்ட பாடம்',
    dashRecentLessons: 'சமீபத்தில் பார்த்த பாடங்கள்',
    dashAchievements: 'சாதனைகள் & பேட்ஜ்கள்',
    dashQuizPerformance: 'வினாடி வினா செயல்திறன்',
    dashEditProfile: 'சுயவிவரத்தைத் திருத்து',
    profileTitle: 'உங்கள் நிதி சுயவிவரம்',
    profileSubtitle: 'உங்கள் கற்றல் நிலை, தினசரி இலக்கு மற்றும் வழிகாட்டி விருப்பங்களை நிர்வகிக்கவும்.',
    profileRetakeOnboarding: 'ஆன்போர்டிங் சுயவிவரத்தைப் புதுப்பி',
    settingsTitle: 'செயலி அமைப்புகள்',
    settingsSubtitle: 'மொழி, தீம், ஒலி விளைவுகள் மற்றும் சேமித்த தரவை நிர்வகிக்கவும்.',
    settingsThemeDesc: 'ஒளி மற்றும் இருள் தீம்களுக்கு இடையே எளிதாக மாற்றவும்.',
    settingsSoundDesc: 'வினாடி வினா, சாதனைகள் மற்றும் சிமுலேட்டருக்கான மென்மையான ஒலி விளைவுகள்.',
    settingsLangDesc: 'ஆங்கிலம், இந்தி, தமிழ் மற்றும் தெலுங்கில் முழு செயலியையும் AI பதில்களையும் மாற்றவும்.',
    settingsMotionNote: 'உங்கள் சாதனத்தின் குறைக்கப்பட்ட இயக்க அமைப்பை (Reduced Motion) தானாகப் பின்பற்றுகிறது.',
    settingsClearCache: 'மொழிபெயர்ப்பு கேஷை அழி',
    settingsCacheCleared: 'கேஷ் அழிக்கப்பட்டது',
    settingsResetProgress: 'உள்ளூர் முன்னேற்றத்தை மீட்டமை',
    supportTitle: 'உதவி மையம் & கருத்துக்கள்',
    supportSubtitle: 'சிக்கலை புகாரளிக்கவும், புதிய பாடங்களை பரிந்துரைக்கவும், அல்லது அதிகாரப்பூர்வ உதவி எண்களைப் பார்க்கவும்.',
    submitFeedback: 'கருத்தை அனுப்பு',
    privacyPolicy: 'தனியுரிமைக் கொள்கை',
    termsConditions: 'விதிமுறைகள்',
    financialDisclaimer: 'நிதிக் கல்வி பொறுப்புத்துறப்பு',
    voiceInput: 'குரல் உள்ளீடு',
    retryPrompt: 'மீண்டும் முயற்சிக்கவும்',
    languageNoteBanner: 'மொழி மாற்றும்போது வழிசெலுத்தல், பாடங்கள், வினாடி வினா, கணிப்பான்கள் மற்றும் PocketSaathi AI தமிழில் செயல்படும்.',
    translatingLabel: 'மொழிபெயர்க்கப்படுகிறது...',
    loading: 'ஏற்றுகிறது...',
    errorGeneric: 'ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.',
    signIn: 'உள்நுழைக',
    signOut: 'வெளியேறு',
    cancel: 'ரத்து',
    save: 'சேமி',
    optional: 'விருப்பமானது',
    skip: 'இப்போது தவிர்',
    back: 'பின்செல்',
    continueBtn: 'தொடரவும்',
    dayStreak: 'நாள் தொடர்',
    exploreModule: 'தொகுதியைக் காண்க',
    lessonsLabel: 'பாடங்கள்',
    officialPortalsTitle: 'அதிகாரப்பூர்வ இந்திய இணையதளங்கள்',
    disclaimerShort: 'கல்வி எடுத்துக்காட்டுகள் மட்டுமே — தற்போதைய விகிதங்களை அதிகாரப்பூர்வ தளங்களில் சரிபார்க்கவும்.',
    skipToMain: 'முக்கிய உள்ளடக்கத்திற்கு செல்',
    chatPlaceholder: 'UPI, SIP, பட்ஜெட், கடன், வரி அல்லது மோசடி பற்றி கேளுங்கள்...',
    chatClearHistory: 'உரையாடலை அழி',
    chatSignInRequired: 'நேரடி AI பதில்களுக்கு சரிபார்க்கப்பட்ட மின்னஞ்சலுடன் உள்நுழையவும்.',
    chatSuggestedTitle: 'பரிந்துரைக்கப்பட்ட கேள்விகள்',
    chatStopGenerating: 'நிறுத்து',
    chatOfflineFallback: 'நேரடி AI கிடைக்கவில்லை. 22 ஆஃப்லைன் கேள்விகளைப் பார்க்கவும்.',
    gamesTitle: 'நிதி விளையாட்டுகள்',
    labsTitle: 'இணையான நிதி ஆய்வகங்கள்',
    certificatesTitle: 'சான்றிதழ்கள்',
    monthlyReportTitle: 'மாதாந்திர அறிக்கை',
    budgetLabTitle: 'பட்ஜெட் ஆய்வகம்',
    investmentPlaygroundTitle: 'முதலீட்டு களப்பயிற்சி',
    scamDetectiveTitle: 'மோசடி துப்பறிவாளர்',
    aiMentorTitle: 'AI நிதி வழிகாட்டி',
    lessonUnpublishedTitle: 'பாடம் தற்காலிகமாக வெளியிடப்படவில்லை',
    lessonUnpublishedDesc: 'இந்த பாடம் தற்போது நிர்வாகியால் மறைக்கப்பட்டுள்ளது. பிறகு பார்க்கவும்.',
    translationUnavailable: 'நேரடி மொழிபெயர்ப்புக்கு சரிபார்க்கப்பட்ட உள்நுழைவு மற்றும் Gemini API விசை தேவை.',
  },
  te: {
    brandTagline: 'డబ్బును అర్థం చేసుకోండి. నిర్వహించండి. ఎదగండి.',
    navLearn: 'నేర్చుకోండి',
    navLabs: 'ల్యాబ్స్',
    navCalculators: 'కాలిక్యులేటర్లు',
    navExpenses: 'ఖర్చులు',
    navAnalytics: 'విశ్లేషణలు',
    navSimulator: 'సిమ్యులేటర్',
    navAsk: 'ప్రశ్నలు',
    navDashboard: 'డాష్‌బోర్డ్',
    navTakeAssessment: 'మూల్యాంకనం',
    navSupport: 'సహాయం',
    navAdmin: 'అడ్మిన్',
    navProfile: 'ప్రొఫైల్',
    navSettings: 'సెట్టింగ్స్',
    navQuizzes: 'క్విజ్‌లు',
    searchPlaceholder: '95 పాఠాలు, కాలిక్యులేటర్లు, క్విజ్‌లు వెతకండి...',
    heroEyebrow: 'అందరికీ సులభమైన ఆర్థిక విద్య',
    heroHeadline: 'మీ డబ్బు. మీ భవిష్యత్తు. మీ సాథీ.',
    heroTitle: 'డబ్బును అర్థం చేసుకోండి. నిర్వహించండి. ఎదగండి.',
    heroSubtitle:
      '10 మాడ్యూల్స్, 95 ప్రాక్టికల్ పాఠాలు, 16 కాలిక్యులేటర్లు మరియు సిమ్యులేటర్‌తో బ్యాంకింగ్, UPI భద్రత, బడ్జెట్, క్రెడిట్, పెట్టుబడులు, పన్నులు మరియు మోసాల రక్షణను సులభంగా నేర్చుకోండి.',
    heroPrimaryCta: 'ప్రారంభించండి',
    heroSecondaryCta: 'మాడ్యూల్స్ చూడండి',
    exploreBtn: 'చూడండి',
    getStartedBtn: 'ప్రారంభించండి',
    statModules: 'ప్రధాన మాడ్యూల్స్',
    statFeatures: 'ప్రాక్టికల్ పాఠాలు',
    statCalculators: 'ప్రత్యేక కాలిక్యులేటర్లు',
    statQuestions: 'మూల్యాంకన ప్రశ్నలు',
    openAiAssistant: 'PocketSaathi AI',
    aiAssistantTitle: 'PocketSaathi AI',
    footerNotice:
      'PocketSaathi 2.0 కేవలం విద్యా వేదిక మాత్రమే. ఇది ఎప్పుడూ పాస్‌వర్డ్, OTP, UPI PIN లేదా CVV అడగదు.',
    lightMode: 'లైట్',
    darkMode: 'డార్క్',
    soundOn: 'సౌండ్ ఆన్',
    soundOff: 'సౌండ్ ఆఫ్',
    soundLabel: 'సౌండ్ ఎఫెక్ట్స్',
    languageLabel: 'భాష',
    quickLinksTitle: 'త్వరిత లింకులు',
    startQuiz: 'క్విజ్ ప్రారంభించండి',
    viewAllModules: '10 మాడ్యూల్స్ చూడండి',
    bookmark: 'బుక్‌మార్క్ చేయండి',
    bookmarked: 'సేవ్ చేయబడింది',
    markComplete: 'పూర్తయింది',
    completed: 'పూర్తయింది',
    simpleExplanation: 'సులభమైన వివరణ',
    whyItMatters: 'నిజ జీవితంలో ఇది ఎందుకు ముఖ్యం',
    indianExample: 'భారతీయ ఉదాహరణ (₹)',
    actionChecklist: 'చర్యల జాబితా',
    commonMistakes: 'నివారించాల్సిన తప్పులు',
    safetyWarning: 'భద్రతా హెచ్చరిక',
    keyTakeaways: 'ముఖ్య అంశాలు',
    officialReferences: 'అధికారిక ఆధారాలు',
    myLessonNotes: 'నా వ్యక్తిగత పాఠం నోట్స్',
    saveNote: 'నోట్ సేవ్ చేయండి',
    noteSaved: 'సేవ్ చేయబడింది',
    downloadSheet: 'స్టడీ షీట్ డౌన్‌లోడ్',
    relatedLessons: 'సంబంధిత పాఠాలు',
    leaderboardTitle: 'లీడర్‌బోర్డ్',
    randomizeQuestions: 'ప్రశ్నలను కలపండి',
    customPractice: 'కస్టమ్ ప్రాక్టీస్',
    retake: 'మళ్ళీ ప్రయత్నించండి',
    simHealthScore: 'ఆర్థిక ఆరోగ్య స్కోర్',
    simMonthlyReport: 'నెలవారీ పనితీరు నివేదిక',
    simDownloadReport: 'నివేదిక డౌన్‌లోడ్',
    simTitle: 'మనీ లైఫ్ సిమ్యులేటర్',
    simSubtitle: 'మొదటి జీతం, వాహనం, విద్యా రుణం, అత్యవసర ఖర్చులు, ఇల్లు, వివాహం, పదవీ విరమణ మరియు పెట్టుబడి నిర్ణయాలను ప్రాక్టీస్ చేయండి.',
    simStart: 'సిమ్యులేషన్ ప్రారంభించండి',
    simNextScenario: 'తదుపరి పరిస్థితి',
    simChangeProfile: 'ప్రొఫైల్ మార్చండి',
    calcCentreTitle: 'కాలిక్యులేటర్ కేంద్రం',
    calcCentreSubtitle: 'స్లైడర్లు, ఖచ్చితమైన సూత్రాలు, గ్రాఫ్‌లు మరియు భారతీయ ఉదాహరణలతో ఏ కాలిక్యులేటర్‌నైనా ఎంచుకోండి.',
    calcAllCategories: 'అన్ని కాలిక్యులేటర్లు',
    calcBackToCentre: 'కాలిక్యులేటర్ కేంద్రానికి తిరిగి వెళ్ళండి',
    calcFormula: 'సూత్రం',
    calcAssumptions: 'ఊహలు & ఖచ్చితత్వ గమనిక',
    calcRealExample: 'నిజ జీవిత భారతీయ ఉదాహరణ',
    calcSaveSnapshot: 'పోలిక సేవ్ చేయండి',
    calcSavedSnapshots: 'సేవ్ చేసిన పోలికలు',
    dashWelcome: 'తిరిగి స్వాగతం',
    dashLevel: 'ఆర్థిక స్థాయి',
    dashDailyGoal: 'రోజువారీ అభ్యాస లక్ష్యం',
    dashRoadmap: 'మీ వ్యక్తిగత రోడ్‌మ్యాప్',
    dashWeeklyTarget: 'వారపు లక్ష్యం',
    dashRecommendedNext: 'తదుపరి సిఫార్సు పాఠం',
    dashRecentLessons: 'ఇటీవల చూసిన పాఠాలు',
    dashAchievements: 'విజయాలు & బ్యాడ్జీలు',
    dashQuizPerformance: 'క్విజ్ పనితీరు',
    dashEditProfile: 'ప్రొఫైల్ సవరించండి',
    profileTitle: 'మీ ఆర్థిక ప్రొఫైల్',
    profileSubtitle: 'మీ అభ్యాస స్థాయి, రోజువారీ లక్ష్యాలు మరియు రోడ్‌మ్యాప్ ప్రాధాన్యతలను నిర్వహించండి.',
    profileRetakeOnboarding: 'ఆన్‌బోర్డింగ్ ప్రొఫైల్ అప్‌డేట్ చేయండి',
    settingsTitle: 'యాప్ సెట్టింగ్స్',
    settingsSubtitle: 'భాష, థీమ్, సౌండ్ ఎఫెక్ట్స్ మరియు సేవ్ చేసిన డేటాను నియంత్రించండి.',
    settingsThemeDesc: 'లైట్ మరియు డార్క్ థీమ్‌ల మధ్య సులభంగా మారండి.',
    settingsSoundDesc: 'క్విజ్, విజయాలు మరియు సిమ్యులేటర్ కోసం మృదువైన సౌండ్ ఎఫెక్ట్స్.',
    settingsLangDesc: 'ఇంగ్లీష్, హిందీ, తమిళం మరియు తెలుగులో మొత్తం యాప్ మరియు AI సమాధానాలను అనువదించండి.',
    settingsMotionNote: 'మీ పరికరంలోని Reduced Motion యాక్సెసిబిలిటీ సెట్టింగ్‌ను స్వయంచాలకంగా గౌరవిస్తుంది.',
    settingsClearCache: 'అనువాద కాష్ క్లియర్ చేయండి',
    settingsCacheCleared: 'కాష్ క్లియర్ చేయబడింది',
    settingsResetProgress: 'లోకల్ ప్రోగ్రెస్ రీసెట్ చేయండి',
    supportTitle: 'సహాయ కేంద్రం & ఫీడ్‌బ్యాక్',
    supportSubtitle: 'సమస్యను నివేదించండి, కొత్త పాఠాలను సూచించండి లేదా అధికారిక హెల్ప్‌లైన్‌లను చూడండి.',
    submitFeedback: 'ఫీడ్‌బ్యాక్ పంపండి',
    privacyPolicy: 'గోప్యతా విధానం',
    termsConditions: 'నిబంధనలు & షరతులు',
    financialDisclaimer: 'ఆర్థిక విద్య డిస్‌క్లైమర్',
    voiceInput: 'వాయిస్ ఇన్‌పుట్',
    retryPrompt: 'మళ్ళీ ప్రయత్నించండి',
    languageNoteBanner: 'భాష మార్చినప్పుడు నావిగేషన్, పాఠాలు, క్విజ్‌లు, కాలిక్యులేటర్లు మరియు PocketSaathi AI తెలుగులో పనిచేస్తాయి.',
    translatingLabel: 'అనువదిస్తోంది...',
    loading: 'లోడ్ అవుతోంది...',
    errorGeneric: 'ఏదో తప్పు జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి.',
    signIn: 'సైన్ ఇన్',
    signOut: 'సైన్ అవుట్',
    cancel: 'రద్దు',
    save: 'సేవ్',
    optional: 'ఐచ్ఛికం',
    skip: 'ఇప్పుడు దాటవేయండి',
    back: 'వెనుకకు',
    continueBtn: 'కొనసాగించండి',
    dayStreak: 'రోజుల స్ట్రీక్',
    exploreModule: 'మాడ్యూల్ చూడండి',
    lessonsLabel: 'పాఠాలు',
    officialPortalsTitle: 'అధికారిక భారతీయ పోర్టల్స్',
    disclaimerShort: 'విద్యా ఉదాహరణలు మాత్రమే — ప్రస్తుత రేట్లను అధికారిక పోర్టల్‌లో తనిఖీ చేయండి.',
    skipToMain: 'ప్రధాన విషయానికి వెళ్ళండి',
    chatPlaceholder: 'UPI, SIP, బడ్జెట్, క్రెడిట్, పన్ను లేదా మోసాల గురించి అడగండి...',
    chatClearHistory: 'చాట్ క్లియర్ చేయండి',
    chatSignInRequired: 'లైవ్ AI సమాధానాల కోసం దయచేసి ధృవీకరించిన ఇమెయిల్‌తో సైన్ ఇన్ చేయండి.',
    chatSuggestedTitle: 'సూచించిన ప్రశ్నలు',
    chatStopGenerating: 'ఆపండి',
    chatOfflineFallback: 'లైవ్ AI అందుబాటులో లేదు. 22 ఆఫ్‌లైన్ ప్రశ్నలను చూడండి.',
    gamesTitle: 'ఆర్థిక గేమ్స్',
    labsTitle: 'ఇంటరాక్టివ్ ఆర్థిక ల్యాబ్స్',
    certificatesTitle: 'సర్టిఫికెట్లు',
    monthlyReportTitle: 'నెలవారీ నివేదిక',
    budgetLabTitle: 'బడ్జెట్ ల్యాబ్',
    investmentPlaygroundTitle: 'పెట్టుబడి ప్లేగ్రౌండ్',
    scamDetectiveTitle: 'స్కామ్ డిటెక్టివ్',
    aiMentorTitle: 'AI ఆర్థిక మెంటర్',
    lessonUnpublishedTitle: 'పాఠం తాత్కాలికంగా ప్రచురించబడలేదు',
    lessonUnpublishedDesc: 'ఈ పాఠం ప్రస్తుతం అడ్మిన్ ద్వారా దాచబడింది. దయచేసి తర్వాత మళ్ళీ చూడండి.',
    translationUnavailable: 'డైనమిక్ అనువాదానికి ధృవీకరించిన సైన్-ఇన్ మరియు సర్వర్ Gemini API కీ అవసరం.',
  },
};
