import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  Globe,
  LogIn,
  LogOut,
  ShieldCheck,
  ExternalLink,
  Flame,
  Volume2,
  VolumeX,
  User,
  Settings,
  AlertCircle,
  CheckCircle2,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGE_LABELS } from '../data/i18n';
import type { Language } from '../types';
import { SearchModal } from './SearchModal';
import { AiAssistantDrawer } from './AiAssistantDrawer';
import { AuthModal } from './AuthModal';
import { CelebrationBurst } from './CelebrationBurst';
import { WelcomeScreen } from './WelcomeScreen';
import { GlobalBackdrop4D } from './GlobalBackdrop4D';
import { Icon4D } from './Icon4D';
import { IconPortalOverlay, triggerIconPortal } from './IconPortalOverlay';
import { playSound } from '../utils/sound';
import { subscribeTranslationWarning } from '../lib/translator';

const OFFICIAL_PORTALS = [
  { label: 'RBI Kehta Hai', url: 'https://www.rbi.org.in/' },
  { label: 'SEBI Investor Portal', url: 'https://investor.sebi.gov.in/' },
  { label: 'NCFE India', url: 'https://www.ncfe.org.in/' },
  { label: 'NPCI / UPI', url: 'https://www.npci.org.in/' },
  { label: 'Income Tax e-Filing', url: 'https://www.incometax.gov.in/' },
  { label: 'Cyber Crime (1930)', url: 'https://cybercrime.gov.in/' },
];

export function Layout({ children }: { children: ReactNode }) {
  const {
    state,
    displayName,
    t,
    user,
    sessionUnlocked,
    authError,
    authNotice,
    clearAuthError,
    setAuthModalOpen,
    resendVerificationEmail,
    signOutUser,
    toggleTheme,
    toggleSound,
    setLanguage,
    setSearchOpen,
    setChatOpen,
    achievementToast,
    dismissAchievementToast,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [translationWarning, setTranslationWarning] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => subscribeTranslationWarning(setTranslationWarning), []);

  if (!sessionUnlocked) {
    return (
      <>
        <WelcomeScreen />
        <AuthModal />
        <IconPortalOverlay />
      </>
    );
  }

  const navItems = [
    { to: '/learn', label: t.navLearn },
    { to: '/expenses', label: t.navExpenses },
    { to: '/analytics', label: t.navAnalytics },
    { to: '/labs', label: t.navLabs },
    { to: '/calculators', label: t.navCalculators },
    { to: '/simulator', label: t.navSimulator },
    { to: '/dashboard', label: t.navDashboard },
  ];

  const isNavActive = (path: string) =>
    location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="relative min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 ps-canvas-subtle text-slate-900 dark:text-slate-100">
      <GlobalBackdrop4D />
      <a
        href="#ps-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-emerald-700 focus:text-white focus:font-semibold"
      >
        {t.skipToMain}
      </a>
      {/* Strict 3-zone single-row Top Bar Contract */}
      <header className="sticky top-0 z-30 h-16 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Sculpted 4D PocketSaathi icon + wordmark */}
          <Link
            to="/"
            data-brand-portal="true"
            onClick={() => triggerIconPortal('crest', 'PocketSaathi', 'portalOpen')}
            className="group inline-flex items-center gap-2.5 font-brand text-lg font-extrabold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0"
          >
            <Icon4D variant="crest" size={34} orbit={false} soundOnHover />
            <span>PocketSaathi</span>
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isNavActive(item.to)
                    ? 'border-emerald-700 dark:border-emerald-400 text-slate-950 dark:text-white font-semibold'
                    : 'border-transparent hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/assessment"
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-gradient-to-r from-emerald-700 to-teal-600 hover:from-emerald-800 hover:to-teal-700 dark:from-emerald-500 dark:to-teal-400 dark:hover:from-emerald-400 dark:hover:to-teal-300 text-white dark:text-slate-950 transition-all shadow-xs whitespace-nowrap shrink-0"
            >
              {t.navTakeAssessment}
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down nav drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-xl px-4 py-4 space-y-1.5">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isNavActive(item.to)
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-semibold'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/quizzes"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Practice Quizzes
          </Link>
          <Link
            to="/assessment"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-center mt-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-emerald-700 to-teal-600 text-white"
          >
            {t.navTakeAssessment}
          </Link>
        </div>
      )}

      {/* Non-sticky utility strip: Search, learner streak, language, theme, account */}
      <div className="relative z-10 border-b border-slate-200/70 dark:border-slate-800/70 bg-white/75 dark:bg-slate-900/50 backdrop-blur-xs ps-no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700/90 rounded-lg px-3 py-1.5 transition-colors min-w-0 flex-1 max-w-sm"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.searchPlaceholder}</span>
            <kbd className="hidden sm:inline font-mono text-[10px] text-slate-500 dark:text-slate-400 ml-auto shrink-0">
              Ctrl K
            </kbd>
          </button>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 sm:gap-3 text-xs">
            <span className="hidden lg:inline-flex items-center gap-1.5 font-medium text-amber-700 dark:text-amber-400 tabular-nums">
              <Flame className="w-3.5 h-3.5" />
              {state.streakCount} {t.dayStreak} · {displayName}
            </span>

            <span className="hidden lg:inline text-slate-300 dark:text-slate-700" aria-hidden="true">
              |
            </span>

            <label className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <Globe className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <select
                value={state.language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                aria-label={t.languageLabel}
                className="bg-transparent font-medium text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
              >
                {(['en', 'hi', 'ta', 'te'] as Language[]).map((lang) => (
                  <option key={lang} value={lang} className="bg-white dark:bg-slate-900">
                    {LANGUAGE_LABELS[lang]}
                  </option>
                ))}
              </select>
            </label>

            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              |
            </span>

            <button
              type="button"
              onClick={toggleSound}
              className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              aria-label={state.soundEnabled ? t.soundOn : t.soundOff}
              title={state.soundEnabled ? t.soundOn : t.soundOff}
            >
              {state.soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
              )}
              <span className="hidden xl:inline">{state.soundEnabled ? t.soundOn : t.soundOff}</span>
            </button>

            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              |
            </span>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              aria-label="Toggle light and dark theme"
            >
              {state.theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.lightMode}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.darkMode}</span>
                </>
              )}
            </button>

            <span className="hidden sm:inline text-slate-300 dark:text-slate-700" aria-hidden="true">
              |
            </span>

            <Link
              to="/profile"
              className="hidden sm:inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
              title={t.navProfile}
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{t.navProfile}</span>
            </Link>

            <Link
              to="/settings"
              className="hidden sm:inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
              title={t.navSettings}
            >
              <Settings className="w-3.5 h-3.5" />
            </Link>

            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              |
            </span>

            {user ? (
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  void signOutUser();
                }}
                className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200 hover:text-rose-600 dark:hover:text-rose-400 transition-colors whitespace-nowrap shrink-0"
                title={`Signed in as ${user.displayName ?? user.email ?? 'Learner'}`}
              >
                <span className="hidden sm:inline max-w-[96px] truncate">
                  {user.displayName?.split(' ')[0] ?? t.signOut}
                </span>
                <LogOut className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setAuthModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{t.signIn}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Visible auth error / verification notice banner (never silent!) */}
      {(authError || authNotice) && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-3 ps-no-print">
          <div
            role={authError ? 'alert' : 'status'}
            className={`flex items-start justify-between gap-3 px-4 py-3 rounded-xl border text-xs sm:text-sm ${
              authError
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/70 text-rose-800 dark:text-rose-200'
                : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-200'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {authError ? (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <p>{authError || authNotice}</p>
                {user && !user.emailVerified && (
                  <button
                    type="button"
                    onClick={() => void resendVerificationEmail()}
                    className="font-semibold underline text-xs"
                  >
                    Resend verification email
                  </button>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={clearAuthError}
              className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10"
              aria-label="Dismiss message"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main page content */}
      <main id="ps-main-content" className="relative z-10 flex-1 ps-animate-in pb-16">
        {state.language !== 'en' && translationWarning && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300/80 dark:border-amber-700/70 bg-amber-50/90 dark:bg-amber-950/40 px-4 py-2.5 text-xs text-amber-900 dark:text-amber-200"
            >
              <span className="flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{t.translationUnavailable}</span>
              </span>
              {!user && (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="font-bold underline hover:opacity-80 shrink-0"
                >
                  {t.signIn}
                </button>
              )}
            </div>
          </div>
        )}
        {children}
      </main>

      {/* Polished footer */}
      <footer className="relative z-10 mt-20 border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-200 dark:border-slate-800">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => triggerIconPortal('crest', 'PocketSaathi', 'portalOpen')}
                  className="cursor-pointer rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-400"
                  aria-label="Open PocketSaathi 4D emblem"
                >
                  <Icon4D variant="crest" size={40} orbit={false} soundOnHover />
                </button>
                <p className="font-brand text-lg font-extrabold text-slate-900 dark:text-slate-50">
                  PocketSaathi 2.0
                </p>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
                {t.brandTagline} Built for students, families, first-time banking users, rural savers, and small business owners.
              </p>
              <div className="flex items-start gap-2 pt-1 text-xs text-slate-500 dark:text-slate-400 max-w-md">
                <ShieldCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{t.footerNotice}</span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {t.quickLinksTitle}
              </p>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <Link to="/learn" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                    {t.viewAllModules}
                  </Link>
                </li>
                <li>
                  <Link to="/assessment" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                    {t.navTakeAssessment}
                  </Link>
                </li>
                <li>
                  <Link to="/quizzes" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                    {t.navQuizzes}
                  </Link>
                </li>
                <li>
                  <Link to="/calculators" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                    {t.navCalculators}
                  </Link>
                </li>
                <li>
                  <Link to="/expenses" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                    {t.navExpenses}
                  </Link>
                </li>
                <li>
                  <Link to="/analytics" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                    {t.navAnalytics}
                  </Link>
                </li>
                <li>
                  <Link to="/simulator" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                    {t.simTitle}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setChatOpen(true)}
                    className="hover:text-emerald-700 dark:hover:text-emerald-400"
                  >
                    {t.openAiAssistant}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {t.officialPortalsTitle}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-slate-600 dark:text-slate-400">
                {OFFICIAL_PORTALS.map((portal) => (
                  <li key={portal.url}>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-emerald-700 dark:hover:text-emerald-400"
                    >
                      <span>{portal.label}</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <p>© {new Date().getFullYear()} PocketSaathi 2.0 · Educational financial literacy platform.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
              <Link to="/profile" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                {t.navProfile}
              </Link>
              <Link to="/settings" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                {t.navSettings}
              </Link>
              <Link to="/support" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                {t.navSupport}
              </Link>
              <Link to="/legal/privacy" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                {t.privacyPolicy}
              </Link>
              <Link to="/legal/terms" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                {t.termsConditions}
              </Link>
              <Link to="/legal/disclaimer" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                {t.financialDisclaimer}
              </Link>
              <Link to="/admin" className="hover:text-emerald-700 dark:hover:text-emerald-400">
                {t.navAdmin}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <SearchModal />
      <AiAssistantDrawer />
      <AuthModal />
      <IconPortalOverlay />
      <CelebrationBurst active={Boolean(achievementToast)} />
      {achievementToast && (
        <div
          role="status"
          className="fixed bottom-24 left-4 sm:bottom-6 sm:left-6 z-40 max-w-xs bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 rounded-2xl shadow-2xl p-4 flex items-start gap-3 ps-pop-in"
        >
          <span className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Badge Unlocked!
            </p>
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white mt-0.5">
              {achievementToast.title}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
              {achievementToast.description}
            </p>
          </div>
          <button
            type="button"
            onClick={dismissAchievementToast}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5"
            aria-label="Dismiss achievement notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
