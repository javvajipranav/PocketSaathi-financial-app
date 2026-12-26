import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Flag,
  MapPin,
  Sparkles,
  Unlock,
  X,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { MODULES } from '../data/modules';
import { useApp } from '../context/AppContext';
import { ModuleIllustration } from './Illustrations';
import { playSound } from '../utils/sound';
import { useTranslatedList } from '../lib/translator';
import type { DailyLearningMinutes } from '../types';

const GOAL_PRESETS: Array<{
  label: string;
  startModuleId: string;
  targetModuleId: string;
}> = [
  { label: 'Understand money basics', startModuleId: 'banking-basics', targetModuleId: 'saving-budgeting' },
  { label: 'Confident with banking & UPI', startModuleId: 'banking-basics', targetModuleId: 'digital-payments' },
  { label: 'Manage my monthly salary', startModuleId: 'saving-budgeting', targetModuleId: 'taxes-compliance' },
  { label: 'Start saving & investing', startModuleId: 'saving-budgeting', targetModuleId: 'mutual-funds-markets' },
  { label: 'Loans, insurance & taxes', startModuleId: 'loans-credit', targetModuleId: 'taxes-compliance' },
  { label: 'Full financial independence', startModuleId: 'banking-basics', targetModuleId: 'business-retirement' },
];

interface JourneySetupModalProps {
  open: boolean;
  onClose: () => void;
}

export function JourneySetupModal({ open, onClose }: JourneySetupModalProps) {
  const { state, setJourneyConfig } = useApp();

  const [startModuleId, setStartModuleId] = useState(
    state.journeyConfig?.startModuleId ?? 'banking-basics'
  );
  const [targetModuleId, setTargetModuleId] = useState(
    state.journeyConfig?.targetModuleId ?? 'business-retirement'
  );
  const [goalLabel, setGoalLabel] = useState(
    state.journeyConfig?.goalLabel ?? 'Full financial independence'
  );
  const [dailyMinutes, setDailyMinutes] = useState<DailyLearningMinutes>(
    state.journeyConfig?.dailyMinutes ?? state.onboardingProfile?.dailyMinutes ?? 10
  );
  const [unlockAll, setUnlockAll] = useState(state.journeyConfig?.unlockAll ?? true);

  const { items: tx } = useTranslatedList(
    [
      'Design Your Learning Route',
      'Choose where you want to start, where you want to reach, and how fast you want to travel through the 10 PocketSaathi layers.',
      'Quick Goal Presets',
      'Starting Layer',
      'Target Destination',
      'Daily Study Time',
      'Save My Route',
      'Take Quick Assessment Instead',
    ],
    state.language
  );

  if (!open) return null;

  const startIdx = Math.max(0, MODULES.findIndex((m) => m.id === startModuleId));
  const targetIdx = Math.max(startIdx, MODULES.findIndex((m) => m.id === targetModuleId));
  const routeLayersCount = Math.max(1, targetIdx - startIdx + 1);
  const estimatedDays = Math.max(3, Math.ceil((routeLayersCount * 35) / dailyMinutes));

  const handleSave = () => {
    const safeTarget =
      MODULES.findIndex((m) => m.id === targetModuleId) < startIdx
        ? startModuleId
        : targetModuleId;
    setJourneyConfig({
      startModuleId,
      targetModuleId: safeTarget,
      goalLabel,
      dailyMinutes,
      unlockAll,
      updatedAt: new Date().toISOString(),
    });
    playSound('achievement');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Personalize your learning route"
    >
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-2xl overflow-hidden my-auto ps-pop-in">
        {/* Header */}
        <div className="ps-hero-mesh text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold text-emerald-300 inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              Interactive Route Planner
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold">
              {tx[0] || 'Design Your Learning Route'}
            </h2>
            <p className="text-xs text-slate-200/90 max-w-lg">
              {tx[1] ||
                'Choose where you want to start, where you want to reach, and how fast you want to travel through the 10 PocketSaathi layers.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close route planner"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Quick Presets */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              {tx[2] || 'Quick Goal Presets'}
            </p>
            <div className="flex flex-wrap gap-2">
              {GOAL_PRESETS.map((preset) => {
                const active =
                  goalLabel === preset.label &&
                  startModuleId === preset.startModuleId &&
                  targetModuleId === preset.targetModuleId;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setGoalLabel(preset.label);
                      setStartModuleId(preset.startModuleId);
                      setTargetModuleId(preset.targetModuleId);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Start & Destination Selectors */}
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                {tx[3] || 'Starting Layer'}
              </span>
              <select
                value={startModuleId}
                onChange={(e) => {
                  const next = e.target.value;
                  setStartModuleId(next);
                  const nIdx = MODULES.findIndex((m) => m.id === next);
                  const tIdx = MODULES.findIndex((m) => m.id === targetModuleId);
                  if (tIdx < nIdx) setTargetModuleId(next);
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-medium focus:outline-none focus:border-emerald-500"
              >
                {MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    Layer {m.number}: {m.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
                <Flag className="w-3.5 h-3.5 text-amber-500" />
                {tx[4] || 'Target Destination'}
              </span>
              <select
                value={targetModuleId}
                onChange={(e) => setTargetModuleId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-medium focus:outline-none focus:border-emerald-500"
              >
                {MODULES.map((m, idx) => (
                  <option key={m.id} value={m.id} disabled={idx < startIdx}>
                    Layer {m.number}: {m.title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Mini Route Preview */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <ModuleIllustration moduleId={startModuleId} className="w-10 h-10 shrink-0" />
              <span className="text-xs font-mono text-emerald-600 font-bold">
                •••• {routeLayersCount} {routeLayersCount === 1 ? 'Layer' : 'Layers'} ••••▸
              </span>
              <ModuleIllustration moduleId={targetModuleId} className="w-10 h-10 shrink-0" />
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold">
              Est. ~{estimatedDays} days at {dailyMinutes} min/day
            </div>
          </div>

          {/* Pace + Unlock Mode */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-600" />
                {tx[5] || 'Daily Study Time'}
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {([5, 10, 20, 30] as DailyLearningMinutes[]).map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setDailyMinutes(mins);
                    }}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      dailyMinutes === mins
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'border-slate-200 dark:border-slate-700 hover:border-sky-400'
                    }`}
                  >
                    {mins}m
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
                <Unlock className="w-3.5 h-3.5 text-violet-600" />
                Layer Access Mode
              </p>
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setUnlockAll((u) => !u);
                }}
                className={`w-full px-3 py-2 rounded-xl text-xs font-semibold border flex items-center justify-between cursor-pointer transition-all ${
                  unlockAll
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/30 border-amber-400 text-amber-800 dark:text-amber-200'
                }`}
              >
                <span>{unlockAll ? 'Free Explore (All Layers Open)' : 'Guided Unlock (Complete in Order)'}</span>
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <Link
              to="/assessment"
              onClick={onClose}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              {tx[7] || 'Take Quick Assessment Instead'} →
            </Link>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-md cursor-pointer ps-btn-press"
              >
                {tx[6] || 'Save My Route'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
