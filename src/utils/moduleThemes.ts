export interface ModuleTheme {
  id: string;
  accentHex: string;
  gradientClass: string;
  softBgClass: string;
  borderHoverClass: string;
  iconBgClass: string;
  textAccentClass: string;
  barClass: string;
  milestoneName: string;
}

export const MODULE_THEMES: Record<string, ModuleTheme> = {
  'banking-basics': {
    id: 'banking-basics',
    accentHex: '#047857',
    gradientClass: 'from-emerald-700 via-emerald-600 to-teal-500',
    softBgClass: 'bg-emerald-50/75 dark:bg-emerald-950/30',
    borderHoverClass: 'hover:border-emerald-500/70 dark:hover:border-emerald-400/60',
    iconBgClass: 'bg-emerald-600 text-white',
    textAccentClass: 'text-emerald-700 dark:text-emerald-400',
    barClass: 'bg-emerald-600 dark:bg-emerald-400',
    milestoneName: 'Foundation',
  },
  'digital-payments': {
    id: 'digital-payments',
    accentHex: '#0284c7',
    gradientClass: 'from-sky-700 via-sky-600 to-cyan-500',
    softBgClass: 'bg-sky-50/75 dark:bg-sky-950/30',
    borderHoverClass: 'hover:border-sky-500/70 dark:hover:border-sky-400/60',
    iconBgClass: 'bg-sky-600 text-white',
    textAccentClass: 'text-sky-700 dark:text-sky-400',
    barClass: 'bg-sky-600 dark:bg-sky-400',
    milestoneName: 'Digital Ready',
  },
  'saving-budgeting': {
    id: 'saving-budgeting',
    accentHex: '#d97706',
    gradientClass: 'from-amber-600 via-amber-500 to-orange-400',
    softBgClass: 'bg-amber-50/75 dark:bg-amber-950/30',
    borderHoverClass: 'hover:border-amber-500/70 dark:hover:border-amber-400/60',
    iconBgClass: 'bg-amber-600 text-white',
    textAccentClass: 'text-amber-700 dark:text-amber-400',
    barClass: 'bg-amber-500 dark:bg-amber-400',
    milestoneName: 'Habit Builder',
  },
  'loans-credit': {
    id: 'loans-credit',
    accentHex: '#4f46e5',
    gradientClass: 'from-indigo-700 via-indigo-600 to-blue-500',
    softBgClass: 'bg-indigo-50/75 dark:bg-indigo-950/30',
    borderHoverClass: 'hover:border-indigo-500/70 dark:hover:border-indigo-400/60',
    iconBgClass: 'bg-indigo-600 text-white',
    textAccentClass: 'text-indigo-700 dark:text-indigo-400',
    barClass: 'bg-indigo-600 dark:bg-indigo-400',
    milestoneName: 'Credit Smart',
  },
  'investing-foundations': {
    id: 'investing-foundations',
    accentHex: '#0d9488',
    gradientClass: 'from-teal-700 via-teal-600 to-emerald-500',
    softBgClass: 'bg-teal-50/75 dark:bg-teal-950/30',
    borderHoverClass: 'hover:border-teal-500/70 dark:hover:border-teal-400/60',
    iconBgClass: 'bg-teal-600 text-white',
    textAccentClass: 'text-teal-700 dark:text-teal-400',
    barClass: 'bg-teal-600 dark:bg-teal-400',
    milestoneName: 'Growth Mind',
  },
  'mutual-funds-markets': {
    id: 'mutual-funds-markets',
    accentHex: '#7c3aed',
    gradientClass: 'from-violet-700 via-purple-600 to-indigo-500',
    softBgClass: 'bg-violet-50/75 dark:bg-violet-950/30',
    borderHoverClass: 'hover:border-violet-500/70 dark:hover:border-violet-400/60',
    iconBgClass: 'bg-violet-600 text-white',
    textAccentClass: 'text-violet-700 dark:text-violet-400',
    barClass: 'bg-violet-600 dark:bg-violet-400',
    milestoneName: 'Market Aware',
  },
  'insurance-protection': {
    id: 'insurance-protection',
    accentHex: '#0891b2',
    gradientClass: 'from-cyan-700 via-cyan-600 to-sky-500',
    softBgClass: 'bg-cyan-50/75 dark:bg-cyan-950/30',
    borderHoverClass: 'hover:border-cyan-500/70 dark:hover:border-cyan-400/60',
    iconBgClass: 'bg-cyan-600 text-white',
    textAccentClass: 'text-cyan-700 dark:text-cyan-400',
    barClass: 'bg-cyan-600 dark:bg-cyan-400',
    milestoneName: 'Protected',
  },
  'taxes-compliance': {
    id: 'taxes-compliance',
    accentHex: '#334155',
    gradientClass: 'from-slate-800 via-slate-700 to-zinc-600',
    softBgClass: 'bg-slate-100/90 dark:bg-slate-800/50',
    borderHoverClass: 'hover:border-slate-500 dark:hover:border-slate-400',
    iconBgClass: 'bg-slate-700 text-white',
    textAccentClass: 'text-slate-700 dark:text-slate-300',
    barClass: 'bg-slate-700 dark:bg-slate-300',
    milestoneName: 'Tax Ready',
  },
  'fraud-safety': {
    id: 'fraud-safety',
    accentHex: '#e11d48',
    gradientClass: 'from-rose-700 via-rose-600 to-orange-500',
    softBgClass: 'bg-rose-50/75 dark:bg-rose-950/30',
    borderHoverClass: 'hover:border-rose-500/70 dark:hover:border-rose-400/60',
    iconBgClass: 'bg-rose-600 text-white',
    textAccentClass: 'text-rose-700 dark:text-rose-400',
    barClass: 'bg-rose-600 dark:bg-rose-400',
    milestoneName: 'Scam Shield',
  },
  'business-retirement': {
    id: 'business-retirement',
    accentHex: '#15803d',
    gradientClass: 'from-green-700 via-emerald-600 to-lime-600',
    softBgClass: 'bg-green-50/75 dark:bg-green-950/30',
    borderHoverClass: 'hover:border-green-600/70 dark:hover:border-emerald-400/60',
    iconBgClass: 'bg-green-700 text-white',
    textAccentClass: 'text-green-700 dark:text-green-400',
    barClass: 'bg-green-600 dark:bg-green-400',
    milestoneName: 'Future Proof',
  },
};

const DEFAULT_THEME: ModuleTheme = MODULE_THEMES['banking-basics'];

export function getModuleTheme(moduleId: string): ModuleTheme {
  return MODULE_THEMES[moduleId] ?? DEFAULT_THEME;
}
