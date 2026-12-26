import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ModuleInfo } from '../types';
import { getModuleTheme } from '../utils/moduleThemes';
import { ModuleIllustration } from './Illustrations';
import { useApp } from '../context/AppContext';
import { useTranslatedList } from '../lib/translator';
import { playSound } from '../utils/sound';

const DIFFICULTY_BY_MODULE: Record<string, string> = {
  'banking-basics': 'Beginner',
  'saving-budgeting': 'Beginner',
  'digital-payments': 'Beginner',
  'loans-credit': 'Intermediate',
  'fraud-safety': 'Beginner',
  'investing-foundations': 'Intermediate',
  'mutual-funds-markets': 'Intermediate',
  'insurance-protection': 'Intermediate',
  'taxes-compliance': 'Advanced',
  'business-retirement': 'Advanced',
};

interface ModuleCardProps {
  mod: ModuleInfo;
  doneCount: number;
  totalCount: number;
  recommended?: boolean;
  compact?: boolean;
}

export function ModuleCard({
  mod,
  doneCount,
  totalCount,
  recommended = false,
  compact = false,
}: ModuleCardProps) {
  const { state, t } = useApp();
  const theme = getModuleTheme(mod.id);
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const isComplete = totalCount > 0 && doneCount >= totalCount;
  const difficulty = DIFFICULTY_BY_MODULE[mod.id] ?? 'Beginner';

  const { items: translated } = useTranslatedList(
    [mod.shortTitle, mod.description, difficulty],
    state.language
  );
  const displayTitle = translated[0] || mod.shortTitle;
  const displayDesc = translated[1] || mod.description;
  const displayDiff = translated[2] || difficulty;

  return (
    <Link
      to={`/modules/${mod.id}`}
      onClick={() => playSound('click')}
      className={`group relative rounded-2xl bg-white dark:bg-slate-900 border ${
        recommended
          ? 'border-emerald-500/70 dark:border-emerald-400/60 ring-1 ring-emerald-500/20'
          : 'border-slate-200/90 dark:border-slate-800'
      } ${theme.borderHoverClass} ${
        compact ? 'p-3.5' : 'p-4'
      } flex flex-col justify-between gap-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="transition-transform duration-200 group-hover:scale-105 shrink-0">
          <ModuleIllustration
            moduleId={mod.id}
            className={compact ? 'w-11 h-11' : 'w-12 h-12'}
          />
        </div>
        <div className="text-right min-w-0">
          <span className={`font-mono text-[11px] font-bold ${theme.textAccentClass}`}>
            {String(mod.number).padStart(2, '0')}
          </span>
          {isComplete ? (
            <span className="flex items-center justify-end gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t.completed}
            </span>
          ) : recommended ? (
            <span className="block text-[10px] font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
              Next up
            </span>
          ) : (
            <span className="block text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 tabular-nums">
              {displayDiff}
            </span>
          )}
        </div>
      </div>

      <div className="min-w-0 space-y-1">
        <h3 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 dark:text-slate-100 leading-snug group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors truncate">
          {displayTitle}
        </h3>
        {!compact && (
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {displayDesc}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full ${theme.barClass} transition-all duration-500`}
            style={{ width: `${Math.max(doneCount > 0 ? 8 : 0, pct)}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
          <span>{doneCount}/{totalCount} {t.lessonsLabel} · {pct}%</span>
          <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-700 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
            {t.exploreBtn}
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}
