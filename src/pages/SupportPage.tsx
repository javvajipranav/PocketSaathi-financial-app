import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  LifeBuoy,
  MessageSquare,
  PhoneCall,
  Send,
  ShieldAlert,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { saveCloudFeedback } from '../lib/firestoreSync';
import type { FeedbackItem } from '../types';

const HELPLINES = [
  {
    title: 'Cyber Crime Helpline',
    number: '1930',
    desc: 'Call immediately if money is stolen via UPI, OTP, QR scam, or phishing link.',
    href: 'https://cybercrime.gov.in/',
    linkLabel: 'cybercrime.gov.in',
  },
  {
    title: 'RBI Integrated Ombudsman',
    number: '14448',
    desc: 'Unresolved bank, ATM, card, or failed digital transaction complaints after 30 days.',
    href: 'https://cms.rbi.org.in/',
    linkLabel: 'cms.rbi.org.in',
  },
  {
    title: 'SEBI Investor Redressal',
    number: 'SCORES',
    desc: 'Complaints regarding brokers, mutual funds, or misleading investment tips.',
    href: 'https://scores.sebi.gov.in/',
    linkLabel: 'scores.sebi.gov.in',
  },
];

const QUICK_GUIDES = [
  {
    q: 'Does PocketSaathi require an account to learn?',
    a: 'No. All 10 modules, 95 lessons, 16 calculators, quizzes, and the Money Life Simulator work as a guest with local browser storage.',
  },
  {
    q: 'How do I sync progress across devices?',
    a: 'Sign in with Google from the top utility bar. Your completed lessons, bookmarks, notes, assessment results, and AI chats sync securely via Firebase Firestore.',
  },
  {
    q: 'Why is the AI Assistant asking to test connection?',
    a: 'We never show fake AI responses. Live replies come through our server using a configured Gemini API key and can be verified anytime with the refresh icon inside the AI drawer.',
  },
  {
    q: 'Where can I learn if I lose my phone or face a scam?',
    a: 'Read Module 7 (Digital Fraud & Online Safety), freeze your SIM and bank account immediately, and file a complaint on 1930 / cybercrime.gov.in.',
  },
];

export function SupportPage() {
  const { user, displayName, t, openChatWithPrompt } = useApp();
  const [category, setCategory] = useState<FeedbackItem['category']>('feedback');
  const [name, setName] = useState(displayName || '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessInfo(null);

    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();
    const cleanName = name.trim() || 'Guest Learner';

    if (cleanSubject.length < 3) {
      setErrorMsg('Please add a short subject (at least 3 characters).');
      return;
    }
    if (cleanMessage.length < 10) {
      setErrorMsg('Please share a little more detail (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      let savedToCloud = false;
      let savedToServer = false;

      // Always send validated feedback to our backend endpoint (handles guest & signed-in learners)
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (user) {
        try {
          const token = await user.getIdToken();
          if (token) headers.Authorization = `Bearer ${token}`;
        } catch {
          // Proceed as guest submission
        }
      }
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          category,
          name: cleanName,
          subject: cleanSubject,
          message: cleanMessage,
        }),
      });
      if (res.ok) {
        savedToServer = true;
      } else {
        const payload = await res.json().catch(() => ({}));
        if (!user?.emailVerified) {
          throw new Error(payload.message || 'Could not submit feedback right now. Please try again.');
        }
      }

      // If signed in with a verified Google account, also persist permanently in Firestore
      if (user && user.emailVerified) {
        try {
          await saveCloudFeedback(user.uid, {
            category,
            name: cleanName,
            subject: cleanSubject,
            message: cleanMessage,
          });
          savedToCloud = true;
        } catch {
          // Non-fatal if server copy already succeeded
        }
      }

      if (!savedToServer && !savedToCloud) {
        throw new Error('Could not submit your message right now. Please try again in a minute.');
      }

      setSubject('');
      setMessage('');
      setSuccessInfo(
        savedToCloud
          ? 'Thank you! Your message has been saved securely to our cloud feedback inbox.'
          : 'Thank you! Your message was received by the PocketSaathi server inbox. Sign in with Google next time if you want submissions linked permanently to cloud storage.'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send feedback right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <header className="space-y-2 max-w-2xl pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
          <LifeBuoy className="w-3.5 h-3.5" />
          Help Centre &amp; Community Feedback
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50">
          {t.supportTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {t.supportSubtitle}
        </p>
      </header>

      {/* Emergency Helplines */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400">
          <ShieldAlert className="w-4 h-4" />
          <h2 className="font-display text-lg font-bold">
            Emergency Financial Fraud Helplines (India)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HELPLINES.map((item) => (
            <div
              key={item.title}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {item.title}
                  </p>
                  <PhoneCall className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                </div>
                <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 mt-1 tabular-nums">
                  {item.number}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                {item.linkLabel}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Feedback / Bug / Contact Form */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {t.submitFeedback}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Report a bug, suggest a new Indian finance lesson, or send general feedback. Never include OTPs, UPI PINs, card numbers, Aadhaar, or PAN.
            </p>
          </div>

          {successInfo && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700 dark:text-emerald-400" />
              <p>{successInfo}</p>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-xs sm:text-sm text-rose-800 dark:text-rose-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>{errorMsg}</p>
            </div>
          )}

          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Category
                </span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as FeedbackItem['category'])}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
                >
                  <option value="feedback">General Feedback</option>
                  <option value="bug">Report a Bug</option>
                  <option value="suggestion">Suggest a Lesson / Feature</option>
                  <option value="contact">Contact / Support Question</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Your Name
                </span>
                <input
                  type="text"
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Optional display name"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Subject
              </span>
              <input
                type="text"
                required
                maxLength={120}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Add a lesson on Sovereign Gold Bonds"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Details
              </span>
              <textarea
                required
                rows={5}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share steps to reproduce a bug, what lesson would help you, or your feedback..."
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-600 resize-y"
              />
              <span className="block text-[11px] text-slate-500 dark:text-slate-400 text-right tabular-nums">
                {message.length}/2000
              </span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 disabled:opacity-50 transition-colors"
            >
              <Send className="w-4 h-4" />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </section>

        {/* Quick Help + Policies */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 inline-flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              Quick Help Answers
            </h2>
            <div className="space-y-4">
              {QUICK_GUIDES.map((guide) => (
                <div key={guide.q} className="space-y-1">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {guide.q}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {guide.a}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/ask"
                className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Browse full FAQ →
              </Link>
              <button
                type="button"
                onClick={() => openChatWithPrompt('Help me understand how to use PocketSaathi 2.0 effectively.')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Ask AI Guide
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50 inline-flex items-center gap-2">
              <FileText className="w-4 h-4 text-sky-700 dark:text-sky-400" />
              Policies &amp; Disclaimers
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/legal/privacy"
                  className="text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 underline-offset-2 hover:underline"
                >
                  {t.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/terms"
                  className="text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 underline-offset-2 hover:underline"
                >
                  {t.termsConditions}
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/disclaimer"
                  className="text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 underline-offset-2 hover:underline"
                >
                  {t.financialDisclaimer}
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
