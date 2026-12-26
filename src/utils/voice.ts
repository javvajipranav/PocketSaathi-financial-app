import type { Language } from '../types';

export const SPEECH_LANG_MAP: Record<Language, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  ta: 'ta-IN',
  te: 'te-IN',
};

let globalVoiceEnabled = true;

export function setGlobalVoiceEnabled(enabled: boolean): void {
  globalVoiceEnabled = enabled;
  if (!enabled) {
    stopSpeaking();
  }
}

export function isGlobalVoiceEnabled(): boolean {
  return globalVoiceEnabled;
}

export function isTtsSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isTtsSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}

export function speakText(
  text: string,
  language: Language,
  options?: {
    rate?: number;
    force?: boolean;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): boolean {
  if (!options?.force && !globalVoiceEnabled) return false;
  if (!isTtsSupported() || !text.trim()) return false;
  try {
    stopSpeaking();
    const cleaned = text
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/[#*_]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 1800);

    const utterance = new SpeechSynthesisUtterance(cleaned);
    const targetTag = SPEECH_LANG_MAP[language] ?? 'en-IN';
    utterance.lang = targetTag;
    utterance.rate = options?.rate ?? 1;

    const voices = window.speechSynthesis.getVoices();
    const exactVoice = voices.find((v) => v.lang.toLowerCase() === targetTag.toLowerCase());
    const prefixVoice = voices.find((v) => v.lang.toLowerCase().startsWith(language));
    if (exactVoice || prefixVoice) {
      utterance.voice = exactVoice ?? prefixVoice ?? null;
    }

    utterance.onstart = () => options?.onStart?.();
    utterance.onend = () => options?.onEnd?.();
    utterance.onerror = () => options?.onError?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options?.onError?.();
    return false;
  }
}
