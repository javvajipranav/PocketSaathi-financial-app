import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import type {
  AppState,
  ArenaResult,
  AssessmentResult,
  BudgetSnapshot,
  ContentSettings,
  FontScale,
  JourneyConfig,
  Language,
  LifeGoalItem,
  OnboardingDraft,
  OnboardingProfile,
  QuizAttempt,
  SavedCalculation,
  SimulatorRun,
  Theme,
} from '../types';
import { I18N, type Translations } from '../data/i18n';
import { computeBadges } from '../utils/badges';
import { setGlobalSoundEnabled, setGlobalSfxEnabled, playSound, unlockAudioOnGesture } from '../utils/sound';
import { setGlobalVoiceEnabled } from '../utils/voice';
import { applyAuthPersistence, auth, formatFirebaseAuthError, googleProvider, testConnection } from '../lib/firebase';
import { mountDomTranslator } from '../lib/domTranslator';
import {
  clearCloudChatMessages,
  deleteCloudUserData,
  ensureCloudUserProfile,
  fetchCloudChatMessages,
  fetchCloudLessonNotes,
  fetchCloudQuizAttempts,
  fetchCloudSimulatorRuns,
  fetchContentSettings,
  fetchLatestCloudAssessment,
  saveCloudAssessment,
  saveCloudChatMessage,
  saveCloudLessonNote,
  saveCloudQuizAttempt,
  saveCloudSimulatorRun,
  updateCloudUserProgress,
} from '../lib/firestoreSync';

const STORAGE_KEY = 'pocketsaathi_v2_state';
const CHAT_STORAGE_KEY = 'pocketsaathi_v2_chat_history';
const STAY_LOGGED_IN_KEY = 'pocketsaathi_v2_stay_logged_in';

function loadStayLoggedIn(): boolean {
  try {
    return localStorage.getItem(STAY_LOGGED_IN_KEY) === 'true';
  } catch {
    return false;
  }
}

export interface ChatSourceLink {
  label: string;
  url: string;
  authority?: string;
}

export interface ChatRelatedLesson {
  id: string;
  number: number;
  title: string;
}

export interface LocalChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  model?: string;
  cached?: boolean;
  sources?: ChatSourceLink[];
  relatedLessons?: ChatRelatedLesson[];
}

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayISO(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function computeNextStreak(prevDate: string, prevStreak: number): {
  streakCount: number;
  lastActiveDate: string;
} {
  const today = getTodayISO();
  if (prevDate === today) {
    return { streakCount: Math.max(1, prevStreak), lastActiveDate: today };
  }
  if (prevDate === getYesterdayISO()) {
    return { streakCount: Math.max(1, prevStreak) + 1, lastActiveDate: today };
  }
  return { streakCount: 1, lastActiveDate: today };
}

const DEFAULT_STATE: AppState = {
  theme: 'light',
  language: 'en',
  soundEnabled: true,
  sfxEnabled: true,
  voiceEnabled: true,
  fontScale: 'normal',
  reducedMotion: false,
  highContrast: false,
  leaderboardOptIn: false,
  userName: '',
  hasCompletedWelcome: false,
  onboardingProfile: null,
  onboardingDraft: null,
  journeyConfig: null,
  streakCount: 0,
  lastActiveDate: '',
  activeDates: [],
  lastVisitedFeatureId: null,
  recentFeatureIds: [],
  completedFeatures: [],
  bookmarkedFeatures: [],
  lessonNotes: {},
  assessmentResult: null,
  assessmentHistory: [],
  quizAttempts: [],
  simulatorRuns: [],
  savedCalculations: [],
  cityVisited: [],
  scamCompleted: [],
  arenaResults: [],
  budgetSnapshots: [],
  plannerGoals: [],
  gameScores: {},
};

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const prefersDark =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      return { ...DEFAULT_STATE, theme: prefersDark ? 'dark' : 'light' };
    }
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const today = getTodayISO();
    const hasHistory =
      (Array.isArray(parsed.completedFeatures) && parsed.completedFeatures.length > 0) ||
      Boolean(parsed.assessmentResult);
    const hasCompletedWelcome =
      typeof parsed.hasCompletedWelcome === 'boolean'
        ? parsed.hasCompletedWelcome
        : Boolean(parsed.userName?.trim()) || hasHistory;
    const prevDates = Array.isArray(parsed.activeDates)
      ? parsed.activeDates.filter((d): d is string => typeof d === 'string')
      : [];
    const mergedDates =
      hasCompletedWelcome && !prevDates.includes(today)
        ? [...prevDates, today].slice(-60)
        : prevDates.slice(-60);
    const nextStreak = hasCompletedWelcome
      ? computeNextStreak(parsed.lastActiveDate ?? '', parsed.streakCount ?? 0)
      : { streakCount: parsed.streakCount ?? 0, lastActiveDate: parsed.lastActiveDate ?? '' };

    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      language:
        parsed.language === 'hi' || parsed.language === 'ta' || parsed.language === 'te'
          ? parsed.language
          : 'en',
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      sfxEnabled: typeof parsed.sfxEnabled === 'boolean' ? parsed.sfxEnabled : true,
      voiceEnabled: typeof parsed.voiceEnabled === 'boolean' ? parsed.voiceEnabled : true,
      fontScale:
        parsed.fontScale === 'large' || parsed.fontScale === 'xl' ? parsed.fontScale : 'normal',
      reducedMotion: Boolean(parsed.reducedMotion),
      highContrast: Boolean(parsed.highContrast),
      leaderboardOptIn: Boolean(parsed.leaderboardOptIn),
      userName: typeof parsed.userName === 'string' ? parsed.userName.slice(0, 40) : '',
      hasCompletedWelcome,
      onboardingProfile:
        parsed.onboardingProfile && typeof parsed.onboardingProfile === 'object'
          ? (parsed.onboardingProfile as OnboardingProfile)
          : null,
      onboardingDraft:
        parsed.onboardingDraft && typeof parsed.onboardingDraft === 'object'
          ? (parsed.onboardingDraft as OnboardingDraft)
          : null,
      journeyConfig:
        parsed.journeyConfig && typeof parsed.journeyConfig === 'object'
          ? (parsed.journeyConfig as JourneyConfig)
          : null,
      streakCount: nextStreak.streakCount,
      lastActiveDate: nextStreak.lastActiveDate,
      activeDates: mergedDates,
      lastVisitedFeatureId:
        typeof parsed.lastVisitedFeatureId === 'string' ? parsed.lastVisitedFeatureId : null,
      recentFeatureIds: Array.isArray(parsed.recentFeatureIds)
        ? parsed.recentFeatureIds.filter((id): id is string => typeof id === 'string').slice(0, 12)
        : [],
      completedFeatures: Array.isArray(parsed.completedFeatures) ? parsed.completedFeatures : [],
      bookmarkedFeatures: Array.isArray(parsed.bookmarkedFeatures) ? parsed.bookmarkedFeatures : [],
      assessmentResult: parsed.assessmentResult ?? null,
      assessmentHistory: Array.isArray(parsed.assessmentHistory)
        ? parsed.assessmentHistory
        : parsed.assessmentResult
          ? [parsed.assessmentResult]
          : [],
      lessonNotes:
        parsed.lessonNotes && typeof parsed.lessonNotes === 'object'
          ? (parsed.lessonNotes as Record<string, string>)
          : {},
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      simulatorRuns: Array.isArray(parsed.simulatorRuns) ? parsed.simulatorRuns : [],
      savedCalculations: Array.isArray(parsed.savedCalculations) ? parsed.savedCalculations : [],
      cityVisited: Array.isArray(parsed.cityVisited) ? parsed.cityVisited : [],
      scamCompleted: Array.isArray(parsed.scamCompleted) ? parsed.scamCompleted : [],
      arenaResults: Array.isArray(parsed.arenaResults) ? parsed.arenaResults : [],
      budgetSnapshots: Array.isArray(parsed.budgetSnapshots) ? parsed.budgetSnapshots : [],
      plannerGoals: Array.isArray(parsed.plannerGoals) ? parsed.plannerGoals : [],
      gameScores:
        parsed.gameScores && typeof parsed.gameScores === 'object'
          ? (parsed.gameScores as AppState['gameScores'])
          : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function loadInitialChat(): LocalChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (m): m is LocalChatMessage =>
          m &&
          typeof m.id === 'string' &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.text === 'string' &&
          typeof m.timestamp === 'string'
      )
      .slice(-50);
  } catch {
    return [];
  }
}

interface AchievementToast {
  id: string;
  title: string;
  description: string;
}

interface AppContextValue {
  state: AppState;
  displayName: string;
  t: Translations;
  user: User | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  authNotice: string | null;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  stayLoggedIn: boolean;
  setStayLoggedIn: (stay: boolean) => void;
  sessionUnlocked: boolean;
  clearAuthError: () => void;
  syncingCloud: boolean;
  signInWithGoogle: () => Promise<boolean>;
  signInWithEmail: (email: string, password: string) => Promise<boolean>;
  registerWithEmail: (name: string, email: string, password: string) => Promise<boolean>;
  sendPasswordReset: (email: string) => Promise<boolean>;
  resendVerificationEmail: () => Promise<boolean>;
  signOutUser: () => Promise<void>;
  completeWelcome: (name: string) => void;
  saveOnboardingDraft: (draft: OnboardingDraft | null) => void;
  completeOnboarding: (name: string, language: Language, profile: OnboardingProfile) => void;
  restartOnboarding: () => void;
  setUserName: (name: string) => void;
  setJourneyConfig: (config: JourneyConfig) => void;
  markFeatureVisited: (featureId: string) => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setSoundEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  setSfxEnabled: (enabled: boolean) => void;
  setVoiceEnabled: (enabled: boolean) => void;
  recordGameResult: (gameId: string, score: number, level: number) => void;
  setFontScale: (scale: FontScale) => void;
  setReducedMotion: (reduced: boolean) => void;
  setHighContrast: (enabled: boolean) => void;
  setLeaderboardOptIn: (optIn: boolean) => void;
  setLanguage: (lang: Language) => void;
  toggleCompleteFeature: (featureId: string) => void;
  toggleBookmarkFeature: (featureId: string) => void;
  saveLessonNote: (featureId: string, text: string) => void;
  saveAssessmentResult: (result: AssessmentResult) => void;
  addQuizAttempt: (attempt: QuizAttempt) => void;
  addSimulatorRun: (run: SimulatorRun) => void;
  saveCalculation: (calc: SavedCalculation) => void;
  deleteSavedCalculation: (id: string) => void;
  markCityBuilding: (buildingId: string) => void;
  completeScamCase: (caseId: string) => void;
  addArenaResult: (result: ArenaResult) => void;
  saveBudgetSnapshot: (snap: BudgetSnapshot) => void;
  deleteBudgetSnapshot: (id: string) => void;
  savePlannerGoal: (goal: LifeGoalItem) => void;
  deletePlannerGoal: (id: string) => void;
  achievementToast: AchievementToast | null;
  dismissAchievementToast: () => void;
  resetAllData: () => Promise<void>;
  contentSettings: ContentSettings;
  refreshContentSettings: () => Promise<void>;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  chatSeedPrompt: string | null;
  openChatWithPrompt: (prompt: string) => void;
  clearChatSeedPrompt: () => void;
  chatMessages: LocalChatMessage[];
  appendChatMessages: (messages: LocalChatMessage[]) => void;
  clearChatHistory: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadInitialState());
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [stayLoggedIn, setStayLoggedInState] = useState<boolean>(() => loadStayLoggedIn());
  // Always show the Title + Login screen on every fresh open unless "Stay logged in" is enabled
  const [sessionUnlocked, setSessionUnlocked] = useState<boolean>(() => loadStayLoggedIn());
  const [syncingCloud, setSyncingCloud] = useState(false);

  const setStayLoggedIn = useCallback((stay: boolean) => {
    setStayLoggedInState(stay);
    try {
      localStorage.setItem(STAY_LOGGED_IN_KEY, stay ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
    void applyAuthPersistence(stay);
  }, []);
  const [achievementToast, setAchievementToast] = useState<AchievementToast | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatSeedPrompt, setChatSeedPrompt] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<LocalChatMessage[]>(() => loadInitialChat());
  const [contentSettings, setContentSettings] = useState<ContentSettings>({
    unpublishedLessonIds: [],
    unpublishedModuleIds: [],
    customFaqs: [],
  });

  const refreshContentSettings = useCallback(async () => {
    const next = await fetchContentSettings();
    setContentSettings(next);
  }, []);

  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    void testConnection();
    void refreshContentSettings();
    const unlock = () => unlockAudioOnGesture();
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [refreshContentSettings]);

  // Mount live DOM translator so every visible English text updates when language changes
  useEffect(() => {
    return mountDomTranslator(state.language);
  }, [state.language]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) return;

      // Only attempt Firestore cloud sync if email is verified (matches security rules)
      if (!nextUser.emailVerified) {
        setAuthNotice('Account signed in! Please verify your email link to enable cross-device cloud sync.');
        return;
      }

      setSyncingCloud(true);
      setAuthError(null);
      try {
        const local = stateRef.current;
        const firstName = nextUser.displayName?.split(' ')[0] ?? '';
        const profile = await ensureCloudUserProfile(nextUser.uid, nextUser.displayName, {
          language: local.language,
          completedFeatures: local.completedFeatures,
          bookmarkedFeatures: local.bookmarkedFeatures,
        });

        const [cloudChats, cloudQuizzes, cloudAssessment, cloudRuns, cloudNotes] = await Promise.all([
          fetchCloudChatMessages(nextUser.uid),
          fetchCloudQuizAttempts(nextUser.uid),
          fetchLatestCloudAssessment(nextUser.uid),
          fetchCloudSimulatorRuns(nextUser.uid),
          fetchCloudLessonNotes(nextUser.uid),
        ]);

        const today = getTodayISO();
        setState((prev) => {
          const streak = computeNextStreak(prev.lastActiveDate, prev.streakCount);

          // Merge quiz attempts by unique id (newest first) without dropping local records
          const quizMap = new Map<string, QuizAttempt>();
          for (const item of prev.quizAttempts) quizMap.set(item.id, item);
          for (const item of cloudQuizzes) quizMap.set(item.id, item);
          const mergedQuizzes = Array.from(quizMap.values())
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 50);

          // Merge simulator runs by unique id (newest first) without dropping local records
          const runMap = new Map<string, SimulatorRun>();
          for (const item of prev.simulatorRuns) runMap.set(item.id, item);
          for (const item of cloudRuns) runMap.set(item.id, item);
          const mergedRuns = Array.from(runMap.values())
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 30);

          // Merge assessments without dropping local history
          const mergedHistory = [...prev.assessmentHistory];
          if (cloudAssessment && !mergedHistory.some((a) => a.date === cloudAssessment.date)) {
            mergedHistory.unshift(cloudAssessment);
          }
          mergedHistory.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
          const latestAssessment = mergedHistory[0] ?? cloudAssessment ?? prev.assessmentResult;

          // Merge completed/bookmarked features via union
          const mergedCompleted = Array.from(
            new Set([...prev.completedFeatures, ...profile.completedFeatures])
          );
          const mergedBookmarked = Array.from(
            new Set([...prev.bookmarkedFeatures, ...profile.bookmarkedFeatures])
          );

          // Merge lesson notes (preserve local notes not in cloud)
          const mergedNotes = { ...prev.lessonNotes };
          for (const [k, v] of Object.entries(cloudNotes)) {
            if (typeof v === 'string' && v.trim()) {
              mergedNotes[k] = v;
            }
          }

          return {
            ...prev,
            hasCompletedWelcome: true,
            userName: prev.userName.trim() || firstName || profile.displayName?.split(' ')[0] || '',
            streakCount: streak.streakCount,
            lastActiveDate: streak.lastActiveDate,
            activeDates: prev.activeDates.includes(today)
              ? prev.activeDates
              : [...prev.activeDates, today].slice(-60),
            language: profile.language ?? prev.language,
            completedFeatures: mergedCompleted,
            bookmarkedFeatures: mergedBookmarked,
            lessonNotes: mergedNotes,
            quizAttempts: mergedQuizzes,
            assessmentResult: latestAssessment,
            assessmentHistory: mergedHistory.slice(0, 12),
            simulatorRuns: mergedRuns,
          };
        });

        // Merge cloud & local chat messages by id (oldest first) instead of replacing
        if (cloudChats.length > 0) {
          setChatMessages((prevChats) => {
            const chatMap = new Map<string, LocalChatMessage>();
            for (const m of prevChats) chatMap.set(m.id, m);
            for (const m of cloudChats) chatMap.set(m.id, m);
            return Array.from(chatMap.values())
              .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
              .slice(-60);
          });
        }
      } catch (err) {
        console.error('Cloud hydration issue:', err);
        setAuthError('Signed in, though cloud sync had a temporary issue. Local data remains available.');
      } finally {
        setSyncingCloud(false);
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', state.theme === 'dark');
    root.classList.toggle('ps-font-large', state.fontScale === 'large');
    root.classList.toggle('ps-font-xl', state.fontScale === 'xl');
    root.classList.toggle('ps-reduce-motion', state.reducedMotion);
    root.classList.toggle('ps-high-contrast', state.highContrast);
    document.documentElement.lang = state.language;
    setGlobalSoundEnabled(state.soundEnabled);
    setGlobalSfxEnabled(state.sfxEnabled);
    setGlobalVoiceEnabled(state.voiceEnabled);
  }, [state.theme, state.language, state.soundEnabled, state.sfxEnabled, state.voiceEnabled, state.fontScale, state.reducedMotion, state.highContrast]);

  // Detect newly unlocked badges and trigger a real celebration toast + sound
  const unlockedBadgesRef = useRef<Set<string> | null>(null);
  useEffect(() => {
    const currentUnlocked = computeBadges(state).filter((b) => b.unlocked);
    const currentIds = new Set(currentUnlocked.map((b) => b.id));
    if (unlockedBadgesRef.current === null) {
      unlockedBadgesRef.current = currentIds;
      return;
    }
    const newlyUnlocked = currentUnlocked.find((b) => !unlockedBadgesRef.current!.has(b.id));
    unlockedBadgesRef.current = currentIds;
    if (newlyUnlocked) {
      playSound('achievement');
      setAchievementToast({
        id: `${newlyUnlocked.id}-${Date.now()}`,
        title: newlyUnlocked.title,
        description: newlyUnlocked.description,
      });
    }
  }, [
    state.completedFeatures.length,
    state.quizAttempts.length,
    state.simulatorRuns.length,
    state.assessmentResult,
    state.bookmarkedFeatures.length,
    state.streakCount,
    state.lessonNotes,
    state.onboardingProfile,
  ]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(chatMessages.slice(-50)));
    } catch {
      // Ignore quota errors
    }
  }, [chatMessages]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === '/' && !isInput && !chatOpen) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [chatOpen]);

  const recordActivity = (prev: AppState): Partial<AppState> => {
    const today = getTodayISO();
    const streak = computeNextStreak(prev.lastActiveDate, prev.streakCount);
    return {
      streakCount: streak.streakCount,
      lastActiveDate: streak.lastActiveDate,
      activeDates: prev.activeDates.includes(today)
        ? prev.activeDates
        : [...prev.activeDates, today].slice(-60),
    };
  };

  const completeWelcome = useCallback((rawName: string) => {
    const clean = rawName.trim().slice(0, 40);
    setSessionUnlocked(true);
    setState((prev) => ({
      ...prev,
      userName: clean,
      hasCompletedWelcome: true,
      onboardingDraft: null,
      ...recordActivity(prev),
    }));
  }, []);

  const saveOnboardingDraft = useCallback((draft: OnboardingDraft | null) => {
    setState((prev) => ({ ...prev, onboardingDraft: draft }));
  }, []);

  const completeOnboarding = useCallback(
    (rawName: string, language: Language, profile: OnboardingProfile) => {
      const clean = rawName.trim().slice(0, 40);
      setSessionUnlocked(true);
      setState((prev) => ({
        ...prev,
        userName: clean || prev.userName || 'Learner',
        language,
        hasCompletedWelcome: true,
        onboardingProfile: profile,
        onboardingDraft: null,
        ...recordActivity(prev),
      }));
      if (user) {
        void updateCloudUserProgress(user.uid, { language }).catch(console.error);
      }
    },
    [user]
  );

  const restartOnboarding = useCallback(() => {
    setSessionUnlocked(false);
    setState((prev) => ({
      ...prev,
      hasCompletedWelcome: false,
      onboardingDraft: null,
    }));
  }, []);

  const setUserName = useCallback((rawName: string) => {
    const clean = rawName.trim().slice(0, 40);
    setState((prev) => ({ ...prev, userName: clean }));
  }, []);

  const setJourneyConfig = useCallback((journeyConfig: JourneyConfig) => {
    setState((prev) => ({
      ...prev,
      journeyConfig,
      ...recordActivity(prev),
    }));
  }, []);

  const markFeatureVisited = useCallback((featureId: string) => {
    setState((prev) => {
      const nextRecent = [featureId, ...(prev.recentFeatureIds ?? []).filter((id) => id !== featureId)].slice(0, 12);
      if (prev.lastVisitedFeatureId === featureId && prev.recentFeatureIds?.[0] === featureId) {
        return prev;
      }
      return { ...prev, lastVisitedFeatureId: featureId, recentFeatureIds: nextRecent };
    });
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
    setAuthNotice(null);
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthError(null);
    setAuthNotice(null);
    setAuthLoading(true);
    try {
      await applyAuthPersistence(loadStayLoggedIn());
      await signInWithPopup(auth, googleProvider);
      setSessionUnlocked(true);
      return true;
    } catch (err) {
      const info = formatFirebaseAuthError(err);
      if (
        info.code === 'auth/popup-closed-by-user' ||
        info.code === 'auth/cancelled-popup-request' ||
        info.code === 'auth/popup-blocked'
      ) {
        setAuthNotice(info.message);
        return false;
      }
      console.error('Google Sign-In failed:', info.code, err);
      setAuthError(info.message);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string): Promise<boolean> => {
    setAuthError(null);
    setAuthNotice(null);
    setAuthLoading(true);
    try {
      await applyAuthPersistence(loadStayLoggedIn());
      const cred = await signInWithEmailAndPassword(auth, email, password);
      setSessionUnlocked(true);
      if (!cred.user.emailVerified) {
        setAuthNotice('Signed in. Check your inbox to verify your email for cloud sync.');
      }
      return true;
    } catch (err) {
      const info = formatFirebaseAuthError(err);
      if (
        info.code === 'auth/operation-not-allowed' ||
        info.code === 'auth/invalid-credential' ||
        info.code === 'auth/wrong-password' ||
        info.code === 'auth/user-not-found' ||
        info.code === 'auth/invalid-email' ||
        info.code === 'auth/too-many-requests'
      ) {
        setAuthError(info.message);
        return false;
      }
      console.error('Email Sign-In failed:', info.code, err);
      setAuthError(info.message);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const registerWithEmail = useCallback(
    async (name: string, email: string, password: string): Promise<boolean> => {
      setAuthError(null);
      setAuthNotice(null);
      setAuthLoading(true);
      try {
        await applyAuthPersistence(loadStayLoggedIn());
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, { displayName: name.slice(0, 60) });
        setSessionUnlocked(true);
        setState((prev) => ({
          ...prev,
          userName: name.slice(0, 40),
          hasCompletedWelcome: true,
        }));
        try {
          await sendEmailVerification(cred.user);
          setAuthNotice('Account created! We sent a verification link to your email.');
        } catch {
          setAuthNotice('Account created! You can continue learning right away.');
        }
        return true;
      } catch (err) {
        const info = formatFirebaseAuthError(err);
        if (
          info.code === 'auth/operation-not-allowed' ||
          info.code === 'auth/email-already-in-use' ||
          info.code === 'auth/weak-password' ||
          info.code === 'auth/invalid-email' ||
          info.code === 'auth/too-many-requests'
        ) {
          setAuthError(info.message);
          return false;
        }
        console.error('Registration failed:', info.code, err);
        setAuthError(info.message);
        return false;
      } finally {
        setAuthLoading(false);
      }
    },
    []
  );

  const sendPasswordReset = useCallback(async (email: string): Promise<boolean> => {
    setAuthError(null);
    setAuthNotice(null);
    setAuthLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setAuthNotice('Password reset link sent. Please check your email inbox (and spam folder).');
      return true;
    } catch (err) {
      const info = formatFirebaseAuthError(err);
      setAuthError(info.message);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const resendVerificationEmail = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    try {
      await sendEmailVerification(auth.currentUser);
      setAuthNotice('Verification email sent again. Please check your inbox.');
      return true;
    } catch (err) {
      const info = formatFirebaseAuthError(err);
      setAuthError(info.message);
      return false;
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    setAuthNotice(null);
    setAuthLoading(true);
    try {
      await signOut(auth);
      setStayLoggedIn(false);
      setSessionUnlocked(false);
    } catch (err) {
      const info = formatFirebaseAuthError(err);
      console.error('Sign-out failed:', info.code, err);
      setAuthError(info.message);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const setTheme = useCallback((theme: Theme) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const setSoundEnabled = useCallback((soundEnabled: boolean) => {
    setGlobalSoundEnabled(soundEnabled);
    setState((prev) => ({ ...prev, soundEnabled }));
    if (soundEnabled) {
      playSound('notify', true);
    }
  }, []);

  const toggleSound = useCallback(() => {
    setState((prev) => {
      const next = !prev.soundEnabled;
      setGlobalSoundEnabled(next);
      if (next) playSound('notify', true);
      return { ...prev, soundEnabled: next };
    });
  }, []);

  const setSfxEnabled = useCallback((sfxEnabled: boolean) => {
    setGlobalSfxEnabled(sfxEnabled);
    setState((prev) => ({ ...prev, sfxEnabled }));
    if (sfxEnabled) playSound('coin');
  }, []);

  const setVoiceEnabled = useCallback((voiceEnabled: boolean) => {
    setGlobalVoiceEnabled(voiceEnabled);
    setState((prev) => ({ ...prev, voiceEnabled }));
  }, []);

  const recordGameResult = useCallback((gameId: string, score: number, level: number) => {
    setState((prev) => {
      const existing = prev.gameScores?.[gameId];
      const nextRecord = {
        bestScore: Math.max(existing?.bestScore ?? 0, score),
        plays: (existing?.plays ?? 0) + 1,
        highestLevel: Math.max(existing?.highestLevel ?? 1, level),
        lastPlayed: new Date().toISOString(),
      };
      return {
        ...prev,
        gameScores: {
          ...(prev.gameScores ?? {}),
          [gameId]: nextRecord,
        },
        ...recordActivity(prev),
      };
    });
  }, []);

  const setLanguage = useCallback(
    (language: Language) => {
      setState((prev) => ({ ...prev, language }));
      if (user) {
        void updateCloudUserProgress(user.uid, { language }).catch(console.error);
      }
    },
    [user]
  );

  const toggleCompleteFeature = useCallback(
    (featureId: string) => {
      setState((prev) => {
        const exists = prev.completedFeatures.includes(featureId);
        const completedFeatures = exists
          ? prev.completedFeatures.filter((id) => id !== featureId)
          : [...prev.completedFeatures, featureId];
        if (user) {
          void updateCloudUserProgress(user.uid, { completedFeatures }).catch(console.error);
        }
        return {
          ...prev,
          completedFeatures,
          lastVisitedFeatureId: featureId,
          ...recordActivity(prev),
        };
      });
    },
    [user]
  );

  const toggleBookmarkFeature = useCallback(
    (featureId: string) => {
      setState((prev) => {
        const exists = prev.bookmarkedFeatures.includes(featureId);
        const bookmarkedFeatures = exists
          ? prev.bookmarkedFeatures.filter((id) => id !== featureId)
          : [...prev.bookmarkedFeatures, featureId];
        if (user) {
          void updateCloudUserProgress(user.uid, { bookmarkedFeatures }).catch(console.error);
        }
        return { ...prev, bookmarkedFeatures };
      });
    },
    [user]
  );

  const saveLessonNote = useCallback(
    (featureId: string, text: string) => {
      const trimmed = text.slice(0, 4000);
      setState((prev) => {
        const nextNotes = { ...prev.lessonNotes };
        if (trimmed.trim()) {
          nextNotes[featureId] = trimmed;
        } else {
          delete nextNotes[featureId];
        }
        return { ...prev, lessonNotes: nextNotes };
      });
      if (user) {
        void saveCloudLessonNote(user.uid, featureId, trimmed).catch(console.error);
      }
    },
    [user]
  );

  const saveAssessmentResult = useCallback(
    (result: AssessmentResult) => {
      setState((prev) => ({
        ...prev,
        assessmentResult: result,
        assessmentHistory: [result, ...prev.assessmentHistory].slice(0, 12),
        ...recordActivity(prev),
      }));
      if (user) {
        void saveCloudAssessment(user.uid, result).catch(console.error);
      }
    },
    [user]
  );

  const addQuizAttempt = useCallback(
    (attempt: QuizAttempt) => {
      setState((prev) => ({
        ...prev,
        quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 30),
        ...recordActivity(prev),
      }));
      if (user) {
        void saveCloudQuizAttempt(user.uid, attempt).catch(console.error);
      }
    },
    [user]
  );

  const addSimulatorRun = useCallback(
    (run: SimulatorRun) => {
      setState((prev) => ({
        ...prev,
        simulatorRuns: [run, ...prev.simulatorRuns].slice(0, 20),
        ...recordActivity(prev),
      }));
      if (user) {
        void saveCloudSimulatorRun(user.uid, run).catch(console.error);
      }
    },
    [user]
  );

  const saveCalculation = useCallback((calc: SavedCalculation) => {
    setState((prev) => ({
      ...prev,
      savedCalculations: [calc, ...prev.savedCalculations].slice(0, 20),
    }));
  }, []);

  const deleteSavedCalculation = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savedCalculations: prev.savedCalculations.filter((c) => c.id !== id),
    }));
  }, []);

  const setFontScale = useCallback((fontScale: FontScale) => {
    setState((prev) => ({ ...prev, fontScale }));
  }, []);

  const setReducedMotion = useCallback((reducedMotion: boolean) => {
    setState((prev) => ({ ...prev, reducedMotion }));
  }, []);

  const setHighContrast = useCallback((highContrast: boolean) => {
    setState((prev) => ({ ...prev, highContrast }));
  }, []);

  const setLeaderboardOptIn = useCallback((leaderboardOptIn: boolean) => {
    setState((prev) => ({ ...prev, leaderboardOptIn }));
  }, []);

  const markCityBuilding = useCallback((buildingId: string) => {
    setState((prev) => {
      if (prev.cityVisited.includes(buildingId)) return prev;
      return {
        ...prev,
        cityVisited: [...prev.cityVisited, buildingId],
        ...recordActivity(prev),
      };
    });
  }, []);

  const completeScamCase = useCallback((caseId: string) => {
    setState((prev) => {
      if (prev.scamCompleted.includes(caseId)) return prev;
      return {
        ...prev,
        scamCompleted: [...prev.scamCompleted, caseId],
        ...recordActivity(prev),
      };
    });
  }, []);

  const addArenaResult = useCallback((result: ArenaResult) => {
    setState((prev) => ({
      ...prev,
      arenaResults: [result, ...prev.arenaResults].slice(0, 30),
      ...recordActivity(prev),
    }));
  }, []);

  const saveBudgetSnapshot = useCallback((snap: BudgetSnapshot) => {
    setState((prev) => ({
      ...prev,
      budgetSnapshots: [snap, ...prev.budgetSnapshots].slice(0, 12),
      ...recordActivity(prev),
    }));
  }, []);

  const deleteBudgetSnapshot = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      budgetSnapshots: prev.budgetSnapshots.filter((b) => b.id !== id),
    }));
  }, []);

  const savePlannerGoal = useCallback((goal: LifeGoalItem) => {
    setState((prev) => {
      const idx = prev.plannerGoals.findIndex((g) => g.id === goal.id);
      const next =
        idx >= 0
          ? prev.plannerGoals.map((g) => (g.id === goal.id ? goal : g))
          : [goal, ...prev.plannerGoals];
      return { ...prev, plannerGoals: next.slice(0, 15) };
    });
  }, []);

  const deletePlannerGoal = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      plannerGoals: prev.plannerGoals.filter((g) => g.id !== id),
    }));
  }, []);

  const dismissAchievementToast = useCallback(() => {
    setAchievementToast(null);
  }, []);

  const resetAllData = useCallback(async () => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
      language: prev.language,
      userName: prev.userName,
      hasCompletedWelcome: prev.hasCompletedWelcome,
    }));
    setChatMessages([]);
    try {
      localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      // Ignore
    }
    if (user) {
      try {
        await deleteCloudUserData(user.uid);
        await ensureCloudUserProfile(user.uid, user.displayName, {
          language: stateRef.current.language,
          completedFeatures: [],
          bookmarkedFeatures: [],
        });
      } catch (err) {
        console.error('Failed to reset cloud data:', err);
      }
    }
  }, [user]);

  const openChatWithPrompt = useCallback((prompt: string) => {
    setChatSeedPrompt(prompt);
    setChatOpen(true);
  }, []);

  const clearChatSeedPrompt = useCallback(() => {
    setChatSeedPrompt(null);
  }, []);

  const appendChatMessages = useCallback(
    (messages: LocalChatMessage[]) => {
      setChatMessages((prev) => [...prev, ...messages].slice(-50));
      if (user) {
        for (const msg of messages) {
          void saveCloudChatMessage(user.uid, msg).catch(console.error);
        }
      }
    },
    [user]
  );

  const clearChatHistory = useCallback(async () => {
    setChatMessages([]);
    try {
      localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      // Ignore
    }
    if (user) {
      try {
        await clearCloudChatMessages(user.uid);
      } catch (err) {
        console.error('Failed to clear cloud chat:', err);
      }
    }
  }, [user]);

  const displayName = useMemo(() => {
    if (state.userName.trim()) return state.userName.trim();
    if (user?.displayName) return user.displayName.split(' ')[0];
    return 'Friend';
  }, [state.userName, user]);

  const t = useMemo(() => I18N[state.language], [state.language]);

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      displayName,
      t,
      user,
      authReady,
      authLoading,
      authError,
      authNotice,
      authModalOpen,
      setAuthModalOpen,
      stayLoggedIn,
      setStayLoggedIn,
      sessionUnlocked,
      clearAuthError,
      syncingCloud,
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      sendPasswordReset,
      resendVerificationEmail,
      signOutUser,
      completeWelcome,
      saveOnboardingDraft,
      completeOnboarding,
      restartOnboarding,
      setUserName,
      setJourneyConfig,
      markFeatureVisited,
      setTheme,
      toggleTheme,
      setSoundEnabled,
      toggleSound,
      setSfxEnabled,
      setVoiceEnabled,
      recordGameResult,
      setFontScale,
      setReducedMotion,
      setHighContrast,
      setLeaderboardOptIn,
      setLanguage,
      toggleCompleteFeature,
      toggleBookmarkFeature,
      saveLessonNote,
      saveAssessmentResult,
      addQuizAttempt,
      addSimulatorRun,
      saveCalculation,
      deleteSavedCalculation,
      markCityBuilding,
      completeScamCase,
      addArenaResult,
      saveBudgetSnapshot,
      deleteBudgetSnapshot,
      savePlannerGoal,
      deletePlannerGoal,
      achievementToast,
      dismissAchievementToast,
      resetAllData,
      contentSettings,
      refreshContentSettings,
      searchOpen,
      setSearchOpen,
      chatOpen,
      setChatOpen,
      chatSeedPrompt,
      openChatWithPrompt,
      clearChatSeedPrompt,
      chatMessages,
      appendChatMessages,
      clearChatHistory,
    }),
    [
      state,
      displayName,
      t,
      user,
      authReady,
      authLoading,
      authError,
      authNotice,
      authModalOpen,
      stayLoggedIn,
      setStayLoggedIn,
      sessionUnlocked,
      clearAuthError,
      syncingCloud,
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      sendPasswordReset,
      resendVerificationEmail,
      signOutUser,
      completeWelcome,
      saveOnboardingDraft,
      completeOnboarding,
      restartOnboarding,
      setUserName,
      setJourneyConfig,
      markFeatureVisited,
      setTheme,
      toggleTheme,
      setSoundEnabled,
      toggleSound,
      setSfxEnabled,
      setVoiceEnabled,
      recordGameResult,
      setFontScale,
      setReducedMotion,
      setHighContrast,
      setLeaderboardOptIn,
      setLanguage,
      toggleCompleteFeature,
      toggleBookmarkFeature,
      saveLessonNote,
      saveAssessmentResult,
      addQuizAttempt,
      addSimulatorRun,
      saveCalculation,
      deleteSavedCalculation,
      markCityBuilding,
      completeScamCase,
      addArenaResult,
      saveBudgetSnapshot,
      deleteBudgetSnapshot,
      savePlannerGoal,
      deletePlannerGoal,
      achievementToast,
      dismissAchievementToast,
      resetAllData,
      contentSettings,
      refreshContentSettings,
      searchOpen,
      chatOpen,
      chatSeedPrompt,
      openChatWithPrompt,
      clearChatSeedPrompt,
      chatMessages,
      appendChatMessages,
      clearChatHistory,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
