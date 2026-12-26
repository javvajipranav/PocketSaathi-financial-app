import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  X,
  Send,
  Trash2,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  ShieldAlert,
  HelpCircle,
  Cloud,
  LogIn,
  ExternalLink,
  BookOpen,
  Square,
  Mic,
  MicOff,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  useApp,
  type ChatRelatedLesson,
  type ChatSourceLink,
  type LocalChatMessage,
} from '../context/AppContext';
import { buildRecommendations } from '../utils/recommendations';
import { isTtsSupported, speakText, stopSpeaking } from '../utils/voice';
import { auth } from '../lib/firebase';
import robotMascotImg from '../assets/images/pocketsaathi_robot_mascot_1797914582686.jpg';

const ROBOT_AVATAR_URL = robotMascotImg;

interface AiStatus {
  configured: boolean;
  verified: boolean;
  provider: string;
  model: string;
  streaming?: boolean;
  cacheEntries?: number;
  lastVerifiedAt: string | null;
  lastVerificationError: string | null;
  persistenceMode: string;
}

interface StreamingReply {
  id: string;
  text: string;
  sources?: ChatSourceLink[];
  relatedLessons?: ChatRelatedLesson[];
  cached?: boolean;
}

/**
 * Lightweight, safe JSX formatter for AI responses (bold, bullet lists, numbered lists, code, headings).
 * Zero dangerouslySetInnerHTML usage.
 */
function SafeFormattedText({ text }: { text: string }) {
  const lines = text.split('\n');

  const renderInline = (line: string) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-semibold text-slate-900 dark:text-slate-50">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={i}
            className="font-mono text-xs px-1 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700/70 text-slate-900 dark:text-slate-100"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {lines.map((raw, idx) => {
        const line = raw.trim();
        if (!line) return <div key={idx} className="h-1" />;
        if (line.startsWith('### ') || line.startsWith('## ')) {
          return (
            <p key={idx} className="font-semibold text-slate-900 dark:text-slate-100 pt-1">
              {line.replace(/^#{2,3}\s+/, '')}
            </p>
          );
        }
        if (line.startsWith('- ') || line.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-emerald-700 dark:text-emerald-400 select-none">•</span>
              <span>{renderInline(line.slice(2))}</span>
            </div>
          );
        }
        const numbered = line.match(/^(\d+)\.\s+(.*)$/);
        if (numbered) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-0.5 shrink-0">
                {numbered[1]}.
              </span>
              <span>{renderInline(numbered[2])}</span>
            </div>
          );
        }
        return <p key={idx}>{renderInline(line)}</p>;
      })}
    </div>
  );
}

function CitationBlock({
  sources,
  relatedLessons,
  onNavigate,
}: {
  sources?: ChatSourceLink[];
  relatedLessons?: ChatRelatedLesson[];
  onNavigate: () => void;
}) {
  if ((!sources || sources.length === 0) && (!relatedLessons || relatedLessons.length === 0)) {
    return null;
  }

  return (
    <div className="mt-2.5 pt-2.5 border-t border-slate-200/80 dark:border-slate-700/80 space-y-2">
      {relatedLessons && relatedLessons.length > 0 && (
        <div className="space-y-1">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            Related PocketSaathi lessons
          </p>
          <div className="flex flex-wrap gap-1.5">
            {relatedLessons.map((lesson) => (
              <Link
                key={lesson.id}
                to={`/feature/${lesson.id}`}
                onClick={onNavigate}
                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
              >
                <span className="font-mono">#{lesson.number}</span>
                <span className="max-w-[160px] truncate">{lesson.title}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {sources && sources.length > 0 && (
        <div className="space-y-1">
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Official references
          </p>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {sources
              .filter((s) => s.url.startsWith('https://'))
              .map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-sky-700 dark:text-sky-400 hover:underline"
                >
                  <span>{src.authority ? `${src.authority}: ` : ''}{src.label}</span>
                  <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                </a>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface SpeechRecognitionResultLike {
  [index: number]: { transcript: string };
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function AiAssistantDrawer() {
  const {
    state,
    t,
    displayName,
    user,
    setAuthModalOpen,
    chatOpen,
    setChatOpen,
    chatSeedPrompt,
    clearChatSeedPrompt,
    chatMessages,
    appendChatMessages,
    clearChatHistory,
  } = useApp();

  const location = useLocation();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [streamingReply, setStreamingReply] = useState<StreamingReply | null>(null);
  const [testing, setTesting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastUserPrompt, setLastUserPrompt] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [status, setStatus] = useState<AiStatus | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const speechSupported = useMemo(() => getSpeechRecognitionCtor() !== null, []);
  const ttsSupported = useMemo(() => isTtsSupported(), []);

  const rec = useMemo(
    () => buildRecommendations(state.assessmentResult, state.completedFeatures),
    [state.assessmentResult, state.completedFeatures]
  );

  const fetchStatus = useCallback(async () => {
    setStatusLoading(true);
    try {
      const res = await fetch('/api/ai/status');
      if (!res.ok) throw new Error('Status check failed');
      const data = (await res.json()) as AiStatus;
      setStatus(data);
    } catch {
      setStatus(null);
    } finally {
      setStatusLoading(false);
    }
  }, []);

  useEffect(() => {
    if (chatOpen) {
      fetchStatus();
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [chatOpen, fetchStatus]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      recognitionRef.current?.stop();
      stopSpeaking();
    };
  }, []);

  const toggleVoiceInput = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;
    try {
      const recognition = new Ctor();
      const langMap: Record<string, string> = {
        en: 'en-IN',
        hi: 'hi-IN',
        ta: 'ta-IN',
        te: 'te-IN',
      };
      recognition.lang = langMap[state.language] ?? 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim();
        if (transcript) {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
          inputRef.current?.focus();
        }
      };
      recognition.onerror = () => {
        setIsListening(false);
      };
      recognition.onend = () => {
        setIsListening(false);
      };
      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  useEffect(() => {
    if (chatOpen && chatSeedPrompt) {
      setInput(chatSeedPrompt);
      clearChatSeedPrompt();
    }
  }, [chatOpen, chatSeedPrompt, clearChatSeedPrompt]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, streamingReply, loading, errorMsg]);

  const stopStreaming = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    if (streamingReply && streamingReply.text.trim()) {
      appendChatMessages([
        {
          id: streamingReply.id,
          role: 'assistant',
          text: streamingReply.text,
          timestamp: new Date().toISOString(),
          model: status?.model ?? 'gemini-helium',
          sources: streamingReply.sources,
          relatedLessons: streamingReply.relatedLessons,
        },
      ]);
    }
    setStreamingReply(null);
    setLoading(false);
  };

  const getAuthHeaders = useCallback(async (): Promise<Record<string, string>> => {
    const current = auth.currentUser;
    if (!current) return {};
    try {
      const token = await current.getIdToken();
      return token ? { Authorization: `Bearer ${token}` } : {};
    } catch {
      return {};
    }
  }, []);

  const handleTestConnection = async () => {
    setTesting(true);
    setErrorMsg(null);
    try {
      const authHeaders = await getAuthHeaders();
      const res = await fetch('/api/ai/test', {
        method: 'POST',
        headers: authHeaders,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.message || 'Unable to verify Gemini API connection right now.');
      }
      await fetchStatus();
    } catch {
      setErrorMsg('Network error while checking backend AI status.');
    } finally {
      setTesting(false);
    }
  };

  const sendMessage = async (textOverride?: string) => {
    const message = (textOverride ?? input).trim();
    if (!message || loading) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }

    setErrorMsg(null);
    setLastUserPrompt(message);
    setInput('');
    setLoading(true);
    setStreamingReply(null);

    const userTurn: LocalChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: message,
      timestamp: new Date().toISOString(),
    };
    appendChatMessages([userTurn]);

    const controller = new AbortController();
    abortRef.current = controller;

    const assistantId = `a-${Date.now()}`;
    let accumulated = '';
    let finalSources: ChatSourceLink[] | undefined;
    let finalRelated: ChatRelatedLesson[] | undefined;
    let finalModel = status?.model ?? 'gemini-2.5-flash';
    let wasCached = false;
    let receivedError = false;

    try {
      const authHeaders = await getAuthHeaders();
      const res = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders },
        signal: controller.signal,
        body: JSON.stringify({
          message,
          history: chatMessages.slice(-8).map((m) => ({ role: m.role, text: m.text })),
          context: {
            language: state.language,
            userName: displayName,
            currentPage: location.pathname,
            completedCount: state.completedFeatures.length,
            overallScore:
              state.assessmentResult?.overallScore ??
              state.onboardingProfile?.adaptiveScore ??
              null,
            lifeStage: state.onboardingProfile?.lifeStage ?? undefined,
            ageGroup: state.onboardingProfile?.ageGroup ?? undefined,
            experience: state.onboardingProfile?.experience ?? undefined,
            goals: state.onboardingProfile?.goals ?? undefined,
            weakModules: rec.weakModules.map((m) => m.moduleTitle),
            strongModules: rec.strongModules.map((m) => m.moduleTitle),
          },
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('text/event-stream')) {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(
          data.message || 'PocketSaathi AI could not complete this request right now.'
        );
        if (data.error === 'AI_NOT_CONFIGURED' || data.error === 'API_KEY_INVALID') {
          await fetchStatus();
        }
        return;
      }

      const reader = res.body?.getReader();
      if (!reader) {
        throw new Error('ReadableStream not supported');
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const frames = buffer.split('\n\n');
        buffer = frames.pop() ?? '';

        for (const frame of frames) {
          const line = frame.trim();
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;

          try {
            const evt = JSON.parse(jsonStr) as {
              type: 'delta' | 'done' | 'error';
              text?: string;
              model?: string;
              cached?: boolean;
              sources?: ChatSourceLink[];
              relatedLessons?: ChatRelatedLesson[];
              message?: string;
            };

            if (evt.type === 'delta' && evt.text) {
              accumulated += evt.text;
              setStreamingReply({
                id: assistantId,
                text: accumulated,
              });
            } else if (evt.type === 'done') {
              if (evt.model) finalModel = evt.model;
              wasCached = Boolean(evt.cached);
              finalSources = evt.sources;
              finalRelated = evt.relatedLessons;
            } else if (evt.type === 'error') {
              receivedError = true;
              setErrorMsg(evt.message || 'Unable to generate a response right now.');
            }
          } catch {
            // Skip malformed partial frame
          }
        }
      }

      if (!receivedError && accumulated.trim()) {
        appendChatMessages([
          {
            id: assistantId,
            role: 'assistant',
            text: accumulated.trim(),
            timestamp: new Date().toISOString(),
            model: finalModel,
            cached: wasCached,
            sources: finalSources,
            relatedLessons: finalRelated,
          },
        ]);
        await fetchStatus();
      } else if (!receivedError && !accumulated.trim()) {
        setErrorMsg('PocketSaathi AI returned an empty response. Please try again.');
      }
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        setErrorMsg(
          'Could not reach the PocketSaathi backend server. Please verify the server is running and try again.'
        );
      }
    } finally {
      abortRef.current = null;
      setStreamingReply(null);
      setLoading(false);
    }
  };

  const quickPrompts = useMemo(() => {
    if (location.pathname.startsWith('/calculators')) {
      return [
        'Explain compound vs simple interest with a ₹10,000 example',
        'How does the 50/30/20 rule work on ₹35,000 monthly pay?',
        'What is a safe inflation rate to plan college fees in India?',
      ];
    }
    if (location.pathname.startsWith('/simulator')) {
      return [
        'How big should an emergency fund be before investing?',
        'How can I stop forgetting UPI AutoPay mandates?',
        'Share 3 tips to ace the 6-month Money Life Simulator',
      ];
    }
    if (location.pathname.startsWith('/assessment') || location.pathname.startsWith('/dashboard')) {
      return [
        'Suggest a personalized study plan across the 10 modules',
        'Which lessons should a beginner student finish first?',
        'Ask me 1 quick scenario question on UPI safety',
      ];
    }
    return [
      'Explain all 10 PocketSaathi modules in 10 short lines',
      'What is the golden safety rule for UPI and QR codes?',
      'Explain SIP vs Fixed Deposit simply for a student',
    ];
  }, [location.pathname]);

  const followUpChips = useMemo(() => {
    const lastMsg = chatMessages[chatMessages.length - 1];
    if (!lastMsg || lastMsg.role !== 'assistant' || loading) return [];
    const txt = lastMsg.text.toLowerCase();
    if (txt.includes('upi') || txt.includes('scam') || txt.includes('fraud') || txt.includes('otp')) {
      return [
        'Give me a real scam red flag to watch for',
        'What steps should I take after losing money?',
        'Quiz me with 1 safety scenario',
      ];
    }
    if (txt.includes('sip') || txt.includes('fund') || txt.includes('interest') || txt.includes('tax')) {
      return [
        'Give a simple ₹5,000 example',
        'Common mistake students make here',
        'Which calculator should I open next?',
      ];
    }
    return [
      'Give a simple ₹ example',
      'Common mistake to avoid',
      'Quiz me on this topic',
    ];
  }, [chatMessages, loading]);

  const statusText = useMemo(() => {
    if (statusLoading && !status) return 'Checking AI backend...';
    if (!status) return 'Backend status unavailable';
    if (!status.configured) return 'Not configured (server key needed)';
    if (status.verified) return `Live streaming ready · ${status.model}`;
    return `Configured, untested · ${status.model}`;
  }, [status, statusLoading]);

  return (
    <>
      {/* Floating Robot Mascot Launcher */}
      {!chatOpen && (
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 dark:from-emerald-500 dark:via-teal-400 dark:to-emerald-500 text-white dark:text-slate-950 shadow-2xl ring-2 ring-emerald-400/50 dark:ring-white/40 transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98]"
          aria-label="Open PocketSaathi AI"
        >
          <span className="w-11 h-11 rounded-full overflow-hidden border-2 border-emerald-300/80 dark:border-slate-900/20 bg-slate-900 shrink-0 ps-float">
            <img
              src={ROBOT_AVATAR_URL}
              alt="PocketSaathi AI robot mascot"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </span>
          <span className="hidden sm:flex flex-col items-start leading-tight">
            <span className="font-display text-sm font-bold">PocketSaathi AI</span>
            <span className="text-[11px] text-emerald-200 dark:text-slate-900/75">
              Ask anything
            </span>
          </span>
          <span className="sm:hidden text-xs font-bold pr-0.5">AI</span>
        </button>
      )}

      {/* Drawer overlay */}
      {chatOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]"
          onClick={() => setChatOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="PocketSaathi AI"
        >
          <aside
            className="w-full sm:w-[450px] h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Branded Robot Header */}
            <div className="ps-hero-mesh text-white px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-emerald-300/70 shrink-0 shadow-md">
                  <img
                    src={ROBOT_AVATAR_URL}
                    alt="PocketSaathi AI"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-base font-bold leading-tight truncate">
                    PocketSaathi AI
                  </h2>
                  <p className="text-[11px] text-emerald-200/90 truncate mt-0.5">
                    {statusText}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleTestConnection}
                  disabled={testing}
                  title="Test live Gemini connection"
                  className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/15 transition-colors disabled:opacity-50"
                  aria-label="Test AI Connection"
                >
                  <RefreshCw className={`w-4 h-4 ${testing ? 'animate-spin' : ''}`} />
                </button>
                {chatMessages.length > 0 && (
                  <button
                    type="button"
                    onClick={clearChatHistory}
                    title="Clear chat history"
                    className="p-2 rounded-lg text-slate-200 hover:text-rose-300 hover:bg-white/15 transition-colors"
                    aria-label="Clear chat history"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="p-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/15 transition-colors"
                  aria-label="Close PocketSaathi AI"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Honest integration & Firebase sync bar */}
            <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-1.5 min-w-0">
                {user ? (
                  <Cloud className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                ) : status?.verified ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                ) : (
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
                )}
                <span className="truncate">
                  {user
                    ? `Synced to cloud · ${user.displayName?.split(' ')[0] ?? 'Signed in'}`
                    : 'Guest mode · Sign in to sync chats'}
                </span>
              </div>
              {!user ? (
                <button
                  type="button"
                  onClick={() => {
                    setChatOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold whitespace-nowrap shrink-0 hover:underline"
                >
                  <LogIn className="w-3 h-3" />
                  Sign in
                </button>
              ) : (
                <Link
                  to="/ask"
                  onClick={() => setChatOpen(false)}
                  className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold whitespace-nowrap shrink-0 hover:underline"
                >
                  <HelpCircle className="w-3 h-3" />
                  Offline FAQ
                </Link>
              )}
            </div>

            {/* Messages area */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {chatMessages.length === 0 && !streamingReply && (
                <div className="space-y-4">
                  {/* Animated robot intro card */}
                  <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-emerald-950/40 dark:via-slate-800/50 dark:to-sky-950/30 border border-emerald-200/70 dark:border-emerald-800/50 flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white dark:border-slate-700 shadow-lg shrink-0 ps-float">
                      <img
                        src={ROBOT_AVATAR_URL}
                        alt="Friendly PocketSaathi AI robot mascot"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                        Namaste, {displayName}!
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                        I&apos;m PocketSaathi AI. Ask me about banking, UPI, SIPs, taxes, scams, or any of the 95 lessons — answered live from the server with official Indian references.
                      </p>
                    </div>
                  </div>

                  {status && !status.configured && (
                    <div className="border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 rounded-xl p-3.5 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                      <strong>Setup note:</strong> Live AI is not configured yet because <code className="font-mono">GEMINI_API_KEY</code> is not set on the server. Add it in <strong>Settings &gt; Secrets</strong> to activate live responses, or browse the instant{' '}
                      <Link
                        to="/ask"
                        onClick={() => setChatOpen(false)}
                        className="underline font-medium"
                      >
                        Offline Ask FAQ
                      </Link>
                      .
                    </div>
                  )}

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Try asking
                    </p>
                    {quickPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="w-full text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-600/60 dark:hover:border-emerald-400/60 hover:bg-emerald-50/40 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <img
                      src={ROBOT_AVATAR_URL}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover border border-emerald-200 dark:border-emerald-800 shrink-0 mb-1"
                    />
                  )}
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                      msg.role === 'user'
                        ? 'bg-emerald-700 dark:bg-emerald-500 text-white dark:text-slate-950 text-sm leading-relaxed rounded-br-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/80 rounded-bl-sm'
                    }`}
                  >
                    {msg.role === 'assistant' ? (
                      <>
                        <SafeFormattedText text={msg.text} />
                        <CitationBlock
                          sources={msg.sources}
                          relatedLessons={msg.relatedLessons}
                          onNavigate={() => setChatOpen(false)}
                        />
                      </>
                    ) : (
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    )}
                    <div
                      className={`text-[11px] mt-1.5 tabular-nums flex items-center justify-between gap-2 ${
                        msg.role === 'user'
                          ? 'text-emerald-100 dark:text-emerald-950/70 justify-end'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <span>
                        {new Date(msg.timestamp).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                        {msg.role === 'assistant' && msg.model ? ` · ${msg.model}` : ''}
                        {msg.role === 'assistant' && msg.cached ? ' · cached' : ''}
                      </span>
                      {msg.role === 'assistant' && ttsSupported && (
                        <button
                          type="button"
                          onClick={() => {
                            if (speakingMsgId === msg.id) {
                              stopSpeaking();
                              setSpeakingMsgId(null);
                            } else {
                              speakText(msg.text, state.language, {
                                onStart: () => setSpeakingMsgId(msg.id),
                                onEnd: () => setSpeakingMsgId(null),
                                onError: () => setSpeakingMsgId(null),
                              });
                            }
                          }}
                          className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline"
                          aria-label={speakingMsgId === msg.id ? 'Stop reading reply' : 'Listen to reply'}
                        >
                          {speakingMsgId === msg.id ? (
                            <>
                              <VolumeX className="w-3 h-3" /> Stop
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3 h-3" /> Listen
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Live streaming response bubble */}
              {streamingReply && (
                <div className="flex items-end gap-2 justify-start">
                  <img
                    src={ROBOT_AVATAR_URL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover border border-emerald-300 dark:border-emerald-700 shrink-0 mb-1"
                  />
                  <div className="max-w-[85%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-emerald-300/70 dark:border-emerald-700/60">
                    <SafeFormattedText text={streamingReply.text} />
                    <span className="inline-block w-2 h-4 ml-1 bg-emerald-600 dark:bg-emerald-400 align-middle animate-pulse" />
                  </div>
                </div>
              )}

              {/* Waiting indicator before first streamed token arrives */}
              {loading && !streamingReply && (
                <div className="flex items-end gap-2 justify-start">
                  <img
                    src={ROBOT_AVATAR_URL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover border border-emerald-200 dark:border-emerald-800 shrink-0"
                  />
                  <div className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-bl-sm bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-bounce [animation-delay:-0.25s]" />
                    <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-bounce [animation-delay:-0.12s]" />
                    <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-bounce" />
                  </div>
                </div>
              )}

              {followUpChips.length > 0 && !streamingReply && (
                <div className="flex flex-wrap gap-1.5 pl-9">
                  {followUpChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => void sendMessage(chip)}
                      className="px-2.5 py-1 text-xs rounded-lg border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/35 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              {errorMsg && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 text-xs sm:text-sm text-rose-800 dark:text-rose-200">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p>{errorMsg}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      {lastUserPrompt && (
                        <button
                          type="button"
                          onClick={() => void sendMessage(lastUserPrompt)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-rose-900 dark:text-rose-100 underline"
                        >
                          <RotateCcw className="w-3 h-3" />
                          {t.retryPrompt}
                        </button>
                      )}
                      <Link
                        to="/ask"
                        onClick={() => setChatOpen(false)}
                        className="inline-block text-xs font-medium underline"
                      >
                        Open offline Ask FAQ instead
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Composer */}
            <div className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendMessage();
                }}
                className="flex items-end gap-2"
              >
                <textarea
                  ref={inputRef}
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      void sendMessage();
                    }
                  }}
                  placeholder={
                    isListening
                      ? 'Listening... speak your question'
                      : `Ask PocketSaathi AI in ${
                          state.language === 'hi'
                            ? 'Hindi'
                            : state.language === 'ta'
                              ? 'Tamil'
                              : state.language === 'te'
                                ? 'Telugu'
                                : 'English'
                        }...`
                  }
                  className="flex-1 resize-none rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 dark:focus:border-emerald-400"
                />
                {speechSupported && !loading && (
                  <button
                    type="button"
                    onClick={toggleVoiceInput}
                    className={`p-2.5 rounded-xl border transition-colors shrink-0 ${
                      isListening
                        ? 'bg-rose-600 border-rose-600 text-white animate-pulse'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                    aria-label={isListening ? 'Stop voice input' : t.voiceInput}
                    title={isListening ? 'Stop listening' : t.voiceInput}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                )}
                {loading ? (
                  <button
                    type="button"
                    onClick={stopStreaming}
                    className="p-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition-colors shrink-0"
                    aria-label="Stop response"
                    title="Stop response"
                  >
                    <Square className="w-4 h-4 fill-current" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="p-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
                    aria-label="Send message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                )}
              </form>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
                Educational guidance only — not personalized financial advice. Never share OTPs, PINs, or passwords.
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
