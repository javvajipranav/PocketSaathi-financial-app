import { useEffect, useState } from 'react';
import type { Language } from '../types';
import { auth } from './firebase';

const CACHE_KEY = 'pocketsaathi_v2_i18n_cache';
const MAX_CACHE_ENTRIES = 600;

let lastTranslationWarning: string | null = null;
const warningListeners = new Set<(warning: string | null) => void>();

function setTranslationWarning(msg: string | null): void {
  if (lastTranslationWarning === msg) return;
  lastTranslationWarning = msg;
  warningListeners.forEach((fn) => fn(msg));
}

export function getLastTranslationWarning(): string | null {
  return lastTranslationWarning;
}

export function subscribeTranslationWarning(listener: (warning: string | null) => void): () => void {
  warningListeners.add(listener);
  listener(lastTranslationWarning);
  return () => {
    warningListeners.delete(listener);
  };
}

let memoryCache: Map<string, string> | null = null;
const pendingQueues = new Map<Language, Map<string, Array<(translated: string) => void>>>();
const flushTimers = new Map<Language, number>();

function ensureCache(): Map<string, string> {
  if (memoryCache) return memoryCache;
  memoryCache = new Map();
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const obj = JSON.parse(raw) as Record<string, string>;
      for (const [k, v] of Object.entries(obj)) {
        if (typeof v === 'string') {
          memoryCache.set(k, v);
        }
      }
    }
  } catch {
    // Ignore storage errors
  }
  return memoryCache;
}

let persistTimer: number | null = null;
function schedulePersist(): void {
  if (persistTimer !== null) return;
  persistTimer = window.setTimeout(() => {
    persistTimer = null;
    try {
      const cache = ensureCache();
      while (cache.size > MAX_CACHE_ENTRIES) {
        const oldest = cache.keys().next().value;
        if (!oldest) break;
        cache.delete(oldest);
      }
      const obj: Record<string, string> = {};
      cache.forEach((v, k) => {
        obj[k] = v;
      });
      localStorage.setItem(CACHE_KEY, JSON.stringify(obj));
    } catch {
      // Ignore quota errors
    }
  }, 600);
}

function makeKey(lang: Language, text: string): string {
  return `${lang}::${text}`;
}

export function getCachedTranslation(lang: Language, text: string): string | null {
  if (lang === 'en' || !text.trim()) return text;
  const cache = ensureCache();
  return cache.get(makeKey(lang, text)) ?? null;
}

async function flushLanguageBatch(lang: Language): Promise<void> {
  const queue = pendingQueues.get(lang);
  if (!queue || queue.size === 0) return;

  // Pull up to 24 texts per request to keep payload crisp and fast
  const allKeys = Array.from(queue.keys());
  const chunk = allKeys.slice(0, 24);
  const chunkCallbacks = new Map<string, Array<(translated: string) => void>>();
  for (const text of chunk) {
    chunkCallbacks.set(text, queue.get(text) ?? []);
    queue.delete(text);
  }

  // Schedule another flush if more remain
  if (queue.size > 0) {
    const t = window.setTimeout(() => {
      flushTimers.delete(lang);
      void flushLanguageBatch(lang);
    }, 120);
    flushTimers.set(lang, t);
  }

  // Short-circuit when signed out / unverified so switching languages never spams 401 requests
  if (!auth.currentUser?.emailVerified) {
    setTranslationWarning('Dynamic translation requires verified sign-in and a configured server Gemini API key.');
    chunk.forEach((original) => {
      const cbs = chunkCallbacks.get(original) ?? [];
      cbs.forEach((cb) => cb(original));
    });
    return;
  }

  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    try {
      const token = await auth.currentUser.getIdToken();
      if (token) headers.Authorization = `Bearer ${token}`;
    } catch {
      // Proceed without token; server will return 401 cleanly
    }
    const resp = await fetch('/api/translate', {
      method: 'POST',
      headers,
      body: JSON.stringify({ targetLanguage: lang, texts: chunk }),
    });
    if (!resp.ok) {
      const errBody = (await resp.json().catch(() => ({}))) as { message?: string };
      const msg = errBody.message || `HTTP ${resp.status}`;
      setTranslationWarning(msg);
      throw new Error(msg);
    }
    setTranslationWarning(null);
    const data = (await resp.json()) as { translations?: string[] };
    const results = Array.isArray(data.translations) ? data.translations : [];
    const cache = ensureCache();

    chunk.forEach((original, idx) => {
      const translated =
        typeof results[idx] === 'string' && results[idx].trim()
          ? results[idx].trim()
          : original;
      if (translated !== original) {
        cache.set(makeKey(lang, original), translated);
      }
      const cbs = chunkCallbacks.get(original) ?? [];
      cbs.forEach((cb) => cb(translated));
    });
    schedulePersist();
  } catch (err) {
    if (!lastTranslationWarning) {
      setTranslationWarning(
        err instanceof Error && err.message ? err.message : 'Dynamic translation is currently unavailable.'
      );
    }
    // Graceful fallback: keep original text on transient network error
    chunk.forEach((original) => {
      const cbs = chunkCallbacks.get(original) ?? [];
      cbs.forEach((cb) => cb(original));
    });
  }
}

export function requestTranslation(
  lang: Language,
  text: string,
  callback: (translated: string) => void
): () => void {
  if (lang === 'en' || !text.trim()) {
    callback(text);
    return () => {};
  }

  const cached = getCachedTranslation(lang, text);
  if (cached !== null) {
    callback(cached);
    return () => {};
  }

  let queue = pendingQueues.get(lang);
  if (!queue) {
    queue = new Map();
    pendingQueues.set(lang, queue);
  }
  const existing = queue.get(text) ?? [];
  existing.push(callback);
  queue.set(text, existing);

  if (!flushTimers.has(lang)) {
    const timer = window.setTimeout(() => {
      flushTimers.delete(lang);
      void flushLanguageBatch(lang);
    }, 55);
    flushTimers.set(lang, timer);
  }

  return () => {
    const q = pendingQueues.get(lang);
    const list = q?.get(text);
    if (list) {
      const filtered = list.filter((fn) => fn !== callback);
      if (filtered.length > 0) q!.set(text, filtered);
      else q!.delete(text);
    }
  };
}

/**
 * Translates an array of UI/lesson strings into the active language via cached batching.
 * Returns English immediately when language === 'en'.
 */
export function useTranslatedList(texts: string[], lang: Language): {
  items: string[];
  loading: boolean;
} {
  const joinedKey = `${lang}::${texts.join('\u0001')}`;
  const [items, setItems] = useState<string[]>(() =>
    lang === 'en' ? texts : texts.map((t) => getCachedTranslation(lang, t) ?? t)
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (lang === 'en') {
      setItems(texts);
      setLoading(false);
      return;
    }

    const initial = texts.map((t) => getCachedTranslation(lang, t) ?? t);
    setItems(initial);

    const missingIndices = texts
      .map((t, idx) => (t.trim() && getCachedTranslation(lang, t) === null ? idx : -1))
      .filter((i) => i >= 0);

    if (missingIndices.length === 0) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    let remaining = missingIndices.length;
    setLoading(true);
    const cleanups: Array<() => void> = [];

    for (const idx of missingIndices) {
      const original = texts[idx];
      const cancel = requestTranslation(lang, original, (translated) => {
        if (cancelled) return;
        setItems((prev) => {
          const next = [...prev];
          next[idx] = translated;
          return next;
        });
        remaining -= 1;
        if (remaining <= 0) {
          setLoading(false);
        }
      });
      cleanups.push(cancel);
    }

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [joinedKey]);

  return { items, loading };
}

export function useTranslatedText(text: string, lang: Language): string {
  const { items } = useTranslatedList([text], lang);
  return items[0] ?? text;
}

export function clearTranslationCache(): void {
  memoryCache = new Map();
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {
    // Ignore
  }
}
