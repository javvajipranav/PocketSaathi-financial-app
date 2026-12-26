import { Component, lazy, Suspense, useEffect, type ErrorInfo, type ReactNode } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LearnHubPage } from './pages/LearnHubPage';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { FeatureDetailPage } from './pages/FeatureDetailPage';
import { AssessmentPage } from './pages/AssessmentPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { AskPage } from './pages/AskPage';
import { DashboardPage } from './pages/DashboardPage';
import { SupportPage } from './pages/SupportPage';
import { LegalPage } from './pages/LegalPage';
import { AdminPage } from './pages/AdminPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';

const LabsHubPage = lazy(() => import('./pages/LabsHubPage').then((m) => ({ default: m.LabsHubPage })));
const FinancialGamesPage = lazy(() => import('./pages/FinancialGamesPage').then((m) => ({ default: m.FinancialGamesPage })));
const FinancialCityPage = lazy(() => import('./pages/FinancialCityPage').then((m) => ({ default: m.FinancialCityPage })));
const ScamDetectivePage = lazy(() => import('./pages/ScamDetectivePage').then((m) => ({ default: m.ScamDetectivePage })));
const ChallengeArenaPage = lazy(() => import('./pages/ChallengeArenaPage').then((m) => ({ default: m.ChallengeArenaPage })));
const BudgetLabPage = lazy(() => import('./pages/BudgetLabPage').then((m) => ({ default: m.BudgetLabPage })));
const InvestmentPlaygroundPage = lazy(() => import('./pages/InvestmentPlaygroundPage').then((m) => ({ default: m.InvestmentPlaygroundPage })));
const FutureLifePlannerPage = lazy(() => import('./pages/FutureLifePlannerPage').then((m) => ({ default: m.FutureLifePlannerPage })));
const AiMentorPage = lazy(() => import('./pages/AiMentorPage').then((m) => ({ default: m.AiMentorPage })));
const MonthlyReportPage = lazy(() => import('./pages/MonthlyReportPage').then((m) => ({ default: m.MonthlyReportPage })));
const CertificatesPage = lazy(() => import('./pages/CertificatesPage').then((m) => ({ default: m.CertificatesPage })));
const LeaderboardPage = lazy(() => import('./pages/LeaderboardPage').then((m) => ({ default: m.LeaderboardPage })));
const ExpenseTrackerPage = lazy(() => import('./pages/ExpenseTrackerPage').then((m) => ({ default: m.ExpenseTrackerPage })));
const FinancialAnalyticsPage = lazy(() => import('./pages/FinancialAnalyticsPage').then((m) => ({ default: m.FinancialAnalyticsPage })));

function RouteFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center p-8">
      <div className="flex items-center gap-3 text-sm font-semibold text-slate-500 dark:text-slate-400">
        <span className="w-4 h-4 rounded-full border-2 border-emerald-600 border-t-transparent animate-spin" />
        Loading experience...
      </div>
    </div>
  );
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('AppErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
          <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
              Something went wrong
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg"
            >
              Reload PocketSaathi
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AppProvider>
        <HashRouter>
          <ScrollToTop />
          <Layout>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/learn" element={<LearnHubPage />} />
                <Route path="/modules/:moduleId" element={<ModuleDetailPage />} />
                <Route path="/feature/:featureId" element={<FeatureDetailPage />} />
                <Route path="/assessment" element={<AssessmentPage />} />
                <Route path="/quizzes" element={<QuizzesPage />} />
                <Route path="/calculators" element={<CalculatorsPage />} />
                <Route path="/calculators/:calcId" element={<CalculatorsPage />} />
                <Route path="/simulator" element={<SimulatorPage />} />
                <Route path="/labs" element={<LabsHubPage />} />
                <Route path="/games" element={<FinancialGamesPage />} />
                <Route path="/city" element={<FinancialCityPage />} />
                <Route path="/scam-detective" element={<ScamDetectivePage />} />
                <Route path="/arena" element={<ChallengeArenaPage />} />
                <Route path="/budget-lab" element={<BudgetLabPage />} />
                <Route path="/expenses" element={<ExpenseTrackerPage />} />
                <Route path="/analytics" element={<FinancialAnalyticsPage />} />
                <Route path="/playground" element={<InvestmentPlaygroundPage />} />
                <Route path="/planner" element={<FutureLifePlannerPage />} />
                <Route path="/mentor" element={<AiMentorPage />} />
                <Route path="/report" element={<MonthlyReportPage />} />
                <Route path="/certificates" element={<CertificatesPage />} />
                <Route path="/leaderboard" element={<LeaderboardPage />} />
                <Route path="/ask" element={<AskPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="/legal" element={<LegalPage />} />
                <Route path="/legal/:docType" element={<LegalPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </Layout>
        </HashRouter>
      </AppProvider>
    </AppErrorBoundary>
  );
}
