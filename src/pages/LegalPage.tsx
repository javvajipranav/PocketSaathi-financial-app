import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, ShieldCheck, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';

type DocKey = 'privacy' | 'terms' | 'disclaimer';

export function LegalPage() {
  const { docType } = useParams<{ docType?: string }>();
  const { t } = useApp();

  const activeDoc: DocKey =
    docType === 'terms' || docType === 'disclaimer' ? docType : 'privacy';

  const tabs: { key: DocKey; label: string }[] = [
    { key: 'privacy', label: t.privacyPolicy },
    { key: 'terms', label: t.termsConditions },
    { key: 'disclaimer', label: t.financialDisclaimer },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="space-y-3">
        <Link
          to="/support"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Support &amp; Help Centre
        </Link>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50">
          Policies &amp; Financial Education Disclaimer
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Last updated: December 2026 · PocketSaathi 2.0
        </p>
      </div>

      {/* Tabs */}
      <nav
        aria-label="Policy documents"
        className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3"
      >
        {tabs.map((tab) => (
          <Link
            key={tab.key}
            to={`/legal/${tab.key}`}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
              activeDoc === tab.key
                ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </nav>

      {/* Content */}
      <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
        {activeDoc === 'privacy' && (
          <>
            <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                Privacy Policy
              </h2>
            </div>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                1. Guest Learning &amp; Local Storage
              </h3>
              <p>
                You can explore PocketSaathi 2.0 without signing in. Your display name, theme, language preference, lesson completions, bookmarks, personal notes, calculator snapshots, and assessment history stay locally in your browser via <code className="font-mono text-xs px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800">localStorage</code>.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                2. Optional Google Sign-In &amp; Cloud Sync
              </h3>
              <p>
                If you choose to sign in with Google, Firebase Authentication verifies your account and Cloud Firestore stores your synced learning progress, notes, quiz history, saved calculations, and AI chat history under strict owner-only access rules. You can delete your synced progress anytime from the Dashboard Reset dialog.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                3. Sensitive Banking Information
              </h3>
              <p>
                PocketSaathi never asks for, collects, or stores bank passwords, OTPs, UPI PINs, ATM PINs, CVVs, debit/credit card numbers, Aadhaar numbers, or PAN details. Never type sensitive credentials into lesson notes, feedback forms, or AI chat messages.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                4. AI Assistant Processing
              </h3>
              <p>
                Questions sent to PocketSaathi AI travel over HTTPS to our backend server, which forwards only your message, compact study progress context, and recent conversation turns to the configured Gemini API without exposing any API keys in the browser. Requests are processed with server-side non-persistent storage enabled (<code className="font-mono text-xs px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800">store: false</code>).
              </p>
            </section>
          </>
        )}

        {activeDoc === 'terms' && (
          <>
            <div className="flex items-center gap-2.5 text-sky-700 dark:text-sky-400">
              <FileText className="w-5 h-5" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                Terms &amp; Conditions
              </h2>
            </div>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                1. Educational Use
              </h3>
              <p>
                PocketSaathi 2.0 is provided to help Indian students, families, first-time bank users, and young adults build everyday financial literacy. All quizzes, calculators, and simulator outcomes are learning exercises.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                2. Respectful Community Participation
              </h3>
              <p>
                If you opt into the community leaderboard, choose a respectful display name and do not include phone numbers, emails, or personal identifiers. Feedback submissions should remain constructive and free of confidential information.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                3. Accuracy &amp; External Links
              </h3>
              <p>
                We link to official portals such as RBI, SEBI, NPCI, Income Tax India, and cybercrime.gov.in for reference. Interest rates, tax rules, and regulatory limits change periodically—always verify current figures directly on the official portal before taking financial action.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                4. Service Availability
              </h3>
              <p>
                Offline lessons, FAQs, calculators, and the simulator run directly in your browser. Live AI responses and cloud sync depend on network connectivity and server configuration.
              </p>
            </section>
          </>
        )}

        {activeDoc === 'disclaimer' && (
          <>
            <div className="flex items-center gap-2.5 text-amber-700 dark:text-amber-400">
              <Scale className="w-5 h-5" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                Financial Education Disclaimer
              </h2>
            </div>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Not Personalized Financial, Tax, or Legal Advice
              </h3>
              <p>
                PocketSaathi 2.0 and the PocketSaathi AI Assistant provide general financial education only. PocketSaathi is <strong>not</strong> a SEBI-registered investment advisor, Chartered Accountant, lawyer, insurance broker, or bank official.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Calculator &amp; Simulator Illustrations
              </h3>
              <p>
                All calculator projections (SIP, FD, RD, EMI, GST, tax, compound interest, inflation) and Money Life Simulator scenarios are simplified mathematical illustrations using user-entered assumptions. Actual bank payouts, market returns, tax liabilities, and lender fees may differ.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Before Making Real Money Decisions
              </h3>
              <p>
                Always verify official circulars from RBI, SEBI, IRDAI, NPCI, or CBDT and consult a qualified, registered professional before purchasing investment products, insurance policies, or taking loans. If you suspect fraud, call <strong>1930</strong> immediately and contact your bank.
              </p>
            </section>
          </>
        )}
      </article>
    </div>
  );
}
