import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, PhoneCall, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RobotMascot } from '../components/RobotMascot';
import { CelebrationBurst } from '../components/CelebrationBurst';
import { playSound } from '../utils/sound';

interface ScamCase {
  id: string;
  title: string;
  channel: string;
  sender: string;
  message: string;
  isScam: boolean;
  redFlags: string[];
  explanation: string;
  safetyAction: string;
}

const CASES: ScamCase[] = [
  {
    id: 'upi-collect',
    title: 'OLX Sofa Buyer Request',
    channel: 'UPI App Notification',
    sender: 'Unknown Buyer (+91 98XXX)',
    message: 'Pay ₹14,500 Request: Enter your UPI PIN immediately to RECEIVE ₹14,500 into your bank account for the sofa!',
    isScam: true,
    redFlags: ['Claims you need a PIN to RECEIVE money', 'Collect request disguised as a payment'],
    explanation: 'You NEVER enter your UPI PIN to receive money. Entering your PIN ALWAYS debits money from your account.',
    safetyAction: 'Decline the collect request, block the sender, and never approve unknown UPI prompts.',
  },
  {
    id: 'kyc-sms',
    title: 'Urgent Bank KYC SMS',
    channel: 'SMS Message',
    sender: 'VK-ALERT9',
    message: 'URGENT: Your bank account will be BLOCKED tonight! Click bit.ly/kyc-update-now to enter PAN, OTP & NetBanking login.',
    isScam: true,
    redFlags: ['Shortened suspicious link (bit.ly)', 'Artificial panic deadline', 'Asks for OTP & password via SMS'],
    explanation: 'Banks never send shortened links threatening same-day account suspension or ask for passwords/OTPs via SMS.',
    safetyAction: 'Delete the SMS. Open your bank’s official app directly or visit the branch to check KYC status.',
  },
  {
    id: 'telegram-tip',
    title: 'Guaranteed Stock Doubler Group',
    channel: 'Messaging App Group',
    sender: 'VIP Trading Mentor',
    message: 'Join our VIP group! Deposit ₹10,000 today and earn GUARANTEED 25% profit every single week — zero risk!',
    isScam: true,
    redFlags: ['"Guaranteed 25% weekly" return promise', 'Pressure to deposit quickly into private app'],
    explanation: 'No legitimate stock market or mutual fund investment guarantees fixed weekly profits. Fake apps show fabricated gains before locking withdrawals.',
    safetyAction: 'Exit & report the group. Verify advisors only on SEBI’s official website.',
  },
  {
    id: 'otp-call',
    title: 'Electricity Bill Disconnection Call',
    channel: 'Voice Call',
    sender: 'Supposed Officer',
    message: 'Your power cuts in 30 minutes due to unpaid bill. Install "QuickHelp Support" app and share the 6-digit OTP to verify payment.',
    isScam: true,
    redFlags: ['Asks to install remote screen-share app', 'Demands 6-digit OTP', 'Extreme urgency'],
    explanation: 'Screen-sharing apps let fraudsters watch your PINs and steal OTPs live while emptying your bank account.',
    safetyAction: 'Hang up immediately. Never install remote access apps requested by strangers.',
  },
  {
    id: 'official-statement',
    title: 'Monthly Official Bank Alert',
    channel: 'Official App / Registered Email',
    sender: 'Official Bank Domain',
    message: 'Your monthly e-statement is ready. View it safely inside the official bank mobile app. We never ask for PIN or OTP.',
    isScam: false,
    redFlags: ['No suspicious links', 'No urgency or threat', 'No request for OTP/PIN/credentials'],
    explanation: 'This is a genuine informational notice because it directs you to log in via the official app you already installed and asks for zero sensitive secrets.',
    safetyAction: 'Still verify sender details and navigate directly via your official banking app.',
  },
  {
    id: 'qr-refund',
    title: 'Customer Care Refund QR',
    channel: 'WhatsApp Image',
    sender: 'Courier Refund Desk',
    message: 'Scan this QR code and enter your PIN so our system can refund ₹1,200 straight to your GPay/PhonePe balance.',
    isScam: true,
    redFlags: ['Refunds NEVER require scanning a QR code', 'QR codes are only for SENDING money'],
    explanation: 'Scanning a QR code and entering your PIN always initiates an outgoing debit — never a refund.',
    safetyAction: 'Refuse and block. Legitimate merchants refund automatically to your original payment method.',
  },
];

export function ScamDetectivePage() {
  const { state, completeScamCase } = useApp();
  const [idx, setIdx] = useState(0);
  const [verdict, setVerdict] = useState<'scam' | 'safe' | null>(null);
  const [celebrate, setCelebrate] = useState(false);

  const current = CASES[idx];
  const solvedSet = new Set(state.scamCompleted);
  const answeredCorrect = verdict !== null && (verdict === 'scam') === current.isScam;

  const choose = (pick: 'scam' | 'safe') => {
    setVerdict(pick);
    const right = (pick === 'scam') === current.isScam;
    if (right) {
      playSound('success');
      if (!solvedSet.has(current.id)) {
        completeScamCase(current.id);
        setCelebrate(true);
        window.setTimeout(() => setCelebrate(false), 2200);
      }
    } else {
      playSound('error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <CelebrationBurst active={celebrate} />

      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-4">
          <RobotMascot
            mood={verdict === null ? 'thinking' : answeredCorrect ? 'celebrate' : 'alert'}
            size={66}
          />
          <div>
            <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              Scam Detective · {state.scamCompleted.length}/{CASES.length} cases solved (+60 XP each)
            </p>
            <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              Spot the Fraud Before It Hits
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Inspect realistic UPI, OTP, phishing &amp; investment messages and decide: Scam or Genuine?
            </p>
          </div>
        </div>
        <Link to="/labs" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline self-start">
          ← All Labs
        </Link>
      </header>

      {/* Case switcher pills */}
      <div className="flex flex-wrap gap-2">
        {CASES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              playSound('click');
              setIdx(i);
              setVerdict(null);
            }}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${
              i === idx
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900'
                : solvedSet.has(c.id)
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            {solvedSet.has(c.id) && <CheckCircle2 className="w-3.5 h-3.5" />}
            Case {i + 1}
          </button>
        ))}
      </div>

      {/* Case Evidence Card */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-500">{current.channel} · From: {current.sender}</span>
          <span className="font-mono text-slate-400">Case {idx + 1} of {CASES.length}</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{current.title}</h2>

        <div className="rounded-2xl bg-slate-100 dark:bg-slate-950 border-2 border-dashed border-slate-300 dark:border-slate-700 p-5 text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
          “{current.message}”
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <button
            type="button"
            disabled={verdict !== null}
            onClick={() => choose('scam')}
            className={`py-4 px-5 rounded-2xl border-2 font-bold text-sm inline-flex items-center justify-center gap-2 transition-all ${
              verdict === 'scam'
                ? current.isScam
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                  : 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 ps-shake'
                : 'border-rose-300 dark:border-rose-800 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-700 dark:text-rose-300 disabled:opacity-60'
            }`}
          >
            <ShieldAlert className="w-5 h-5" />
            This is a SCAM
          </button>

          <button
            type="button"
            disabled={verdict !== null}
            onClick={() => choose('safe')}
            className={`py-4 px-5 rounded-2xl border-2 font-bold text-sm inline-flex items-center justify-center gap-2 transition-all ${
              verdict === 'safe'
                ? !current.isScam
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                  : 'border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 ps-shake'
                : 'border-emerald-300 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 disabled:opacity-60'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            Looks GENUINE / Safe
          </button>
        </div>

        {verdict !== null && (
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800 ps-animate-in">
            <div className={`flex items-center gap-2 font-display text-lg font-bold ${answeredCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {answeredCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
              {answeredCorrect ? 'Great detective work!' : 'Careful — look closely at the clues.'}
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{current.explanation}</p>
            <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 space-y-1.5 text-xs">
              <p className="font-bold text-amber-900 dark:text-amber-300 inline-flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Clues to remember:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
                {current.redFlags.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <p className="pt-2 font-semibold text-slate-800 dark:text-slate-200">
                Action: {current.safetyAction}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <PhoneCall className="w-3.5 h-3.5 text-rose-500" />
                National Cyber Crime Helpline: <strong>1930</strong> · cybercrime.gov.in
              </span>
              <button
                type="button"
                onClick={() => {
                  setIdx((idx + 1) % CASES.length);
                  setVerdict(null);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
              >
                Next Case →
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
