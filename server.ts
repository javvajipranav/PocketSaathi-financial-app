import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { MODULES } from './src/data/modules.ts';
import { FEATURES } from './src/data/features.ts';
import { CALCULATORS } from './src/data/calculators.ts';
import { QUIZ_PACKS } from './src/data/quizzes.ts';
import { ASSESSMENT_QUESTIONS } from './src/data/assessment.ts';
import { FAQ_ITEMS } from './src/data/faq.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

// Track whether a real API test or chat succeeded during this server lifecycle
let lastVerifiedAt: string | null = null;
let lastVerificationError: string | null = null;

function getApiKey(): string | null {
  const raw = process.env.GEMINI_API_KEY?.trim();
  if (!raw || raw === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return raw;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = getApiKey();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

// Sliding-window rate limiting with automatic expired bucket cleanup
const rateBuckets = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQ = 20;
const RATE_LIMIT_CLEANUP_INTERVAL_MS = 5 * 60_000;

function checkRateLimit(key: string, maxReq = RATE_LIMIT_MAX_REQ): boolean {
  const now = Date.now();
  const history = (rateBuckets.get(key) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (history.length >= maxReq) {
    rateBuckets.set(key, history);
    return false;
  }
  history.push(now);
  rateBuckets.set(key, history);
  return true;
}

const cleanupTimer = setInterval(() => {
  const now = Date.now();
  for (const [k, timestamps] of rateBuckets.entries()) {
    const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) rateBuckets.delete(k);
    else rateBuckets.set(k, active);
  }
}, RATE_LIMIT_CLEANUP_INTERVAL_MS);
cleanupTimer.unref?.();

// Compact in-memory TTL cache for stateless first-turn educational questions
interface CachedReply {
  reply: string;
  model: string;
  sources: { label: string; url: string; authority?: string }[];
  relatedLessons: { id: string; number: number; title: string }[];
  expiresAt: number;
}

const RESPONSE_CACHE = new Map<string, CachedReply>();
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const CACHE_MAX_ENTRIES = 80;

function normalizeCacheKey(message: string, language: string): string {
  return `${language}::${message.toLowerCase().replace(/[^\p{L}\p{N}\s₹]/gu, ' ').replace(/\s+/g, ' ').trim()}`;
}

function getCachedReply(key: string): CachedReply | null {
  const entry = RESPONSE_CACHE.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    RESPONSE_CACHE.delete(key);
    return null;
  }
  // Refresh LRU order
  RESPONSE_CACHE.delete(key);
  RESPONSE_CACHE.set(key, entry);
  return entry;
}

function setCachedReply(key: string, value: Omit<CachedReply, 'expiresAt'>): void {
  if (RESPONSE_CACHE.size >= CACHE_MAX_ENTRIES) {
    const oldestKey = RESPONSE_CACHE.keys().next().value;
    if (oldestKey) RESPONSE_CACHE.delete(oldestKey);
  }
  RESPONSE_CACHE.set(key, { ...value, expiresAt: Date.now() + CACHE_TTL_MS });
}

// Compact 10-module overview (always cheap to include)
const MODULES_OVERVIEW = MODULES.map(
  (m) => `Module ${m.number}: ${m.title} (${m.featureCount} lessons) — ${m.description}`
).join('\n');

const STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'for', 'to', 'in', 'of', 'with',
  'how', 'what', 'why', 'when', 'where', 'can', 'i', 'me', 'my', 'you', 'your', 'please',
  'tell', 'about', 'explain', 'does', 'do', 'are', 'be', 'should', 'would', 'could', 'from',
  'india', 'indian', 'money', 'finance', 'financial', 'give', 'help', 'best', 'simple',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

interface RetrievedContext {
  lessonsText: string;
  calculatorsText: string;
  sources: { label: string; url: string; authority?: string }[];
  relatedLessons: { id: string; number: number; title: string }[];
}

const DEFAULT_OFFICIAL_SOURCES = [
  { label: 'RBI Financial Education Portal', url: 'https://rbi.org.in/FinancialEducation/', authority: 'RBI' },
  { label: 'SEBI Investor Education', url: 'https://investor.sebi.gov.in/', authority: 'SEBI' },
  { label: 'National Cyber Crime Helpline (1930)', url: 'https://cybercrime.gov.in/', authority: 'MHA' },
];

// Keyword-based retrieval (RAG-lite) so every prompt sends only the most relevant lessons & official sources
function retrieveRelevantContext(query: string): RetrievedContext {
  const qLower = query.toLowerCase();
  const tokens = tokenize(query);

  const scoredLessons = FEATURES.map((feat) => {
    const titleLower = feat.title.toLowerCase();
    const summaryLower = feat.summary.toLowerCase();
    const catLower = feat.category.toLowerCase();
    let score = 0;

    if (qLower.includes(titleLower)) score += 12;
    for (const tok of tokens) {
      if (titleLower.includes(tok)) score += 5;
      else if (catLower.includes(tok)) score += 3;
      else if (summaryLower.includes(tok)) score += 2;
      else if (feat.overview.toLowerCase().includes(tok)) score += 1;
    }

    return { feat, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  const topLessons =
    scoredLessons.length > 0
      ? scoredLessons.map((s) => s.feat)
      : [];

  const lessonsText =
    topLessons.length > 0
      ? topLessons
          .map(
            (f) =>
              `- Lesson #${f.number} "${f.title}" (${f.level}): ${f.summary} Key tip: ${f.safetyTip}`
          )
          .join('\n')
      : 'No exact keyword match; answer generally using the 10-module overview and Indian financial literacy principles.';

  const scoredCalcs = CALCULATORS.map((c) => {
    const hay = `${c.title} ${c.shortTitle} ${c.description} ${c.category}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 3;
    }
    return { calc: c, score };
  })
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const calculatorsText =
    scoredCalcs.length > 0
      ? scoredCalcs.map((s) => `- ${s.calc.title}: ${s.calc.description}`).join('\n')
      : CALCULATORS.slice(0, 4).map((c) => `- ${c.title}: ${c.description}`).join('\n');

  // Gather deduplicated official reference links from matched lessons
  const seenUrls = new Set<string>();
  const sources: { label: string; url: string; authority?: string }[] = [];

  for (const lesson of topLessons) {
    for (const ref of lesson.references) {
      if (ref.url.startsWith('https://') && !seenUrls.has(ref.url)) {
        seenUrls.add(ref.url);
        sources.push({ label: ref.label, url: ref.url, authority: ref.authority });
      }
      if (sources.length >= 4) break;
    }
    if (sources.length >= 4) break;
  }

  // Fallback topical sources when query touches safety/scam/investment/tax
  if (sources.length === 0) {
    if (/\b(scam|fraud|otp|upi|hack|cyber|complaint|ombudsman)\b/i.test(query)) {
      sources.push(
        { label: 'Cyber Crime Reporting Portal (1930)', url: 'https://cybercrime.gov.in/', authority: 'MHA' },
        { label: 'RBI Complaint Management System', url: 'https://cms.rbi.org.in/', authority: 'RBI' },
        { label: 'NPCI UPI Safety & Info', url: 'https://www.npci.org.in/what-we-do/upi/product-overview', authority: 'NPCI' }
      );
    } else if (/\b(tax|itr|tds|gst|regime|deduction)\b/i.test(query)) {
      sources.push(
        { label: 'Income Tax e-Filing Portal', url: 'https://www.incometax.gov.in/', authority: 'CBDT' },
        { label: 'GST Portal', url: 'https://www.gst.gov.in/', authority: 'GSTN' }
      );
    } else {
      sources.push(...DEFAULT_OFFICIAL_SOURCES);
    }
  }

  return {
    lessonsText,
    calculatorsText,
    sources: sources.slice(0, 4),
    relatedLessons: topLessons.slice(0, 3).map((f) => ({
      id: f.id,
      number: f.number,
      title: f.title,
    })),
  };
}

interface SafeChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface SafeUserContext {
  language?: string;
  userName?: string;
  currentPage?: string;
  completedCount?: number;
  lifeStage?: string;
  ageGroup?: string;
  experience?: string;
  goals?: string[];
  weakModules?: string[];
  strongModules?: string[];
  overallScore?: number | null;
}

function sanitizeContext(rawCtx: unknown): SafeUserContext | undefined {
  if (!rawCtx || typeof rawCtx !== 'object') return undefined;
  const c = rawCtx as Record<string, unknown>;
  return {
    language: typeof c.language === 'string' ? c.language.slice(0, 8) : 'en',
    userName: typeof c.userName === 'string' ? c.userName.trim().slice(0, 40) : undefined,
    currentPage: typeof c.currentPage === 'string' ? c.currentPage.slice(0, 120) : undefined,
    lifeStage: typeof c.lifeStage === 'string' ? c.lifeStage.slice(0, 30) : undefined,
    ageGroup: typeof c.ageGroup === 'string' ? c.ageGroup.slice(0, 12) : undefined,
    experience: typeof c.experience === 'string' ? c.experience.slice(0, 24) : undefined,
    goals: Array.isArray(c.goals)
      ? c.goals.filter((v): v is string => typeof v === 'string').slice(0, 6).map((s) => s.slice(0, 30))
      : undefined,
    completedCount:
      typeof c.completedCount === 'number' && Number.isFinite(c.completedCount)
        ? Math.max(0, Math.min(95, Math.round(c.completedCount)))
        : undefined,
    overallScore:
      typeof c.overallScore === 'number' && Number.isFinite(c.overallScore)
        ? Math.max(0, Math.min(100, Math.round(c.overallScore)))
        : null,
    weakModules: Array.isArray(c.weakModules)
      ? c.weakModules.filter((v): v is string => typeof v === 'string').slice(0, 4).map((s) => s.slice(0, 60))
      : undefined,
    strongModules: Array.isArray(c.strongModules)
      ? c.strongModules.filter((v): v is string => typeof v === 'string').slice(0, 4).map((s) => s.slice(0, 60))
      : undefined,
  };
}

function sanitizeHistory(rawHistory: unknown): SafeChatTurn[] {
  const safeHistory: SafeChatTurn[] = [];
  if (!Array.isArray(rawHistory)) return safeHistory;
  for (const item of rawHistory.slice(-8)) {
    if (!item || typeof item !== 'object') continue;
    const role = (item as Record<string, unknown>).role;
    const text = (item as Record<string, unknown>).text;
    if ((role === 'user' || role === 'assistant') && typeof text === 'string' && text.trim()) {
      safeHistory.push({ role, text: text.trim().slice(0, 1200) });
    }
  }
  return safeHistory;
}

function buildSystemInstruction(userContext: SafeUserContext | undefined, retrieved: RetrievedContext): string {
  const langMap: Record<string, string> = {
    en: 'English',
    hi: 'Hindi (हिन्दी)',
    ta: 'Tamil (தமிழ்)',
    te: 'Telugu (తెలుగు)',
  };
  const preferredLang = langMap[userContext?.language ?? 'en'] ?? 'English';

  const progressLines: string[] = [];
  if (userContext?.userName) {
    progressLines.push(`Learner name: ${userContext.userName}.`);
  }
  if (userContext?.ageGroup || userContext?.lifeStage) {
    progressLines.push(
      `Stage: ${[userContext.lifeStage, userContext.ageGroup].filter(Boolean).join(', ')}.`
    );
  }
  if (userContext?.experience) {
    progressLines.push(`Self-reported comfort level: ${userContext.experience}.`);
  }
  if (userContext?.goals?.length) {
    progressLines.push(`Personal goals: ${userContext.goals.join(', ')}.`);
  }
  if (typeof userContext?.completedCount === 'number') {
    progressLines.push(`Completed lessons: ${userContext.completedCount}/95.`);
  }
  if (typeof userContext?.overallScore === 'number') {
    progressLines.push(`Latest assessment score: ${userContext.overallScore}%.`);
  }
  if (userContext?.weakModules?.length) {
    progressLines.push(`Focus modules: ${userContext.weakModules.join(', ')}.`);
  }
  if (userContext?.strongModules?.length) {
    progressLines.push(`Strongest modules: ${userContext.strongModules.join(', ')}.`);
  }
  if (userContext?.currentPage) {
    progressLines.push(`Current page: ${userContext.currentPage}.`);
  }

  return [
    'You are PocketSaathi AI — a friendly, intelligent, patient, and trustworthy robot learning companion inside PocketSaathi 2.0, an Indian financial literacy platform.',
    `Reply naturally in ${preferredLang} unless the user asks in another language.`,
    'Tailor examples and tone to the learner’s stage, goals, and comfort level when provided.',
    'Response rules (for speed & accuracy):',
    '- Start directly with a clear 1–2 sentence answer (answer-first).',
    '- Follow with 2–4 short bullet points, a quick Indian ₹ example, or simple steps.',
    '- Keep replies focused (~80–190 words unless the user asks for deep detail).',
    '- Never invent exact live interest rates, stock prices, tax slabs, dates, or regulatory figures if uncertain. Explicitly say when a rate/rule varies and suggest verifying on the official portal.',
    '- Clearly distinguish general financial education from personalized investment/tax/legal advice. You are NOT a SEBI-registered advisor, CA, lawyer, or bank official.',
    '- Never ask for or accept OTPs, UPI PINs, ATM PINs, passwords, CVVs, card numbers, Aadhaar, or PAN.',
    '- If scam/fraud is mentioned, immediately mention Cyber Crime Helpline 1930 / cybercrime.gov.in and freezing the account via the bank.',
    progressLines.length > 0 ? `\nLearner Context:\n${progressLines.join('\n')}` : '',
    `\nPocketSaathi 10 Modules Overview:\n${MODULES_OVERVIEW}`,
    `\nMost Relevant PocketSaathi Lessons for this Question:\n${retrieved.lessonsText}`,
    `\nRelevant Interactive Calculators:\n${retrieved.calculatorsText}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function buildChatContents(safeHistory: SafeChatTurn[], rawMessage: string) {
  return [
    ...safeHistory.map((turn) => ({
      role: turn.role === 'assistant' ? ('model' as const) : ('user' as const),
      parts: [{ text: turn.text }],
    })),
    { role: 'user' as const, parts: [{ text: rawMessage }] },
  ];
}

function classifyGeminiError(err: unknown): { status: number; code: string; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  const lower = rawMessage.toLowerCase();

  if (lower.includes('403') || lower.includes('permission_denied') || lower.includes('api_key_invalid') || lower.includes('invalid api key')) {
    return {
      status: 403,
      code: 'API_KEY_INVALID',
      message: 'The server Gemini API key was rejected. Please check GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return {
      status: 429,
      code: 'RATE_LIMITED',
      message: 'Gemini API quota or rate limit was reached. Please wait a moment and try again.',
    };
  }
  if (lower.includes('404') || lower.includes('not_found')) {
    return {
      status: 404,
      code: 'MODEL_NOT_FOUND',
      message: `The configured model (${MODEL_NAME}) was not found on this API endpoint.`,
    };
  }
  return {
    status: 502,
    code: 'UPSTREAM_ERROR',
    message: 'Unable to reach PocketSaathi AI service right now. Please try again shortly.',
  };
}

// Health / configuration status endpoint (never exposes secrets!)
app.get('/api/ai/status', (_req, res) => {
  const configured = getApiKey() !== null;
  res.json({
    configured,
    verified: configured && lastVerifiedAt !== null,
    provider: 'Gemini API (server-side)',
    model: MODEL_NAME,
    streaming: true,
    cacheEntries: RESPONSE_CACHE.size,
    lastVerifiedAt,
    lastVerificationError: configured ? lastVerificationError : null,
    persistenceMode: 'firebase-and-local',
  });
});

// Explicit live connection test triggered by verified user action
app.post('/api/ai/test', requireVerifiedUser, async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const uid = (req as express.Request & { verifiedUser?: VerifiedUser }).verifiedUser?.uid || 'anon';
  if (!checkRateLimit(`test:ip:${ip}`, 10) || !checkRateLimit(`test:uid:${uid}`, 8)) {
    res.status(429).json({
      ok: false,
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many requests. Please wait a minute before testing again.',
    });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    lastVerifiedAt = null;
    lastVerificationError = 'GEMINI_API_KEY is not configured on the server.';
    res.status(503).json({
      ok: false,
      code: 'AI_NOT_CONFIGURED',
      message: 'GEMINI_API_KEY is not configured on the server yet. Add it in your server environment (.env) to enable live AI responses.',
    });
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: 'Reply with exactly: OK',
      config: {
        temperature: 0,
        maxOutputTokens: 16,
      },
    });
    const text = response.text?.trim() ?? '';
    if (!text) {
      throw new Error('Empty response from Gemini API');
    }
    lastVerifiedAt = new Date().toISOString();
    lastVerificationError = null;
    res.json({
      ok: true,
      model: MODEL_NAME,
      lastVerifiedAt,
      message: 'Live connection to Gemini API verified successfully.',
    });
  } catch (err) {
    const info = classifyGeminiError(err);
    lastVerifiedAt = null;
    lastVerificationError = info.message;
    console.error('[PocketSaathi AI Test Error]', err instanceof Error ? err.message : err);
    res.status(info.status).json({
      ok: false,
      code: info.code,
      message: info.message,
    });
  }
});

// In-memory cache for translated UI/lesson strings
const TRANSLATION_CACHE = new Map<string, string>();
const TRANSLATION_CACHE_MAX = 2000;

app.post('/api/translate', requireVerifiedUser, async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const uid = (req as express.Request & { verifiedUser?: VerifiedUser }).verifiedUser?.uid || 'anon';
  if (!checkRateLimit(`tr:ip:${ip}`, 40) || !checkRateLimit(`tr:uid:${uid}`, 30)) {
    res.status(429).json({ error: 'RATE_LIMITED', message: 'Too many requests.' });
    return;
  }

  const body = req.body as Record<string, unknown> | undefined;
  const targetLanguage =
    body?.targetLanguage === 'hi' || body?.targetLanguage === 'ta' || body?.targetLanguage === 'te'
      ? body.targetLanguage
      : null;
  const rawTexts = Array.isArray(body?.texts) ? body.texts : [];

  if (!targetLanguage || rawTexts.length === 0) {
    res.status(400).json({ error: 'INVALID_PAYLOAD', message: 'Provide targetLanguage (hi/ta/te) and texts array.' });
    return;
  }

  const texts = rawTexts
    .slice(0, 24)
    .map((t) => (typeof t === 'string' ? t.trim().slice(0, 1400) : ''));

  const results: string[] = new Array(texts.length).fill('');
  const missingIndices: number[] = [];
  const missingTexts: string[] = [];

  texts.forEach((txt, idx) => {
    if (!txt) {
      results[idx] = '';
      return;
    }
    const cacheKey = `${targetLanguage}::${txt}`;
    const hit = TRANSLATION_CACHE.get(cacheKey);
    if (hit) {
      results[idx] = hit;
    } else {
      missingIndices.push(idx);
      missingTexts.push(txt);
    }
  });

  if (missingTexts.length === 0) {
    res.json({ translations: results, cached: true });
    return;
  }

  const client = getGeminiClient();
  if (!client) {
    res.status(503).json({
      translations: texts,
      fallback: true,
      error: 'AI_NOT_CONFIGURED',
      message: 'GEMINI_API_KEY is not configured on the server; dynamic translation is unavailable.',
    });
    return;
  }

  const langNames: Record<string, string> = {
    hi: 'Hindi (Devanagari script, natural everyday Indian Hindi)',
    ta: 'Tamil (Tamil script, clear everyday Tamil)',
    te: 'Telugu (Telugu script, clear everyday Telugu)',
  };

  try {
    const prompt = [
      `Translate the following JSON array of financial education strings from English into ${langNames[targetLanguage]}.`,
      'Preserve numbers, ₹ symbols, percentages, acronyms (UPI, SIP, EMI, PPF, FD, RD, RBI, SEBI, IRDAI, PFRDA, OTP, PAN, CIBIL, NPCI), and PocketSaathi brand name accurately.',
      'Return ONLY a valid JSON array of strings of the EXACT same length and order. Do not include markdown fences or extra commentary.',
      JSON.stringify(missingTexts),
    ].join('\n');

    const response = await client.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction:
          'You are a precise Indian financial education translator. Output strictly a JSON array of translated strings with no extra text.',
        temperature: 0.2,
      },
    });

    let rawReply = (response.text ?? '').trim();
    rawReply = rawReply.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();

    let parsed: unknown = null;
    try {
      parsed = JSON.parse(rawReply);
    } catch {
      const start = rawReply.indexOf('[');
      const end = rawReply.lastIndexOf(']');
      if (start >= 0 && end > start) {
        try {
          parsed = JSON.parse(rawReply.slice(start, end + 1));
        } catch (parseErr) {
          console.warn('[PocketSaathi Translate Parse Error]', parseErr instanceof Error ? parseErr.message : parseErr);
        }
      }
    }

    if (Array.isArray(parsed) && parsed.length === missingTexts.length) {
      missingTexts.forEach((orig, i) => {
        const val = parsed![i];
        const translated = typeof val === 'string' && val.trim() ? val.trim() : orig;
        results[missingIndices[i]] = translated;
        if (TRANSLATION_CACHE.size >= TRANSLATION_CACHE_MAX) {
          const oldest = TRANSLATION_CACHE.keys().next().value;
          if (oldest) TRANSLATION_CACHE.delete(oldest);
        }
        TRANSLATION_CACHE.set(`${targetLanguage}::${orig}`, translated);
      });
      res.json({ translations: results, cached: false });
      return;
    }

    console.warn(`[PocketSaathi Translate Mismatch] expected ${missingTexts.length} items, got raw len=${rawReply.length}`);
    missingIndices.forEach((idx, i) => {
      results[idx] = missingTexts[i];
    });
    res.status(502).json({
      translations: results,
      fallback: true,
      error: 'TRANSLATION_MISMATCH',
      message: 'Translation output could not be parsed accurately.',
    });
  } catch (err) {
    console.error('Translation endpoint error:', err instanceof Error ? err.message : err);
    missingIndices.forEach((idx, i) => {
      results[idx] = missingTexts[i];
    });
    res.status(502).json({
      translations: results,
      fallback: true,
      error: 'TRANSLATION_ERROR',
      message: 'Translation service is temporarily unavailable.',
    });
  }
});

// Fast SSE Streaming Chat Endpoint (primary, auth-protected)
app.post('/api/chat/stream', requireVerifiedUser, async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const uid = (req as express.Request & { verifiedUser?: VerifiedUser }).verifiedUser?.uid || 'anon';
  if (!checkRateLimit(`chat:ip:${ip}`, 20) || !checkRateLimit(`chat:uid:${uid}`, 15)) {
    res.status(429).json({
      error: 'TOO_MANY_REQUESTS',
      message: 'You are sending messages too quickly. Please wait a minute and try again.',
    });
    return;
  }

  const body = req.body as Record<string, unknown> | undefined;
  const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
  if (!rawMessage) {
    res.status(400).json({ error: 'INVALID_MESSAGE', message: 'Please enter a question before sending.' });
    return;
  }
  if (rawMessage.length > 2000) {
    res.status(400).json({ error: 'MESSAGE_TOO_LONG', message: 'Please keep your question under 2,000 characters.' });
    return;
  }

  const safeHistory = sanitizeHistory(body?.history);
  const safeContext = sanitizeContext(body?.context);
  const language = safeContext?.language ?? 'en';
  const retrieved = retrieveRelevantContext(rawMessage);

  const canUseCache = safeHistory.length === 0 && !/my score|my progress|recommend|for me/i.test(rawMessage);
  const cacheKey = normalizeCacheKey(rawMessage, language);

  if (canUseCache) {
    const cached = getCachedReply(cacheKey);
    if (cached) {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no',
      });
      res.write(`data: ${JSON.stringify({ type: 'delta', text: cached.reply })}\n\n`);
      res.write(
        `data: ${JSON.stringify({
          type: 'done',
          model: cached.model,
          cached: true,
          sources: cached.sources,
          relatedLessons: cached.relatedLessons,
        })}\n\n`
      );
      res.end();
      return;
    }
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI_NOT_CONFIGURED',
      message:
        'Live AI is not configured yet because GEMINI_API_KEY is not set on the server. Add GEMINI_API_KEY in your server environment (.env), or use the offline Ask FAQ page.',
    });
    return;
  }

  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  });

  let clientClosed = false;
  req.on('close', () => {
    clientClosed = true;
  });

  const emit = (payload: Record<string, unknown>) => {
    if (!clientClosed && !res.writableEnded) {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    }
  };

  try {
    const systemInstruction = buildSystemInstruction(safeContext, retrieved);
    const contents = buildChatContents(safeHistory, rawMessage);

    const stream = await ai.models.generateContentStream({
      model: MODEL_NAME,
      contents,
      config: {
        systemInstruction,
        temperature: 0.4,
        maxOutputTokens: 1024,
      },
    });

    let fullText = '';
    for await (const chunk of stream) {
      if (clientClosed) break;
      const chunkText = chunk.text ?? '';
      if (chunkText) {
        fullText += chunkText;
        emit({ type: 'delta', text: chunkText });
      }
    }

    const finalReply = fullText.trim();
    if (!finalReply) {
      emit({
        type: 'error',
        code: 'EMPTY_RESPONSE',
        message: 'PocketSaathi AI returned an empty reply. Please rephrase your question and try again.',
      });
    } else {
      lastVerifiedAt = new Date().toISOString();
      lastVerificationError = null;
      if (canUseCache) {
        setCachedReply(cacheKey, {
          reply: finalReply,
          model: MODEL_NAME,
          sources: retrieved.sources,
          relatedLessons: retrieved.relatedLessons,
        });
      }
      emit({
        type: 'done',
        model: MODEL_NAME,
        cached: false,
        sources: retrieved.sources,
        relatedLessons: retrieved.relatedLessons,
        verifiedAt: lastVerifiedAt,
      });
    }
  } catch (err) {
    const info = classifyGeminiError(err);
    lastVerificationError = info.message;
    console.error('[PocketSaathi /api/chat/stream Error]', err instanceof Error ? err.message : err);
    emit({
      type: 'error',
      code: info.code,
      message: info.message,
    });
  } finally {
    if (!res.writableEnded) {
      res.end();
    }
  }
});

// Standard non-streaming fallback endpoint (auth-protected)
app.post('/api/chat', requireVerifiedUser, async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const uid = (req as express.Request & { verifiedUser?: VerifiedUser }).verifiedUser?.uid || 'anon';
  if (!checkRateLimit(`chat:ip:${ip}`, 20) || !checkRateLimit(`chat:uid:${uid}`, 15)) {
    res.status(429).json({
      error: 'TOO_MANY_REQUESTS',
      message: 'You are sending messages too quickly. Please wait a minute and try again.',
    });
    return;
  }

  const body = req.body as Record<string, unknown> | undefined;
  const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';
  if (!rawMessage) {
    res.status(400).json({ error: 'INVALID_MESSAGE', message: 'Please enter a question before sending.' });
    return;
  }
  if (rawMessage.length > 2000) {
    res.status(400).json({ error: 'MESSAGE_TOO_LONG', message: 'Please keep your question under 2,000 characters.' });
    return;
  }

  const safeHistory = sanitizeHistory(body?.history);
  const safeContext = sanitizeContext(body?.context);
  const language = safeContext?.language ?? 'en';
  const retrieved = retrieveRelevantContext(rawMessage);

  const canUseCache = safeHistory.length === 0 && !/my score|my progress|recommend|for me/i.test(rawMessage);
  const cacheKey = normalizeCacheKey(rawMessage, language);

  if (canUseCache) {
    const cached = getCachedReply(cacheKey);
    if (cached) {
      res.json({
        reply: cached.reply,
        model: cached.model,
        cached: true,
        sources: cached.sources,
        relatedLessons: cached.relatedLessons,
      });
      return;
    }
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'AI_NOT_CONFIGURED',
      message:
        'Live AI is not configured yet because GEMINI_API_KEY is not set on the server. Add GEMINI_API_KEY in your server environment (.env), or use the offline Ask FAQ page while offline.',
    });
    return;
  }

  try {
    const systemInstruction = buildSystemInstruction(safeContext, retrieved);
    const contents = buildChatContents(safeHistory, rawMessage);

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents,
      config: {
        systemInstruction,
        temperature: 0.4,
        maxOutputTokens: 1024,
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      res.status(502).json({
        error: 'EMPTY_RESPONSE',
        message: 'PocketSaathi AI returned an empty reply. Please rephrase your question and try again.',
      });
      return;
    }

    lastVerifiedAt = new Date().toISOString();
    lastVerificationError = null;
    if (canUseCache) {
      setCachedReply(cacheKey, {
        reply,
        model: MODEL_NAME,
        sources: retrieved.sources,
        relatedLessons: retrieved.relatedLessons,
      });
    }

    res.json({
      reply,
      model: MODEL_NAME,
      cached: false,
      sources: retrieved.sources,
      relatedLessons: retrieved.relatedLessons,
      verifiedAt: lastVerifiedAt,
    });
  } catch (err) {
    const info = classifyGeminiError(err);
    lastVerificationError = info.message;
    console.error('[PocketSaathi /api/chat Error]', err instanceof Error ? err.message : err);
    res.status(info.status).json({
      error: info.code,
      message: info.message,
    });
  }
});

// --- Feedback & Server-Secured Admin Endpoints ---

interface ServerFeedbackRecord {
  id: string;
  category: 'feedback' | 'bug' | 'suggestion' | 'contact';
  name: string;
  userEmail?: string;
  uid?: string;
  subject: string;
  message: string;
  status: 'new' | 'reviewed' | 'resolved';
  createdAt: string;
}

const serverFeedbackInbox: ServerFeedbackRecord[] = [];
const MAX_SERVER_FEEDBACK = 200;

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL?.trim() || 'javvajiseshukumar123@gmail.com').toLowerCase();

function getPublicFirebaseWebApiKey(): string | null {
  try {
    const cfgPath = path.resolve(__dirname, 'firebase-applet-config.json');
    if (!fs.existsSync(cfgPath)) return null;
    const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf-8')) as { apiKey?: string };
    return typeof raw.apiKey === 'string' && raw.apiKey.trim() ? raw.apiKey.trim() : null;
  } catch {
    return null;
  }
}

interface VerifiedUser {
  uid: string;
  email: string;
}

async function verifyFirebaseIdToken(req: express.Request): Promise<VerifiedUser | null> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const idToken = authHeader.slice(7).trim();
  if (!idToken || idToken.length > 4096) {
    return null;
  }
  const webApiKey = getPublicFirebaseWebApiKey();
  if (!webApiKey) {
    return null;
  }

  try {
    const lookupRes = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(webApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!lookupRes.ok) {
      return null;
    }
    const data = (await lookupRes.json()) as {
      users?: Array<{ localId?: string; email?: string; emailVerified?: boolean }>;
    };
    const u = data.users?.[0];
    if (!u || !u.localId || !u.email || u.emailVerified !== true) {
      return null;
    }
    return { uid: u.localId, email: u.email.toLowerCase() };
  } catch {
    return null;
  }
}

async function requireVerifiedUser(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): Promise<void> {
  const verified = await verifyFirebaseIdToken(req);
  if (!verified) {
    res.status(401).json({
      error: 'UNAUTHORIZED',
      code: 'UNAUTHORIZED',
      message: 'Please sign in with a verified email account to use PocketSaathi AI and live translation.',
    });
    return;
  }
  (req as express.Request & { verifiedUser?: VerifiedUser }).verifiedUser = verified;
  next();
}

async function requireAdmin(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
): Promise<void> {
  const verified = await verifyFirebaseIdToken(req);
  if (!verified) {
    res.status(401).json({
      error: 'UNAUTHORIZED',
      message: 'Please sign in with a verified Google account to access admin resources.',
    });
    return;
  }
  if (verified.email !== ADMIN_EMAIL) {
    res.status(403).json({
      error: 'FORBIDDEN',
      message: 'Your account does not have administrator privileges for PocketSaathi.',
    });
    return;
  }
  (req as express.Request & { adminUser?: VerifiedUser }).adminUser = verified;
  next();
}

const VALID_FEEDBACK_CATEGORIES = new Set(['feedback', 'bug', 'suggestion', 'contact']);
const VALID_FEEDBACK_STATUSES = new Set(['new', 'reviewed', 'resolved']);

app.post('/api/feedback', async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  if (!checkRateLimit(`fb:${ip}`, 10)) {
    res.status(429).json({
      error: 'TOO_MANY_REQUESTS',
      message: 'Too many submissions in a short time. Please wait a minute and try again.',
    });
    return;
  }

  const body = req.body as Record<string, unknown> | undefined;
  const rawCategory = typeof body?.category === 'string' ? body.category.trim().toLowerCase() : 'feedback';
  const category = VALID_FEEDBACK_CATEGORIES.has(rawCategory)
    ? (rawCategory as ServerFeedbackRecord['category'])
    : 'feedback';
  const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 60) : 'Guest Learner';
  const subject = typeof body?.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  const verified = await verifyFirebaseIdToken(req);
  const userEmail = verified?.email;
  const uid = verified?.uid;

  if (subject.length < 3 || subject.length > 120) {
    res.status(400).json({
      error: 'INVALID_SUBJECT',
      message: 'Subject must be between 3 and 120 characters.',
    });
    return;
  }
  if (message.length < 10 || message.length > 2000) {
    res.status(400).json({
      error: 'INVALID_MESSAGE',
      message: 'Message must be between 10 and 2,000 characters.',
    });
    return;
  }

  const record: ServerFeedbackRecord = {
    id: `srvfb-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    category,
    name: name || 'Guest Learner',
    userEmail,
    uid,
    subject,
    message,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  serverFeedbackInbox.unshift(record);
  if (serverFeedbackInbox.length > MAX_SERVER_FEEDBACK) {
    serverFeedbackInbox.length = MAX_SERVER_FEEDBACK;
  }

  res.status(201).json({
    ok: true,
    id: record.id,
    createdAt: record.createdAt,
  });
});

app.get('/api/admin/overview', requireAdmin, (req, res) => {
  const adminUser = (req as express.Request & { adminUser?: VerifiedUser }).adminUser;
  const configured = getApiKey() !== null;
  res.json({
    adminEmail: adminUser?.email ?? ADMIN_EMAIL,
    curriculum: {
      modules: MODULES.length,
      lessons: FEATURES.length,
      quizzes: QUIZ_PACKS.length,
      assessmentQuestions: ASSESSMENT_QUESTIONS.length,
      calculators: CALCULATORS.length,
      builtInFaqs: FAQ_ITEMS.length,
    },
    ai: {
      configured,
      verified: configured && lastVerifiedAt !== null,
      model: MODEL_NAME,
      cacheEntries: RESPONSE_CACHE.size,
      lastVerifiedAt,
    },
    serverFeedback: {
      total: serverFeedbackInbox.length,
      unread: serverFeedbackInbox.filter((f) => f.status === 'new').length,
      storageNote: 'Guest server submissions are held in bounded memory and reset on server restart. Signed-in submissions persist in Firestore.',
    },
  });
});

app.get('/api/admin/feedback', requireAdmin, (_req, res) => {
  res.json({ items: serverFeedbackInbox });
});

app.patch('/api/admin/feedback/:id', requireAdmin, (req, res) => {
  const id = req.params.id;
  const rawStatus = typeof req.body?.status === 'string' ? req.body.status.trim().toLowerCase() : '';
  if (!VALID_FEEDBACK_STATUSES.has(rawStatus)) {
    res.status(400).json({ error: 'INVALID_STATUS', message: 'Status must be new, reviewed, or resolved.' });
    return;
  }
  const idx = serverFeedbackInbox.findIndex((item) => item.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Feedback entry not found.' });
    return;
  }
  serverFeedbackInbox[idx].status = rawStatus as ServerFeedbackRecord['status'];
  res.json({ ok: true, item: serverFeedbackInbox[idx] });
});

app.delete('/api/admin/feedback/:id', requireAdmin, (req, res) => {
  const id = req.params.id;
  const idx = serverFeedbackInbox.findIndex((item) => item.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'NOT_FOUND', message: 'Feedback entry not found.' });
    return;
  }
  serverFeedbackInbox.splice(idx, 1);
  res.json({ ok: true });
});

// Mount Vite middleware in development or serve built static files in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  // Never swallow unknown /api/* requests into the SPA HTML fallback
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'NOT_FOUND', message: 'API endpoint not found.' });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    } else {
      app.get('*', (_req, res) => {
        res.status(500).send('Application build not found. Run npm run build first.');
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PocketSaathi 2.0 server running on http://0.0.0.0:${PORT}`);
    console.log(`Gemini API key configured: ${getApiKey() ? 'yes' : 'no (set GEMINI_API_KEY in Settings > Secrets)'}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
