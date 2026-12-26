import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ShieldCheck,
  Lock,
  LogIn,
  BookOpen,
  HelpCircle,
  MessageSquare,
  BarChart3,
  Trophy,
  Plus,
  Trash2,
  RefreshCw,
  CheckCircle2,
  Eye,
  EyeOff,
  Search,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MODULES } from '../data/modules';
import { FEATURES } from '../data/features';
import { QUIZ_PACKS } from '../data/quizzes';
import { ASSESSMENT_QUESTIONS } from '../data/assessment';
import { FAQ_ITEMS } from '../data/faq';
import {
  deleteAdminCloudFeedback,
  fetchAdminCloudFeedback,
  saveAdminContentSettings,
  updateAdminCloudFeedbackStatus,
} from '../lib/firestoreSync';
import type { CustomFaqEntry, FeedbackItem } from '../types';

type AdminTab = 'overview' | 'curriculum' | 'quizzes' | 'faqs' | 'feedback';

interface AdminOverviewData {
  adminEmail: string;
  curriculum: {
    modules: number;
    lessons: number;
    quizzes: number;
    assessmentQuestions: number;
    calculators: number;
    builtInFaqs: number;
  };
  ai: {
    configured: boolean;
    verified: boolean;
    model: string;
    cacheEntries: number;
    lastVerifiedAt: string | null;
  };
  serverFeedback: {
    total: number;
    unread: number;
    storageNote: string;
  };
}

interface ServerFeedbackItem {
  id: string;
  category: 'feedback' | 'bug' | 'suggestion' | 'contact';
  name: string;
  userEmail?: string;
  subject: string;
  message: string;
  status: 'new' | 'reviewed' | 'resolved';
  createdAt: string;
}

export function AdminPage() {
  const { user, signInWithGoogle, contentSettings, refreshContentSettings } = useApp();
  const [tab, setTab] = useState<AdminTab>('overview');
  const [verifying, setVerifying] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [overview, setOverview] = useState<AdminOverviewData | null>(null);

  // Curriculum tab
  const [modSearch, setModSearch] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState<string | null>(null);

  // Quizzes tab
  const [quizQuery, setQuizQuery] = useState('');
  const [selectedQuizModule, setSelectedQuizModule] = useState('all');

  // FAQ manager tab
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [faqCategory, setFaqCategory] = useState('General');
  const [faqMsg, setFaqMsg] = useState<string | null>(null);

  // Feedback inbox tab
  const [cloudFeedback, setCloudFeedback] = useState<FeedbackItem[]>([]);
  const [serverFeedback, setServerFeedback] = useState<ServerFeedbackItem[]>([]);
  const [fbLoading, setFbLoading] = useState(false);

  const loadProtectedData = useCallback(async () => {
    if (!user) {
      setAuthorized(false);
      setOverview(null);
      setAuthError(null);
      return;
    }

    setVerifying(true);
    setAuthError(null);
    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${idToken}` },
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setAuthorized(false);
        setOverview(null);
        setAuthError(
          body.message ||
            (res.status === 403
              ? 'This Google account is not authorized to open the Admin Dashboard.'
              : 'Please sign in with a verified Google administrator account.')
        );
        return;
      }
      const data = (await res.json()) as AdminOverviewData;
      setOverview(data);
      setAuthorized(true);
    } catch {
      setAuthorized(false);
      setAuthError('Could not reach the server to verify admin authorization.');
    } finally {
      setVerifying(false);
    }
  }, [user]);

  useEffect(() => {
    void loadProtectedData();
  }, [loadProtectedData]);

  const loadFeedbackInbox = useCallback(async () => {
    if (!user || !authorized) return;
    setFbLoading(true);
    try {
      const idToken = await user.getIdToken();
      const [srvRes, cloudList] = await Promise.all([
        fetch('/api/admin/feedback', { headers: { Authorization: `Bearer ${idToken}` } }),
        fetchAdminCloudFeedback().catch(() => [] as FeedbackItem[]),
      ]);
      if (srvRes.ok) {
        const json = (await srvRes.json()) as { items?: ServerFeedbackItem[] };
        setServerFeedback(json.items ?? []);
      }
      setCloudFeedback(cloudList);
    } finally {
      setFbLoading(false);
    }
  }, [user, authorized]);

  useEffect(() => {
    if (authorized && tab === 'feedback') {
      void loadFeedbackInbox();
    }
  }, [authorized, tab, loadFeedbackInbox]);

  const toggleModulePublished = async (moduleId: string) => {
    if (!user) return;
    const current = contentSettings.unpublishedModuleIds ?? [];
    const next = current.includes(moduleId)
      ? current.filter((id) => id !== moduleId)
      : [...current, moduleId];

    setSavingSettings(true);
    setSettingsMsg(null);
    try {
      await saveAdminContentSettings({
        ...contentSettings,
        unpublishedModuleIds: next,
      });
      await refreshContentSettings();
      setSettingsMsg('Module publish visibility updated in cloud.');
    } catch {
      setSettingsMsg('Failed to update module visibility.');
    } finally {
      setSavingSettings(false);
    }
  };

  const toggleLessonPublished = async (lessonId: string) => {
    if (!user) return;
    const current = contentSettings.unpublishedLessonIds ?? [];
    const next = current.includes(lessonId)
      ? current.filter((id) => id !== lessonId)
      : [...current, lessonId];

    setSavingSettings(true);
    setSettingsMsg(null);
    try {
      await saveAdminContentSettings({
        ...contentSettings,
        unpublishedLessonIds: next,
      });
      await refreshContentSettings();
      setSettingsMsg('Lesson publish visibility updated in cloud.');
    } catch {
      setSettingsMsg('Failed to update lesson visibility.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleAddCustomFaq = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const q = faqQuestion.trim();
    const a = faqAnswer.trim();
    if (q.length < 5 || a.length < 10) {
      setFaqMsg('Please enter a clear question and answer.');
      return;
    }

    const newEntry: CustomFaqEntry = {
      id: `cfaq-${Date.now()}`,
      question: q,
      answer: a,
      category: faqCategory.trim() || 'General',
    };

    setSavingSettings(true);
    setFaqMsg(null);
    try {
      await saveAdminContentSettings({
        ...contentSettings,
        customFaqs: [newEntry, ...(contentSettings.customFaqs ?? [])],
      });
      await refreshContentSettings();
      setFaqQuestion('');
      setFaqAnswer('');
      setFaqMsg('Custom FAQ published and live on the Ask FAQ page and Search.');
    } catch {
      setFaqMsg('Failed to save custom FAQ.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleDeleteCustomFaq = async (id: string) => {
    if (!user) return;
    setSavingSettings(true);
    setFaqMsg(null);
    try {
      await saveAdminContentSettings({
        ...contentSettings,
        customFaqs: (contentSettings.customFaqs ?? []).filter((f) => f.id !== id),
      });
      await refreshContentSettings();
      setFaqMsg('Custom FAQ deleted.');
    } catch {
      setFaqMsg('Failed to delete custom FAQ.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleCloudStatus = async (id: string, status: FeedbackItem['status']) => {
    await updateAdminCloudFeedbackStatus(id, status);
    await loadFeedbackInbox();
  };

  const handleCloudDelete = async (id: string) => {
    await deleteAdminCloudFeedback(id);
    await loadFeedbackInbox();
  };

  const handleServerStatus = async (id: string, status: ServerFeedbackItem['status']) => {
    if (!user) return;
    const idToken = await user.getIdToken();
    await fetch(`/api/admin/feedback/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({ status }),
    });
    await loadFeedbackInbox();
  };

  const handleServerDelete = async (id: string) => {
    if (!user) return;
    const idToken = await user.getIdToken();
    await fetch(`/api/admin/feedback/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${idToken}` },
    });
    await loadFeedbackInbox();
  };

  const filteredQuestions = useMemo(() => {
    const q = quizQuery.trim().toLowerCase();
    return ASSESSMENT_QUESTIONS.filter((item) => {
      if (selectedQuizModule !== 'all' && item.moduleId !== selectedQuizModule) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        (item.scenario ?? '').toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q)
      );
    });
  }, [quizQuery, selectedQuizModule]);

  const filteredLessons = useMemo(() => {
    const q = modSearch.trim().toLowerCase();
    if (!q) return FEATURES;
    return FEATURES.filter(
      (f) =>
        f.title.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        String(f.number) === q
    );
  }, [modSearch]);

  // Locked gate screen
  if (!user || verifying || !authorized) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 sm:py-24">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-5 shadow-sm">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <Lock className="w-7 h-7 text-slate-700 dark:text-slate-300" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50">
              Admin Access Restricted
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {verifying
                ? 'Verifying your Google account with the PocketSaathi server...'
                : authError ||
                  'This management console is protected by server-side administrator verification. Sign in with the authorized Google account to continue.'}
            </p>
          </div>
          {!user ? (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Sign in with Google
            </button>
          ) : !verifying ? (
            <div className="space-y-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Signed in as <strong>{user.email}</strong>
              </p>
              <button
                type="button"
                onClick={() => void loadProtectedData()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retry verification
              </button>
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  const tabs: { key: AdminTab; label: string; icon: typeof BarChart3 }[] = [
    { key: 'overview', label: 'Overview', icon: BarChart3 },
    { key: 'curriculum', label: 'Modules & Lessons', icon: BookOpen },
    { key: 'quizzes', label: 'Quizzes & Questions', icon: Trophy },
    { key: 'faqs', label: 'FAQ Manager', icon: HelpCircle },
    { key: 'feedback', label: 'Feedback Inbox', icon: MessageSquare },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" />
            Server-Verified Administrator · {overview?.adminEmail}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50">
            PocketSaathi Admin Console
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Manage curriculum visibility, custom FAQs, quiz catalog, and learner feedback.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            void loadProtectedData();
            void refreshContentSettings();
            if (tab === 'feedback') void loadFeedbackInbox();
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh Data
        </button>
      </header>

      {/* Tabs */}
      <nav className="flex flex-wrap gap-2" aria-label="Admin sections">
        {tabs.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                tab === item.key
                  ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* TAB 1: OVERVIEW */}
      {tab === 'overview' && overview && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
              <p className="text-xs text-slate-500 dark:text-slate-400">Modules &amp; Lessons</p>
              <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 mt-1 tabular-nums">
                {overview.curriculum.modules} / {overview.curriculum.lessons}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {contentSettings.unpublishedModuleIds.length} hidden module(s) ·{' '}
                {contentSettings.unpublishedLessonIds.length} hidden lesson(s)
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
              <p className="text-xs text-slate-500 dark:text-slate-400">Quizzes &amp; Assessment</p>
              <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 mt-1 tabular-nums">
                {overview.curriculum.quizzes} / {overview.curriculum.assessmentQuestions} Qs
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {overview.curriculum.calculators} interactive calculators
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
              <p className="text-xs text-slate-500 dark:text-slate-400">FAQ Library</p>
              <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 mt-1 tabular-nums">
                {overview.curriculum.builtInFaqs + (contentSettings.customFaqs?.length ?? 0)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {contentSettings.customFaqs?.length ?? 0} admin-added custom FAQ(s)
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
              <p className="text-xs text-slate-500 dark:text-slate-400">Server Guest Feedback</p>
              <p className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 mt-1 tabular-nums">
                {overview.serverFeedback.total}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {overview.serverFeedback.unread} unread in current server session
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
              AI Service &amp; Platform Notes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700 dark:text-slate-300">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
                <p className="font-semibold">Gemini Backend Integration</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Key configured: <strong>{overview.ai.configured ? 'Yes' : 'No'}</strong> · Verified this session:{' '}
                  <strong>{overview.ai.verified ? 'Yes' : 'Not yet'}</strong> · Model: {overview.ai.model} · Cache entries: {overview.ai.cacheEntries}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-1">
                <p className="font-semibold">Honest Analytics Scope</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {overview.serverFeedback.storageNote} Global account listing is unavailable on Starter Tier Firebase projects without IAM credentials, so no fake user totals are shown.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MODULES & LESSONS */}
      {tab === 'curriculum' && (
        <div className="space-y-6">
          {settingsMsg && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{settingsMsg}</span>
            </div>
          )}

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
              Module Publish Controls ({MODULES.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {MODULES.map((mod) => {
                const isHidden = contentSettings.unpublishedModuleIds.includes(mod.id);
                return (
                  <div
                    key={mod.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {mod.number}. {mod.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {mod.featureCount} lessons · {isHidden ? 'Hidden from learners' : 'Published'}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={savingSettings}
                      onClick={() => void toggleModulePublished(mod.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors shrink-0 ${
                        isHidden
                          ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                      }`}
                    >
                      {isHidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {isHidden ? 'Hidden' : 'Published'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                Lesson Publish Controls ({filteredLessons.length} / {FEATURES.length})
              </h2>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={modSearch}
                  onChange={(e) => setModSearch(e.target.value)}
                  placeholder="Search lesson title or #..."
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                />
              </div>
            </div>
            <div className="max-h-[420px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {filteredLessons.map((feat) => {
                const isHidden = contentSettings.unpublishedLessonIds.includes(feat.id);
                return (
                  <div key={feat.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        #{feat.number} {feat.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {feat.category} · {feat.level}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={savingSettings}
                      onClick={() => void toggleLessonPublished(feat.id)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md border shrink-0 ${
                        isHidden
                          ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {isHidden ? 'Hidden' : 'Published'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: QUIZZES & QUESTIONS */}
      {tab === 'quizzes' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUIZ_PACKS.map((pack) => (
              <div
                key={pack.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1.5"
              >
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {pack.level} · {pack.durationMinutes} min · {pack.questions.length} Qs
                </p>
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  {pack.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {pack.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                Assessment Question Bank ({filteredQuestions.length} / {ASSESSMENT_QUESTIONS.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                <select
                  value={selectedQuizModule}
                  onChange={(e) => setSelectedQuizModule(e.target.value)}
                  className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                >
                  <option value="all">All modules</option>
                  {MODULES.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.number}. {m.shortTitle}
                    </option>
                  ))}
                </select>
                <input
                  value={quizQuery}
                  onChange={(e) => setQuizQuery(e.target.value)}
                  placeholder="Search questions..."
                  className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                />
              </div>
            </div>
            <div className="max-h-[460px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {filteredQuestions.map((q) => (
                <div key={q.id} className="py-3.5 space-y-1">
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {q.id} · {q.moduleId} · {q.level}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {q.question}
                  </p>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400">
                    Correct: {q.options[q.correctIndex]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: FAQ MANAGER */}
      {tab === 'faqs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={(e) => void handleAddCustomFaq(e)}
            className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 h-fit"
          >
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 inline-flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              Add Custom FAQ
            </h2>
            {faqMsg && (
              <p className="text-xs p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800/60">
                {faqMsg}
              </p>
            )}
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Category</span>
              <input
                value={faqCategory}
                onChange={(e) => setFaqCategory(e.target.value)}
                placeholder="e.g., Digital Payments"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Question</span>
              <input
                required
                value={faqQuestion}
                onChange={(e) => setFaqQuestion(e.target.value)}
                placeholder="Clear learner question..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Answer</span>
              <textarea
                required
                rows={4}
                value={faqAnswer}
                onChange={(e) => setFaqAnswer(e.target.value)}
                placeholder="Plain-language explanation with Indian context..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              />
            </label>
            <button
              type="submit"
              disabled={savingSettings}
              className="w-full py-2.5 text-sm font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white disabled:opacity-50"
            >
              Publish Custom FAQ
            </button>
          </form>

          <div className="lg:col-span-7 space-y-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                Custom Published FAQs ({contentSettings.customFaqs?.length ?? 0})
              </h2>
              {(!contentSettings.customFaqs || contentSettings.customFaqs.length === 0) ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No custom FAQs added yet. Use the form on the left to publish one live.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {contentSettings.customFaqs.map((item) => (
                    <div key={item.id} className="py-3.5 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.category}</p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {item.question}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDeleteCustomFaq(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 shrink-0"
                        aria-label="Delete custom FAQ"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-2">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                Built-In Verified FAQs ({FAQ_ITEMS.length})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Shipped in source control and always available offline even without cloud connectivity.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: FEEDBACK INBOX */}
      {tab === 'feedback' && (
        <div className="space-y-6">
          {fbLoading && (
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading feedback inbox...</p>
          )}

          {/* Cloud Firestore feedback */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
              Persistent Cloud Feedback ({cloudFeedback.length})
            </h2>
            {cloudFeedback.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No signed-in feedback submissions stored in Firestore yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {cloudFeedback.map((item) => (
                  <div key={item.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.category.toUpperCase()} · {item.name || 'Verified learner'} ·{' '}
                        {new Date(item.date).toLocaleString()}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.subject}
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                        {item.message}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          void handleCloudStatus(item.id, e.target.value as FeedbackItem['status'])
                        }
                        className="px-2.5 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="resolved">Resolved</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => void handleCloudDelete(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600"
                        aria-label="Delete feedback"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Server in-memory guest feedback */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                Server Session Guest Feedback ({serverFeedback.length})
              </h2>
              <span className="inline-flex items-center gap-1 text-[11px] text-amber-700 dark:text-amber-400">
                <AlertCircle className="w-3.5 h-3.5" />
                Resets when server restarts
              </span>
            </div>
            {serverFeedback.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No guest feedback received in this server session.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {serverFeedback.map((item) => (
                  <div key={item.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.category.toUpperCase()} · {item.name}
                        {item.userEmail ? ` (${item.userEmail})` : ''} ·{' '}
                        {new Date(item.createdAt).toLocaleString()}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.subject}
                      </p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                        {item.message}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          void handleServerStatus(item.id, e.target.value as ServerFeedbackItem['status'])
                        }
                        className="px-2.5 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="resolved">Resolved</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => void handleServerDelete(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600"
                        aria-label="Delete server feedback"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
