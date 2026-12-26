import type { Language } from '../types';
import { getCachedTranslation, requestTranslation } from './translator';
import { PAGE_TITLES, SITE_PHRASES } from '../data/sitePhrases';

/**
 * Instant offline phrase dictionary covering UI, navigation, welcome/login,
 * dashboards, calculators, simulator, labs, games, quizzes, assessment, and
 * common financial education terms across Hindi, Tamil, and Telugu.
 * Exact original English strings are stored in a WeakMap so switching back
 * to English restores every character instantaneously.
 */
const OFFLINE_PHRASES: Record<Exclude<Language, 'en'>, Record<string, string>> = {
  hi: {
    'Step 1 of 3': 'चरण 1 / 3',
    'Step 2 of 3': 'चरण 2 / 3',
    'Step 3 of 3': 'चरण 3 / 3',
    '01 Welcome': '01 स्वागत',
    '02 Language': '02 भाषा',
    '03 Access': '03 प्रवेश',
    'Choose Your Language': 'अपनी भाषा चुनें',
    'How Would You Like to Start?': 'आप कैसे शुरू करना चाहते हैं?',
    'Sign in to sync across devices, or explore freely right away as a guest.': 'सभी डिवाइस पर सिंक करने के लिए साइन इन करें, या अतिथि के रूप में तुरंत शुरू करें।',
    'Continue as Guest': 'अतिथि के रूप में जारी रखें',
    'Instant access · Saved on this device': 'तुरंत प्रवेश · इस डिवाइस पर सहेजा गया',
    'What should we call you?': 'हम आपको किस नाम से बुलाएँ?',
    'Enter Learning World': 'लर्निंग वर्ल्ड में प्रवेश करें',
    'Personalize My Roadmap (2 min)': 'मेरा रोडमैप बनाएं (2 मिनट)',
    'Sign In & Sync': 'साइन इन और सिंक करें',
    'Keep progress, XP & chats across devices': 'प्रगति, XP और चैट सभी डिवाइस पर सहेजें',
    'Continue with Google': 'Google से जारी रखें',
    'Sign In with Email & Password': 'ईमेल और पासवर्ड से साइन इन करें',
    'Stay logged in on this device': 'इस डिवाइस पर लॉग इन रहें',
    'Sign in to PocketSaathi': 'PocketSaathi में साइन इन करें',
    'Create Your Account': 'अपना खाता बनाएं',
    'Reset Password': 'पासवर्ड रीसेट करें',
    'Full Name': 'पूरा नाम',
    'Email Address': 'ईमेल पता',
    'Password': 'पासवर्ड',
    'Sign In': 'साइन इन',
    'Create Account': 'खाता बनाएं',
    'Send Reset Link': 'रीसेट लिंक भेजें',
    'No account needed to learn': 'सीखने के लिए खाते की आवश्यकता नहीं',
    'Practice Quizzes': 'अभ्यास क्विज़',
    'Open All Layers →': 'सभी लेयर्स खोलें →',
    'Open Calculator': 'कैलकुलेटर खोलें',
    'All Labs': 'सभी लैब्स',
    'Monthly Budget': 'मासिक बजट',
    'Monthly Budget Planner (50/30/20)': 'मासिक बजट प्लानर (50/30/20)',
    'Savings Goal': 'बचत लक्ष्य',
    'Savings Goal Calculator': 'बचत लक्ष्य कैलकुलेटर',
    'Simple Interest': 'साधारण ब्याज',
    'Simple Interest Calculator': 'साधारण ब्याज कैलकुलेटर',
    'Compound Interest': 'चक्रवृद्धि ब्याज',
    'Compound Interest Calculator': 'चक्रवृद्धि ब्याज कैलकुलेटर',
    'SIP Calculator': 'SIP कैलकुलेटर',
    'SIP Growth Calculator': 'SIP ग्रोथ कैलकुलेटर',
    'EMI Calculator': 'EMI कैलकुलेटर',
    'Loan EMI Calculator': 'ऋण EMI कैलकुलेटर',
    'Loan Eligibility': 'ऋण पात्रता',
    'Loan Eligibility Calculator': 'ऋण पात्रता कैलकुलेटर',
    'FD Calculator': 'FD कैलकुलेटर',
    'RD Calculator': 'RD कैलकुलेटर',
    'PPF Calculator': 'PPF कैलकुलेटर',
    'Retirement': 'सेवानिवृत्ति',
    'Retirement Corpus Calculator': 'सेवानिवृत्ति फंड कैलकुलेटर',
    'Tax Calculator': 'टैक्स कैलकुलेटर',
    'Inflation': 'मुद्रास्फीति',
    'Currency': 'मुद्रा',
    'Take-Home Pay': 'इन-हैंड वेतन',
    'Net Worth': 'नेट वर्थ',
    'Net Worth Calculator': 'नेट वर्थ कैलकुलेटर',
    'Planning': 'योजना',
    'Growth': 'वृद्धि',
    'Deposits & Retirement': 'जमा और रिटायरमेंट',
    'Loans & Tax': 'ऋण और टैक्स',
    'Beginner': 'शुरुआती',
    'Intermediate': 'मध्यम',
    'Advanced': 'उन्नत',
    'Completed': 'पूर्ण',
    'Start': 'शुरू करें',
    'Next': 'आगे',
    'Previous': 'पीछे',
    'Close': 'बंद करें',
    'Reset': 'रीसेट',
    'Clear': 'साफ़ करें',
    'Retry': 'पुनः प्रयास करें',
    'Play': 'खेलें',
    'View': 'देखें',
    'Explore': 'देखें',
    'Dashboard': 'डैशबोर्ड',
    'Leaderboard': 'लीडरबोर्ड',
    'Certificates': 'प्रमाणपत्र',
    'Monthly Report': 'मासिक रिपोर्ट',
    'Financial Games': 'वित्तीय खेल',
    'Financial City': 'वित्तीय शहर',
    'Scam Detective': 'स्कैम डिटेक्टिव',
    'Challenge Arena': 'चैलेंज अरीना',
    'Budget Lab': 'बजट लैब',
    'Investment Playground': 'निवेश प्लेग्राउंड',
    'Future Life Planner': 'भविष्य जीवन प्लानर',
    'AI Financial Mentor': 'AI वित्तीय मेंटर',
    'World Map': 'वर्ल्ड मैप',
    'Explore All 95': 'सभी 95 पाठ देखें',
    'My Picks': 'मेरी पसंद',
    'Customize Route': 'रूट बदलें',
    'Admin Access Restricted': 'एडमिन प्रवेश प्रतिबंधित है',
    'Lesson not found': 'पाठ नहीं मिला',
    'Lesson temporarily unpublished': 'पाठ अस्थायी रूप से अप्रकाशित है',
    'Open PocketSaathi AI': 'PocketSaathi AI खोलें',
    'Monthly Income': 'मासिक आय',
    'Monthly SIP': 'मासिक SIP',
    'Loan Amount': 'ऋण राशि',
    'Interest Rate': 'ब्याज दर',
    'Tenure': 'अवधि',
    'Total Interest': 'कुल ब्याज',
    'Total Payable': 'कुल भुगतान',
    'Total Payment': 'कुल भुगतान',
    'Invested': 'निवेश किया गया',
    'Projected Corpus': 'अनुमानित फंड',
    'Estimated Gains': 'अनुमानित लाभ',
    'Needs': 'आवश्यकताएँ',
    'Wants': 'इच्छाएँ',
    'Savings': 'बचत',
    'Emergency Fund': 'आपातकालीन फंड',
    'Financial Health Score': 'वित्तीय स्वास्थ्य स्कोर',
    'Start Simulation': 'सिमुलेशन शुरू करें',
    'Next Scenario': 'अगला परिदृश्य',
    'Change Profile': 'प्रोफ़ाइल बदलें',
    'Welcome back': 'वापस स्वागत है',
    'Overview': 'सारांश',
    'Progress': 'प्रगति',
    'Achievements': 'उपलब्धियाँ',
    'Badges': 'बैज',
    'Bookmarks': 'बुकमार्क',
    'Recent': 'हालिया',
    'Notes': 'नोट्स',
    'Score': 'स्कोर',
    'Correct': 'सही',
    'Skipped': 'छोड़ा गया',
    'Submit': 'जमा करें',
    'Download': 'डाउनलोड',
    'Print': 'प्रिंट',
    'Share': 'शेयर',
    'Settings': 'सेटिंग्स',
    'Profile': 'प्रोफ़ाइल',
    'Support': 'सहायता',
    'Admin': 'एडमिन',
    'Search': 'खोजें',
    'Filter': 'फ़िल्टर',
    'All': 'सभी',
    'Learn': 'सीखें',
    'Labs': 'लैब्स',
    'Calculators': 'कैलकुलेटर',
    'Simulator': 'सिम्युलेटर',
    'Assessment': 'मूल्यांकन',
    'Quizzes': 'क्विज़',
    'Yes': 'हाँ',
    'No': 'नहीं',
    'Back': 'पीछे',
    'Continue': 'आगे बढ़ें',
    'Cancel': 'रद्द करें',
    'Save': 'सहेजें',
  },
  ta: {
    'Step 1 of 3': 'படி 1 / 3',
    'Step 2 of 3': 'படி 2 / 3',
    'Step 3 of 3': 'படி 3 / 3',
    '01 Welcome': '01 வரவேற்பு',
    '02 Language': '02 மொழி',
    '03 Access': '03 அணுகல்',
    'Choose Your Language': 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    'How Would You Like to Start?': 'எப்படித் தொடங்க விரும்புகிறீர்கள்?',
    'Sign in to sync across devices, or explore freely right away as a guest.': 'அனைத்து சாதனங்களிலும் ஒத்திசைக்க உள்நுழையவும், அல்லது விருந்தினராக உடனே தொடங்கவும்.',
    'Continue as Guest': 'விருந்தினராகத் தொடரவும்',
    'Instant access · Saved on this device': 'உடனடி அணுகல் · இந்த சாதனத்தில் சேமிக்கப்படும்',
    'What should we call you?': 'உங்களை எப்படி அழைக்க வேண்டும்?',
    'Enter Learning World': 'கற்றல் உலகில் நுழையுங்கள்',
    'Personalize My Roadmap (2 min)': 'எனது வழிகாட்டியை அமை (2 நிமி)',
    'Sign In & Sync': 'உள்நுழை & ஒத்திசை',
    'Keep progress, XP & chats across devices': 'முன்னேற்றம், XP மற்றும் உரையாடல்களைச் சேமிக்கவும்',
    'Continue with Google': 'Google மூலம் தொடரவும்',
    'Sign In with Email & Password': 'மின்னஞ்சல் & கடவுச்சொல் மூலம் உள்நுழை',
    'Stay logged in on this device': 'இந்த சாதனத்தில் உள்நுழைந்திருக்கவும்',
    'Sign in to PocketSaathi': 'PocketSaathi-இல் உள்நுழையவும்',
    'Create Your Account': 'உங்கள் கணக்கை உருவாக்கவும்',
    'Reset Password': 'கடவுச்சொல்லை மீட்டமை',
    'Full Name': 'முழுப் பெயர்',
    'Email Address': 'மின்னஞ்சல் முகவரி',
    'Password': 'கடவுச்சொல்',
    'Sign In': 'உள்நுழைக',
    'Create Account': 'கணக்கை உருவாக்கு',
    'Send Reset Link': 'மீட்டமைப்பு இணைப்பை அனுப்பு',
    'No account needed to learn': 'கற்க கணக்கு தேவையில்லை',
    'Practice Quizzes': 'பயிற்சி வினாடி வினா',
    'Open All Layers →': 'அனைத்து நிலைகளையும் திற →',
    'Open Calculator': 'கணிப்பானைத் திற',
    'All Labs': 'அனைத்து ஆய்வகங்கள்',
    'Monthly Budget': 'மாதாந்திர பட்ஜெட்',
    'Monthly Budget Planner (50/30/20)': 'மாதாந்திர பட்ஜெட் திட்டமிடுபவர் (50/30/20)',
    'Savings Goal': 'சேமிப்பு இலக்கு',
    'Savings Goal Calculator': 'சேமிப்பு இலக்கு கணிப்பான்',
    'Simple Interest': 'தனி வட்டி',
    'Simple Interest Calculator': 'தனி வட்டி கணிப்பான்',
    'Compound Interest': 'கூட்டு வட்டி',
    'Compound Interest Calculator': 'கூட்டு வட்டி கணிப்பான்',
    'SIP Calculator': 'SIP கணிப்பான்',
    'SIP Growth Calculator': 'SIP வளர்ச்சி கணிப்பான்',
    'EMI Calculator': 'EMI கணிப்பான்',
    'Loan EMI Calculator': 'கடன் EMI கணிப்பான்',
    'Loan Eligibility': 'கடன் தகுதி',
    'Loan Eligibility Calculator': 'கடன் தகுதி கணிப்பான்',
    'FD Calculator': 'FD கணிப்பான்',
    'RD Calculator': 'RD கணிப்பான்',
    'PPF Calculator': 'PPF கணிப்பான்',
    'Retirement': 'ஓய்வுக்காலம்',
    'Retirement Corpus Calculator': 'ஓய்வுக்கால நிதி கணிப்பான்',
    'Tax Calculator': 'வரி கணிப்பான்',
    'Inflation': 'பணவீக்கம்',
    'Currency': 'நாணயம்',
    'Take-Home Pay': 'கைக்கு வரும் சம்பளம்',
    'Net Worth': 'நிகர மதிப்பு',
    'Net Worth Calculator': 'நிகர மதிப்பு கணிப்பான்',
    'Planning': 'திட்டமிடல்',
    'Growth': 'வளர்ச்சி',
    'Deposits & Retirement': 'வைப்பு & ஓய்வு',
    'Loans & Tax': 'கடன் & வரி',
    'Beginner': 'தொடக்கநிலை',
    'Intermediate': 'இடைநிலை',
    'Advanced': 'மேம்பட்டது',
    'Completed': 'முடிந்தது',
    'Start': 'தொடங்கு',
    'Next': 'அடுத்து',
    'Previous': 'முந்தையது',
    'Close': 'மூடு',
    'Reset': 'மீட்டமை',
    'Clear': 'அழி',
    'Retry': 'மீண்டும் முயற்சி',
    'Play': 'விளையாடு',
    'View': 'காண்க',
    'Explore': 'காண்க',
    'Dashboard': 'டாஷ்போர்ட்',
    'Leaderboard': 'முன்னணிப் பட்டியல்',
    'Certificates': 'சான்றிதழ்கள்',
    'Monthly Report': 'மாதாந்திர அறிக்கை',
    'Financial Games': 'நிதி விளையாட்டுகள்',
    'Financial City': 'நிதி நகரம்',
    'Scam Detective': 'மோசடி துப்பறிவாளர்',
    'Challenge Arena': 'சவால் களம்',
    'Budget Lab': 'பட்ஜெட் ஆய்வகம்',
    'Investment Playground': 'முதலீட்டு களப்பயிற்சி',
    'Future Life Planner': 'எதிர்கால திட்டமிடல்',
    'AI Financial Mentor': 'AI நிதி வழிகாட்டி',
    'World Map': 'உலக வரைபடம்',
    'Explore All 95': '95 பாடங்களையும் காண்க',
    'My Picks': 'எனது தேர்வுகள்',
    'Customize Route': 'பாதையை மாற்று',
    'Admin Access Restricted': 'நிர்வாக அணுகல் கட்டுப்படுத்தப்பட்டுள்ளது',
    'Lesson not found': 'பாடம் கிடைக்கவில்லை',
    'Lesson temporarily unpublished': 'பாடம் தற்காலிகமாக வெளியிடப்படவில்லை',
    'Open PocketSaathi AI': 'PocketSaathi AI திற',
    'Monthly Income': 'மாத வருமானம்',
    'Monthly SIP': 'மாதாந்திர SIP',
    'Loan Amount': 'கடன் தொகை',
    'Interest Rate': 'வட்டி விகிதம்',
    'Tenure': 'கால அளவு',
    'Total Interest': 'மொத்த வட்டி',
    'Total Payable': 'மொத்த செலுத்தும் தொகை',
    'Total Payment': 'மொத்த கட்டணம்',
    'Invested': 'முதலீடு செய்தது',
    'Projected Corpus': 'எதிர்பார்க்கப்படும் நிதி',
    'Estimated Gains': 'மதிப்பிடப்பட்ட லாபம்',
    'Needs': 'தேவைகள்',
    'Wants': 'விருப்பங்கள்',
    'Savings': 'சேமிப்பு',
    'Emergency Fund': 'அவசர நிதி',
    'Financial Health Score': 'நிதி ஆரோக்கிய மதிப்பெண்',
    'Start Simulation': 'சிமுலேஷன் தொடங்கு',
    'Next Scenario': 'அடுத்த சூழ்நிலை',
    'Change Profile': 'சுயவிவரத்தை மாற்று',
    'Welcome back': 'மீண்டும் வருக',
    'Overview': 'மேலோட்டம்',
    'Progress': 'முன்னேற்றம்',
    'Achievements': 'சாதனைகள்',
    'Badges': 'பேட்ஜ்கள்',
    'Bookmarks': 'புக்மார்க்கள்',
    'Recent': 'சமீபத்தியவை',
    'Notes': 'குறிப்புகள்',
    'Score': 'மதிப்பெண்',
    'Correct': 'சரி',
    'Skipped': 'தவிர்க்கப்பட்டது',
    'Submit': 'சமர்ப்பி',
    'Download': 'பதிவிறக்கு',
    'Print': 'அச்சிடு',
    'Share': 'பகிர்',
    'Settings': 'அமைப்புகள்',
    'Profile': 'சுயவிவரம்',
    'Support': 'உதவி',
    'Admin': 'நிர்வாகம்',
    'Search': 'தேடு',
    'Filter': 'வடிகட்டு',
    'All': 'அனைத்தும்',
    'Learn': 'கற்க',
    'Labs': 'ஆய்வகம்',
    'Calculators': 'கணிப்பான்கள்',
    'Simulator': 'சிமுலேட்டர்',
    'Assessment': 'மதிப்பீடு',
    'Quizzes': 'வினாடி வினா',
    'Yes': 'ஆம்',
    'No': 'இல்லை',
    'Back': 'பின்செல்',
    'Continue': 'தொடரவும்',
    'Cancel': 'ரத்து',
    'Save': 'சேமி',
  },
  te: {
    'Step 1 of 3': 'దశ 1 / 3',
    'Step 2 of 3': 'దశ 2 / 3',
    'Step 3 of 3': 'దశ 3 / 3',
    '01 Welcome': '01 స్వాగతం',
    '02 Language': '02 భాష',
    '03 Access': '03 ప్రవేశం',
    'Choose Your Language': 'మీ భాషను ఎంచుకోండి',
    'How Would You Like to Start?': 'మీరు ఎలా ప్రారంభించాలనుకుంటున్నారు?',
    'Sign in to sync across devices, or explore freely right away as a guest.': 'పరికరాల మధ్య సింక్ చేయడానికి సైన్ ఇన్ చేయండి, లేదా అతిథిగా వెంటనే ప్రారంభించండి.',
    'Continue as Guest': 'అతిథిగా కొనసాగండి',
    'Instant access · Saved on this device': 'తక్షణ ప్రవేశం · ఈ పరికరంలో సేవ్ చేయబడుతుంది',
    'What should we call you?': 'మిమ్మల్ని ఏమని పిలవాలి?',
    'Enter Learning World': 'లెర్నింగ్ వరల్డ్‌లోకి ప్రవేశించండి',
    'Personalize My Roadmap (2 min)': 'నా రోడ్‌మ్యాప్ సృష్టించండి (2 నిమి)',
    'Sign In & Sync': 'సైన్ ఇన్ & సింక్ చేయండి',
    'Keep progress, XP & chats across devices': 'ప్రోగ్రెస్, XP & చాట్‌లను అన్ని పరికరాలలో సేవ్ చేయండి',
    'Continue with Google': 'Google తో కొనసాగండి',
    'Sign In with Email & Password': 'ఇమెయిల్ & పాస్‌వర్డ్‌తో సైన్ ఇన్ చేయండి',
    'Stay logged in on this device': 'ఈ పరికరంలో లాగిన్ అయి ఉండండి',
    'Sign in to PocketSaathi': 'PocketSaathi లో సైన్ ఇన్ చేయండి',
    'Create Your Account': 'మీ ఖాతాను సృష్టించండి',
    'Reset Password': 'పాస్‌వర్డ్ రీసెట్ చేయండి',
    'Full Name': 'పూర్తి పేరు',
    'Email Address': 'ఇమెయిల్ చిరునామా',
    'Password': 'పాస్‌వర్డ్',
    'Sign In': 'సైన్ ఇన్',
    'Create Account': 'ఖాతా సృష్టించండి',
    'Send Reset Link': 'రీసెట్ లింక్ పంపండి',
    'No account needed to learn': 'నేర్చుకోవడానికి ఖాతా అవసరం లేదు',
    'Practice Quizzes': 'ప్రాక్టీస్ క్విజ్‌లు',
    'Open All Layers →': 'అన్ని లేయర్స్ తెరవండి →',
    'Open Calculator': 'కాలిక్యులేటర్ తెరవండి',
    'All Labs': 'అన్ని ల్యాబ్స్',
    'Monthly Budget': 'నెలవారీ బడ్జెట్',
    'Monthly Budget Planner (50/30/20)': 'నెలవారీ బడ్జెట్ ప్లానర్ (50/30/20)',
    'Savings Goal': 'పొదుపు లక్ష్యం',
    'Savings Goal Calculator': 'పొదుపు లక్ష్యం కాలిక్యులేటర్',
    'Simple Interest': 'సాధారణ వడ్డీ',
    'Simple Interest Calculator': 'సాధారణ వడ్డీ కాలిక్యులేటర్',
    'Compound Interest': 'చక్రవడ్డీ',
    'Compound Interest Calculator': 'చక్రవడ్డీ కాలిక్యులేటర్',
    'SIP Calculator': 'SIP కాలిక్యులేటర్',
    'SIP Growth Calculator': 'SIP గ్రోత్ కాలిక్యులేటర్',
    'EMI Calculator': 'EMI కాలిక్యులేటర్',
    'Loan EMI Calculator': 'లోన్ EMI కాలిక్యులేటర్',
    'Loan Eligibility': 'రుణ అర్హత',
    'Loan Eligibility Calculator': 'రుణ అర్హత కాలిక్యులేటర్',
    'FD Calculator': 'FD కాలిక్యులేటర్',
    'RD Calculator': 'RD కాలిక్యులేటర్',
    'PPF Calculator': 'PPF కాలిక్యులేటర్',
    'Retirement': 'పదవీ విరమణ',
    'Retirement Corpus Calculator': 'పదవీ విరమణ ఫండ్ కాలిక్యులేటర్',
    'Tax Calculator': 'పన్ను కాలిక్యులేటర్',
    'Inflation': 'ద్రవ్యోల్బణం',
    'Currency': 'కరెన్సీ',
    'Take-Home Pay': 'చేతికి వచ్చే జీతం',
    'Net Worth': 'నికర విలువ',
    'Net Worth Calculator': 'నికర విలువ కాలిక్యులేటర్',
    'Planning': 'ప్రణాళిక',
    'Growth': 'వృద్ధి',
    'Deposits & Retirement': 'డిపాజిట్లు & రిటైర్మెంట్',
    'Loans & Tax': 'రుణాలు & పన్ను',
    'Beginner': 'ప్రారంభ స్థాయి',
    'Intermediate': 'మధ్యస్థ స్థాయి',
    'Advanced': 'అధునాతన స్థాయి',
    'Completed': 'పూర్తయింది',
    'Start': 'ప్రారంభించండి',
    'Next': 'తదుపరి',
    'Previous': 'మునుపటి',
    'Close': 'మూసివేయండి',
    'Reset': 'రీసెట్',
    'Clear': 'క్లియర్ చేయండి',
    'Retry': 'మళ్ళీ ప్రయత్నించండి',
    'Play': 'ఆడండి',
    'View': 'చూడండి',
    'Explore': 'చూడండి',
    'Dashboard': 'డాష్‌బోర్డ్',
    'Leaderboard': 'లీడర్‌బోర్డ్',
    'Certificates': 'సర్టిఫికెట్లు',
    'Monthly Report': 'నెలవారీ నివేదిక',
    'Financial Games': 'ఆర్థిక గేమ్స్',
    'Financial City': 'ఆర్థిక నగరం',
    'Scam Detective': 'స్కామ్ డిటెక్టివ్',
    'Challenge Arena': 'ఛాలెంజ్ అరీనా',
    'Budget Lab': 'బడ్జెట్ ల్యాబ్',
    'Investment Playground': 'పెట్టుబడి ప్లేగ్రౌండ్',
    'Future Life Planner': 'భవిష్యత్ జీవిత ప్లానర్',
    'AI Financial Mentor': 'AI ఆర్థిక మెంటర్',
    'World Map': 'ప్రపంచ పటం',
    'Explore All 95': 'అన్ని 95 పాఠాలు చూడండి',
    'My Picks': 'నా ఎంపికలు',
    'Customize Route': 'రూట్ మార్చండి',
    'Admin Access Restricted': 'అడ్మిన్ ప్రవేశం పరిమితం చేయబడింది',
    'Lesson not found': 'పాఠం కనుగొనబడలేదు',
    'Lesson temporarily unpublished': 'పాఠం తాత్కాలికంగా ప్రచురించబడలేదు',
    'Open PocketSaathi AI': 'PocketSaathi AI తెరవండి',
    'Monthly Income': 'నెలవారీ ఆదాయం',
    'Monthly SIP': 'నెలవారీ SIP',
    'Loan Amount': 'రుణ మొత్తం',
    'Interest Rate': 'వడ్డీ రేటు',
    'Tenure': 'వ్యవధి',
    'Total Interest': 'మొత్తం వడ్డీ',
    'Total Payable': 'మొత్తం చెల్లింపు',
    'Total Payment': 'మొత్తం చెల్లింపు',
    'Invested': 'పెట్టుబడి పెట్టిన మొత్తం',
    'Projected Corpus': 'అంచనా ఫండ్',
    'Estimated Gains': 'అంచనా లాభం',
    'Needs': 'అవసరాలు',
    'Wants': 'కోరికలు',
    'Savings': 'పొదుపు',
    'Emergency Fund': 'అత్యవసర నిధి',
    'Financial Health Score': 'ఆర్థిక ఆరోగ్య స్కోర్',
    'Start Simulation': 'సిమ్యులేషన్ ప్రారంభించండి',
    'Next Scenario': 'తదుపరి పరిస్థితి',
    'Change Profile': 'ప్రొఫైల్ మార్చండి',
    'Welcome back': 'తిరిగి స్వాగతం',
    'Overview': 'సారాంశం',
    'Progress': 'పురోగతి',
    'Achievements': 'విజయాలు',
    'Badges': 'బ్యాడ్జీలు',
    'Bookmarks': 'బుక్‌మార్క్‌లు',
    'Recent': 'ఇటీవలివి',
    'Notes': 'నోట్స్',
    'Score': 'స్కోర్',
    'Correct': 'సరైనది',
    'Skipped': 'దాటవేయబడింది',
    'Submit': 'సమర్పించండి',
    'Download': 'డౌన్‌లోడ్',
    'Print': 'ప్రింట్',
    'Share': 'షేర్',
    'Settings': 'సెట్టింగ్స్',
    'Profile': 'ప్రొఫైల్',
    'Support': 'సహాయం',
    'Admin': 'అడ్మిన్',
    'Search': 'వెతకండి',
    'Filter': 'ఫిల్టర్',
    'All': 'అన్నీ',
    'Learn': 'నేర్చుకోండి',
    'Labs': 'ల్యాబ్స్',
    'Calculators': 'కాలిక్యులేటర్లు',
    'Simulator': 'సిమ్యులేటర్',
    'Assessment': 'మూల్యాంకనం',
    'Quizzes': 'క్విజ్‌లు',
    'Yes': 'అవును',
    'No': 'కాదు',
    'Back': 'వెనుకకు',
    'Continue': 'కొనసాగించండి',
    'Cancel': 'రద్దు',
    'Save': 'సేవ్',
  },
};

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION']);
const HAS_LATIN = /[A-Za-z]{2,}/;
const ACRONYM_ONLY = /^(?:UPI|SIP|EMI|PPF|FD|RD|RBI|SEBI|IRDAI|PFRDA|OTP|PAN|CIBIL|NPCI|GST|ITR|TDS|KYC|PIN|CVV|ATM|INR|USD|EUR|GBP|AED|SGD|JPY|XP|AI|FAQ|FAQs|PDF|URL|OK|ID|PocketSaathi|Google|Ctrl K)$/i;

const originalTexts = new WeakMap<Text, string>();
const translatedValues = new WeakMap<Text, string>();

function shouldSkipNode(node: Text): boolean {
  const parent = node.parentElement;
  if (!parent) return true;
  if (SKIP_TAGS.has(parent.tagName)) return true;
  if (parent.closest('.ps-no-translate, [data-no-translate="true"], svg')) return true;
  return false;
}

const PATTERN_MAP: Record<Exclude<Language, 'en'>, Array<[RegExp, (...m: string[]) => string]>> = {
  te: [
    [/^Namaste,\s*(.+)$/i, (_f, n) => `నమస్తే, ${n}`],
    [/^Keep Climbing,\s*(.+)!$/i, (_f, n) => `ముందుకు సాగండి, ${n}!`],
    [/^(\d+)\s+lessons?$/i, (_f, n) => `${n} పాఠాలు`],
    [/^(\d+)\s+min(?:\s+read)?$/i, (_f, n) => `${n} నిమి`],
    [/^Layer\s+(\d+)$/i, (_f, n) => `లేయర్ ${n}`],
    [/^Module\s+(\d+)$/i, (_f, n) => `మాడ్యూల్ ${n}`],
    [/^(\d+)d\s+streak$/i, (_f, n) => `${n} రోజుల స్ట్రీక్`],
    [/^(\d+)\/(\d+)\s+badges$/i, (_f, a, b) => `${a}/${b} బ్యాడ్జీలు`],
    [/^Up Next\s*·\s*Layer\s*(\d+)\s*·\s*(\d+)\s*min$/i, (_f, l, m) => `తదుపరి · లేయర్ ${l} · ${m} నిమి`],
    [/^You’ve mastered (\d+) of 95 lessons\. Next up is Layer (\d+)!$/i, (_f, a, b) => `మీరు 95 లో ${a} పాఠాలు పూర్తి చేశారు. తదుపరి లేయర్ ${b}!`],
  ],
  hi: [
    [/^Namaste,\s*(.+)$/i, (_f, n) => `नमस्ते, ${n}`],
    [/^Keep Climbing,\s*(.+)!$/i, (_f, n) => `आगे बढ़ते रहें, ${n}!`],
    [/^(\d+)\s+lessons?$/i, (_f, n) => `${n} पाठ`],
    [/^(\d+)\s+min(?:\s+read)?$/i, (_f, n) => `${n} मिनट`],
    [/^Layer\s+(\d+)$/i, (_f, n) => `लेयर ${n}`],
    [/^Module\s+(\d+)$/i, (_f, n) => `मॉड्यूल ${n}`],
    [/^(\d+)d\s+streak$/i, (_f, n) => `${n} दिन की स्ट्रीक`],
    [/^(\d+)\/(\d+)\s+badges$/i, (_f, a, b) => `${a}/${b} बैज`],
    [/^Up Next\s*·\s*Layer\s*(\d+)\s*·\s*(\d+)\s*min$/i, (_f, l, m) => `अगला · लेयर ${l} · ${m} मिनट`],
    [/^You’ve mastered (\d+) of 95 lessons\. Next up is Layer (\d+)!$/i, (_f, a, b) => `आपने 95 में से ${a} पाठ पूरे कर लिए हैं। अगला है लेयर ${b}!`],
  ],
  ta: [
    [/^Namaste,\s*(.+)$/i, (_f, n) => `வணக்கம், ${n}`],
    [/^Keep Climbing,\s*(.+)!$/i, (_f, n) => `தொடர்ந்து முன்னேறுங்கள், ${n}!`],
    [/^(\d+)\s+lessons?$/i, (_f, n) => `${n} பாடங்கள்`],
    [/^(\d+)\s+min(?:\s+read)?$/i, (_f, n) => `${n} நிமி`],
    [/^Layer\s+(\d+)$/i, (_f, n) => `நிலை ${n}`],
    [/^Module\s+(\d+)$/i, (_f, n) => `தொகுதி ${n}`],
    [/^(\d+)d\s+streak$/i, (_f, n) => `${n} நாள் தொடர்`],
    [/^(\d+)\/(\d+)\s+badges$/i, (_f, a, b) => `${a}/${b} பேட்ஜ்கள்`],
    [/^Up Next\s*·\s*Layer\s*(\d+)\s*·\s*(\d+)\s*min$/i, (_f, l, m) => `அடுத்தது · நிலை ${l} · ${m} நிமி`],
    [/^You’ve mastered (\d+) of 95 lessons\. Next up is Layer (\d+)!$/i, (_f, a, b) => `95 பாடங்களில் ${a} முடித்துள்ளீர்கள். அடுத்து நிலை ${b}!`],
  ],
};

function translateSingleString(trimmed: string, lang: Exclude<Language, 'en'>): string | null {
  if (!trimmed || !HAS_LATIN.test(trimmed) || ACRONYM_ONLY.test(trimmed)) return null;
  const siteDict = SITE_PHRASES[lang];
  if (siteDict[trimmed]) return siteDict[trimmed];
  const dict = OFFLINE_PHRASES[lang];
  if (dict[trimmed]) return dict[trimmed];
  for (const [re, replacer] of PATTERN_MAP[lang]) {
    const match = trimmed.match(re);
    if (match) return replacer(...match);
  }
  const cached = getCachedTranslation(lang, trimmed);
  if (cached && cached !== trimmed) return cached;
  return null;
}

function applyTranslationToNode(node: Text, lang: Language): void {
  if (shouldSkipNode(node)) return;

  if (lang === 'en') {
    const orig = originalTexts.get(node);
    const lastTranslated = translatedValues.get(node);
    // Only restore if this exact node still holds text written by domTranslator
    // (never clobber text that React already updated via I18N dictionary!)
    if (orig !== undefined && lastTranslated !== undefined && node.nodeValue === lastTranslated) {
      node.nodeValue = orig;
    }
    translatedValues.delete(node);
    return;
  }

  const currentVal = node.nodeValue ?? '';
  // Skip nodes that are already non-English (e.g., already rendered by React I18N)
  if (!HAS_LATIN.test(currentVal.trim()) && translatedValues.get(node) !== currentVal) {
    return;
  }

  let original = originalTexts.get(node);
  if (original === undefined || (currentVal !== translatedValues.get(node) && HAS_LATIN.test(currentVal.trim()))) {
    original = currentVal;
    originalTexts.set(node, original);
  }

  const trimmed = original.trim();
  if (!trimmed || !HAS_LATIN.test(trimmed) || ACRONYM_ONLY.test(trimmed)) return;

  const leading = original.match(/^\s*/)?.[0] ?? '';
  const trailing = original.match(/\s*$/)?.[0] ?? '';

  const hit = translateSingleString(trimmed, lang);
  if (hit) {
    const next = `${leading}${hit}${trailing}`;
    if (node.nodeValue !== next) node.nodeValue = next;
    translatedValues.set(node, next);
    return;
  }

  // Request live cached Gemini translation (short-circuits silently without 401 spam when unverified/guest)
  if (trimmed.length >= 3 && trimmed.length <= 600) {
    requestTranslation(lang, trimmed, (translated) => {
      if (translated && translated !== trimmed && originalTexts.get(node) === original) {
        const next = `${leading}${translated}${trailing}`;
        node.nodeValue = next;
        translatedValues.set(node, next);
      }
    });
  }
}

function walkAndTranslate(root: Node, lang: Language): void {
  if (typeof document === 'undefined') return;
  if (root === document.body) {
    document.title = PAGE_TITLES[lang] ?? PAGE_TITLES.en;
  }
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    applyTranslationToNode(current as Text, lang);
    current = walker.nextNode();
  }
  // Also translate placeholder / aria-label / title attributes
  if (root instanceof Element || root === document.body) {
    const scope = root instanceof Element ? root : document.body;
    const els = scope.querySelectorAll('[placeholder], [title], [aria-label]');
    els.forEach((el) => {
      if (el.closest('.ps-no-translate, [data-no-translate="true"]')) return;
      for (const attr of ['placeholder', 'title', 'aria-label'] as const) {
        const currentAttr = el.getAttribute(attr);
        if (!currentAttr) continue;
        const origKey = `data-ps-orig-${attr}`;
        if (lang === 'en') {
          const orig = el.getAttribute(origKey);
          if (orig !== null) {
            el.setAttribute(attr, orig);
          }
          continue;
        }
        if (!el.hasAttribute(origKey) && HAS_LATIN.test(currentAttr)) {
          el.setAttribute(origKey, currentAttr);
        }
        const source = el.getAttribute(origKey) ?? currentAttr;
        const hit = translateSingleString(source.trim(), lang);
        if (hit && currentAttr !== hit) {
          el.setAttribute(attr, hit);
        }
      }
    });
  }
}

/**
 * Mounts a live MutationObserver that translates visible text nodes into the active language
 * using the instant offline phrase dictionary + cached live Gemini translation when verified.
 */
export function mountDomTranslator(lang: Language): () => void {
  if (typeof document === 'undefined' || !document.body) return () => {};

  let scheduled = false;
  const pendingRoots = new Set<Node>();

  const flush = () => {
    scheduled = false;
    pendingRoots.forEach((root) => walkAndTranslate(root, lang));
    pendingRoots.clear();
  };

  // Initial pass
  walkAndTranslate(document.body, lang);

  if (lang === 'en') {
    return () => {};
  }

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'childList') {
        m.addedNodes.forEach((n) => pendingRoots.add(n));
      } else if (m.type === 'characterData' && m.target) {
        pendingRoots.add(m.target);
      }
    }
    if (!scheduled && pendingRoots.size > 0) {
      scheduled = true;
      window.requestAnimationFrame(flush);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: false,
  });

  return () => {
    observer.disconnect();
  };
}
