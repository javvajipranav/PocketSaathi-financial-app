import { useState } from 'react';
import { Check, Eye, Globe, Moon, ShieldCheck, Sun, Trash2, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGE_LABELS } from '../data/i18n';
import { clearTranslationCache } from '../lib/translator';
import { playSound } from '../utils/sound';
import type { FontScale, Language } from '../types';

export function SettingsPage() {
  const {
    state,
    t,
    setLanguage,
    setTheme,
    setSoundEnabled,
    setSfxEnabled,
    setVoiceEnabled,
    setFontScale,
    setReducedMotion,
    setHighContrast,
    resetAllData,
  } = useApp();

  const [cacheCleared, setCacheCleared] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const handleClearCache = () => {
    clearTranslationCache();
    playSound('notify');
    setCacheCleared(true);
    window.setTimeout(() => setCacheCleared(false), 2000);
  };

  const handleReset = async () => {
    await resetAllData();
    setConfirmReset(false);
    setResetDone(true);
    playSound('notify');
    window.setTimeout(() => setResetDone(false), 2400);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <header className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
          {t.navSettings}
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          {t.settingsTitle}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5">{t.settingsSubtitle}</p>
      </header>

      {/* Language */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <Globe className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-base font-bold">{t.languageLabel}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.settingsLangDesc}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(['en', 'hi', 'ta', 'te'] as Language[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => {
                playSound('click');
                setLanguage(lang);
              }}
              className={`px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
                state.language === lang
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/45 text-emerald-800 dark:text-emerald-300 ring-2 ring-emerald-500/30'
                  : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
              }`}
            >
              {LANGUAGE_LABELS[lang]}
            </button>
          ))}
        </div>
      </section>

      {/* Theme */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          {state.theme === 'dark' ? (
            <Moon className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
          ) : (
            <Sun className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          )}
          <div>
            <h2 className="font-display text-base font-bold">Appearance</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.settingsThemeDesc}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 max-w-md">
          <button
            type="button"
            onClick={() => { playSound('click'); setTheme('light'); }}
            className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
              state.theme === 'light'
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <Sun className="w-4 h-4" /> {t.lightMode}
          </button>
          <button
            type="button"
            onClick={() => { playSound('click'); setTheme('dark'); }}
            className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
              state.theme === 'dark'
                ? 'border-emerald-500 bg-emerald-950/50 text-emerald-300'
                : 'border-slate-200 dark:border-slate-700'
            }`}
          >
            <Moon className="w-4 h-4" /> {t.darkMode}
          </button>
        </div>
      </section>

      {/* Sound Effects */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3 max-w-lg">
            {state.soundEnabled ? (
              <Volume2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <VolumeX className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            )}
            <div>
              <h2 className="font-display text-base font-bold">{t.soundLabel}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.settingsSoundDesc}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundEnabled(!state.soundEnabled)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                state.soundEnabled
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              {state.soundEnabled ? t.soundOn : t.soundOff}
            </button>
            {state.soundEnabled && (
              <button
                type="button"
                onClick={() => playSound('achievement', true)}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Preview Sound
              </button>
            )}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100">UI &amp; Game Sound Effects</p>
              <p className="text-[11px] text-slate-500">Buttons, coins, robot chirps &amp; rewards</p>
            </div>
            <button
              type="button"
              onClick={() => setSfxEnabled(!state.sfxEnabled)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                state.sfxEnabled
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {state.sfxEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
          <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100">Voice Read-Aloud (TTS)</p>
              <p className="text-[11px] text-slate-500">Lesson &amp; AI assistant spoken playback</p>
            </div>
            <button
              type="button"
              onClick={() => setVoiceEnabled(!state.voiceEnabled)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                state.voiceEnabled
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {state.voiceEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
          {t.settingsMotionNote}
        </p>
      </section>

      {/* Accessibility */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
        <div className="flex items-start gap-3">
          <Eye className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-base font-bold">Accessibility &amp; Readability</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Adjust text size, motion intensity, and visual contrast across all PocketSaathi pages.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Text Size</p>
          <div className="grid grid-cols-3 gap-2.5 max-w-md">
            {([
              ['normal', 'Standard (100%)'],
              ['large', 'Large (112%)'],
              ['xl', 'Extra Large (125%)'],
            ] as Array<[FontScale, string]>).map(([scale, label]) => (
              <button
                key={scale}
                type="button"
                onClick={() => { playSound('click'); setFontScale(scale); }}
                className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all ${
                  state.fontScale === scale
                    ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/45 text-emerald-800 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => { playSound('click'); setReducedMotion(!state.reducedMotion); }}
            className={`px-4 py-2 rounded-xl border text-xs font-semibold transition-colors ${
              state.reducedMotion
                ? 'border-emerald-600 bg-emerald-700 text-white'
                : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            Reduced Motion: {state.reducedMotion ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => { playSound('click'); setHighContrast(!state.highContrast); }}
            className={`px-4 py-2 rounded-xl border text-xs font-semibold transition-colors ${
              state.highContrast
                ? 'border-emerald-600 bg-emerald-700 text-white'
                : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            High Contrast: {state.highContrast ? 'ON' : 'OFF'}
          </button>
        </div>
      </section>

      {/* Data & Cache Controls */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-base font-bold">Data &amp; Privacy</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.footerNotice}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={handleClearCache}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {cacheCleared ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : null}
            {cacheCleared ? t.settingsCacheCleared : t.settingsClearCache}
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t.settingsResetProgress}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void handleReset()}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-rose-600 text-white"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-xs font-medium rounded-xl border border-slate-300 dark:border-slate-700"
              >
                {t.cancel}
              </button>
            </div>
          )}
        </div>
        {resetDone && (
          <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
            Your saved progress has been cleared.
          </p>
        )}
      </section>
    </div>
  );
}
