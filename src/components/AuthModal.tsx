import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RobotMascot } from './RobotMascot';
import { playSound } from '../utils/sound';

type AuthTab = 'login' | 'register' | 'reset';

export function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
    stayLoggedIn,
    setStayLoggedIn,
    authLoading,
    authError,
    authNotice,
    clearAuthError,
    signInWithGoogle,
    signInWithEmail,
    registerWithEmail,
    sendPasswordReset,
  } = useApp();

  const [tab, setTab] = useState<AuthTab>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!authModalOpen) return null;

  const close = () => {
    setLocalError(null);
    clearAuthError();
    setAuthModalOpen(false);
  };

  const switchTab = (next: AuthTab) => {
    playSound('click');
    setLocalError(null);
    clearAuthError();
    setTab(next);
  };

  const handleGoogle = async () => {
    const authPromise = signInWithGoogle();
    setLocalError(null);
    playSound('click');
    const ok = await authPromise;
    if (ok) {
      playSound('success');
      setAuthModalOpen(false);
    } else {
      playSound('notify');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    clearAuthError();

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setLocalError('Please enter a valid email address.');
      playSound('error');
      return;
    }

    setSubmitting(true);
    try {
      if (tab === 'reset') {
        const ok = await sendPasswordReset(cleanEmail);
        if (ok) {
          playSound('success');
        } else {
          playSound('error');
        }
      } else if (tab === 'login') {
        if (!password) {
          setLocalError('Please enter your password.');
          playSound('error');
          return;
        }
        const ok = await signInWithEmail(cleanEmail, password);
        if (ok) {
          playSound('success');
          setAuthModalOpen(false);
        } else {
          playSound('error');
        }
      } else {
        if (fullName.trim().length < 2) {
          setLocalError('Please enter your name (at least 2 characters).');
          playSound('error');
          return;
        }
        if (password.length < 6) {
          setLocalError('Password must be at least 6 characters.');
          playSound('error');
          return;
        }
        const ok = await registerWithEmail(fullName.trim(), cleanEmail, password);
        if (ok) {
          playSound('achievement');
          setAuthModalOpen(false);
        } else {
          playSound('error');
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const busy = authLoading || submitting;
  const shownError = localError || authError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ps-auth-modal-title"
      onClick={close}
    >
      <div
        className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden ps-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Branded header */}
        <div className="ps-hero-mesh text-white px-6 py-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <RobotMascot mood={shownError ? 'alert' : authNotice ? 'happy' : 'wave'} size={52} />
            <div>
              <h2 id="ps-auth-modal-title" className="font-display text-lg font-extrabold leading-tight">
                {tab === 'login' ? 'Sign in to PocketSaathi' : tab === 'register' ? 'Create Your Account' : 'Reset Password'}
              </h2>
              <p className="text-xs text-emerald-200/90 mt-0.5">
                Sync progress, quizzes &amp; AI chats across devices
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={close}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/15"
            aria-label="Close sign-in dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Google Sign-In button */}
          <button
            type="button"
            disabled={busy}
            onClick={() => void handleGoogle()}
            className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold text-slate-900 dark:text-slate-100 transition-colors disabled:opacity-60"
          >
            {busy ? (
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            )}
            <span>{busy ? 'Please wait...' : 'Continue with Google'}</span>
          </button>

          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            <span>or use email &amp; password</span>
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-3 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
            {([
              ['login', 'Sign In'],
              ['register', 'Register'],
              ['reset', 'Reset'],
            ] as Array<[AuthTab, string]>).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => switchTab(id)}
                className={`py-1.5 rounded-lg transition-all ${
                  tab === id
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Error / Notice */}
          {shownError && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800/70 text-xs text-rose-800 dark:text-rose-200 leading-relaxed" role="alert">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{shownError}</span>
            </div>
          )}

          {authNotice && (
            <div
              className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs leading-relaxed ${
                /popup|blocked|closed/i.test(authNotice)
                  ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200'
                  : 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-200'
              }`}
              role="status"
            >
              {/popup|blocked|closed/i.test(authNotice) ? (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{authNotice}</span>
            </div>
          )}

          {/* Email/Password form */}
          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
            {tab === 'register' && (
              <div className="space-y-1">
                <label htmlFor="ps-auth-name" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="ps-auth-name"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="ps-auth-email" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="ps-auth-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            {tab !== 'reset' && (
              <div className="space-y-1">
                <label htmlFor="ps-auth-password" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="ps-auth-password"
                    type="password"
                    autoComplete={tab === 'register' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={tab === 'register' ? 'At least 6 characters' : 'Your password'}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>
            )}

            {tab !== 'reset' && (
              <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={stayLoggedIn}
                  onChange={(e) => setStayLoggedIn(e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-600 text-emerald-600 focus:ring-emerald-500"
                />
                <span>Stay logged in on this device</span>
              </label>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-600 hover:from-emerald-800 hover:to-teal-700 text-white font-bold text-sm transition-all disabled:opacity-60"
            >
              {busy && <Loader2 className="w-4 h-4 animate-spin" />}
              {tab === 'login' ? 'Sign In' : tab === 'register' ? 'Create Account' : 'Send Reset Link'}
            </button>
          </form>

          {/* Guest mode note */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              No account needed to learn
            </span>
            <button
              type="button"
              onClick={close}
              className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
            >
              Continue as Guest
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
