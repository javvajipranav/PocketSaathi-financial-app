import type { CalculatorId } from '../types';

/**
 * Lightweight, cohesive editorial fintech SVG illustration system for PocketSaathi 2.0.
 * Every module, calculator, core feature, and lesson concept diagram has its own unique visual identity.
 */

export function ModuleIllustration({
  moduleId,
  className = 'w-14 h-14',
}: {
  moduleId: string;
  className?: string;
}) {
  switch (moduleId) {
    case 'banking-basics':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-emerald-100 dark:fill-emerald-950/80" />
          <path d="M18 32L40 19L62 32H18Z" fill="#059669" />
          <rect x="20" y="32" width="40" height="4" rx="2" fill="#047857" />
          <rect x="24" y="38" width="6" height="17" rx="2" fill="#10b981" />
          <rect x="37" y="38" width="6" height="17" rx="2" fill="#10b981" />
          <rect x="50" y="38" width="6" height="17" rx="2" fill="#10b981" />
          <rect x="18" y="55" width="44" height="5" rx="2.5" fill="#065f46" />
          <circle cx="56" cy="24" r="9" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
          <text x="56" y="27.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#78350f">₹</text>
        </svg>
      );
    case 'digital-payments':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-sky-100 dark:fill-sky-950/80" />
          <rect x="22" y="14" width="32" height="52" rx="7" fill="#0369a1" />
          <rect x="26" y="20" width="24" height="36" rx="4" fill="#e0f2fe" />
          <rect x="30" y="25" width="7" height="7" rx="1.5" fill="#0284c7" />
          <rect x="39" y="25" width="7" height="7" rx="1.5" fill="#0284c7" />
          <rect x="30" y="34" width="7" height="7" rx="1.5" fill="#0284c7" />
          <path d="M40 35H46V41H40" stroke="#0369a1" strokeWidth="2" strokeLinecap="round" />
          <rect x="30" y="45" width="16" height="4" rx="2" fill="#38bdf8" />
          <circle cx="57" cy="28" r="10" fill="#10b981" stroke="#fff" strokeWidth="2" />
          <path d="M52.5 28L55.5 31L61.5 25" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M58 46C62 49 62 56 58 59" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'saving-budgeting':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-amber-100 dark:fill-amber-950/80" />
          <rect x="23" y="28" width="34" height="32" rx="11" fill="#f59e0b" />
          <rect x="29" y="23" width="22" height="6" rx="3" fill="#b45309" />
          <path d="M26 42H54V51C54 55.4 50.4 59 46 59H34C29.6 59 26 55.4 26 51V42Z" fill="#fde68a" />
          <circle cx="40" cy="49" r="7" fill="#d97706" />
          <text x="40" y="52.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">₹</text>
          <circle cx="34" cy="18" r="5" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
          <circle cx="48" cy="16" r="4.5" fill="#fde047" stroke="#d97706" strokeWidth="1.5" />
          <rect x="50" y="34" width="12" height="8" rx="4" fill="#10b981" />
        </svg>
      );
    case 'loans-credit':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-indigo-100 dark:fill-indigo-950/80" />
          <rect x="16" y="26" width="44" height="30" rx="6" fill="#4f46e5" />
          <rect x="16" y="33" width="44" height="6" fill="#312e81" />
          <rect x="22" y="45" width="14" height="4" rx="2" fill="#a5b4fc" />
          <rect x="22" y="42" width="0" height="0" />
          <circle cx="51" cy="47" r="4" fill="#fbbf24" />
          <circle cx="56" cy="24" r="11" fill="#10b981" stroke="#fff" strokeWidth="2" />
          <path d="M50 26L54 22L57 25L62 20" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="19" y="17" width="22" height="6" rx="3" fill="#c7d2fe" />
        </svg>
      );
    case 'investing-foundations':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-teal-100 dark:fill-teal-950/80" />
          <rect x="18" y="54" width="44" height="6" rx="3" fill="#0f766e" />
          <path d="M40 54V30" stroke="#0d9488" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 42C30 42 24 35 26 27C34 27 40 33 40 42Z" fill="#14b8a6" />
          <path d="M40 36C50 36 56 29 54 21C46 21 40 27 40 36Z" fill="#2dd4bf" />
          <circle cx="40" cy="20" r="8" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
          <text x="40" y="23.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#78350f">₹</text>
          <path d="M20 48L28 43L35 46" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mutual-funds-markets':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-violet-100 dark:fill-violet-950/80" />
          <rect x="18" y="45" width="9" height="15" rx="3" fill="#a78bfa" />
          <rect x="30" y="36" width="9" height="24" rx="3" fill="#7c3aed" />
          <rect x="42" y="29" width="9" height="31" rx="3" fill="#6d28d9" />
          <rect x="54" y="20" width="9" height="40" rx="3" fill="#4c1d95" />
          <path d="M19 37L33 27L46 23L61 15" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="61" cy="15" r="4.5" fill="#10b981" stroke="#fff" strokeWidth="1.5" />
        </svg>
      );
    case 'insurance-protection':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-cyan-100 dark:fill-cyan-950/80" />
          <path d="M40 15L60 24V40C60 52 51 61 40 65C29 61 20 52 20 40V24L40 15Z" fill="#0891b2" />
          <path d="M40 21L54 27V39C54 48 48 55 40 58C32 55 26 48 26 39V27L40 21Z" fill="#cffafe" />
          <path d="M40 31V47M32 39H48" stroke="#0e7490" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="58" cy="54" r="8" fill="#10b981" stroke="#fff" strokeWidth="2" />
          <path d="M54.5 54L57 56.5L62 51.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'taxes-compliance':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-slate-200 dark:fill-slate-800" />
          <path d="M23 16H51L57 22V62L52 59L47 62L42 59L37 62L32 59L27 62L23 59V16Z" fill="#334155" />
          <rect x="28" y="25" width="20" height="3.5" rx="1.75" fill="#94a3b8" />
          <rect x="28" y="33" width="24" height="3.5" rx="1.75" fill="#cbd5e1" />
          <rect x="28" y="41" width="16" height="3.5" rx="1.75" fill="#cbd5e1" />
          <circle cx="54" cy="48" r="10" fill="#10b981" stroke="#fff" strokeWidth="2" />
          <text x="54" y="51.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">%</text>
        </svg>
      );
    case 'fraud-safety':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-rose-100 dark:fill-rose-950/80" />
          <path d="M40 15L60 23V39C60 51 51 60 40 65C29 60 20 51 20 39V23L40 15Z" fill="#e11d48" />
          <rect x="31" y="37" width="18" height="14" rx="4" fill="#ffe4e6" />
          <path d="M35 37V32C35 29.2 37.2 27 40 27C42.8 27 45 29.2 45 32V37" stroke="#ffe4e6" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="40" cy="44" r="2.5" fill="#be123c" />
          <circle cx="57" cy="24" r="7" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
          <path d="M57 20.5V24.5M57 27V27.2" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'business-retirement':
    default:
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-green-100 dark:fill-green-950/80" />
          <circle cx="40" cy="40" r="22" fill="#15803d" />
          <circle cx="40" cy="40" r="16" fill="#dcfce7" />
          <path d="M40 26L46 40L40 54L34 40L40 26Z" fill="#15803d" />
          <path d="M40 26L46 40H34L40 26Z" fill="#ef4444" />
          <circle cx="40" cy="40" r="3.5" fill="#fbbf24" stroke="#fff" strokeWidth="1.5" />
          <circle cx="58" cy="22" r="7" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
          <path d="M58 18V26M54 22H62" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}

export function CalculatorIllustration({
  calcId,
  className = 'w-11 h-11',
}: {
  calcId: CalculatorId;
  className?: string;
}) {
  const palette: Record<CalculatorId, { bg: string; main: string; accent: string }> = {
    budget: { bg: '#fef3c7', main: '#d97706', accent: '#10b981' },
    'savings-goal': { bg: '#d1fae5', main: '#047857', accent: '#f59e0b' },
    'simple-interest': { bg: '#e0f2fe', main: '#0284c7', accent: '#0ea5e9' },
    'compound-interest': { bg: '#ccfbf1', main: '#0f766e', accent: '#f59e0b' },
    sip: { bg: '#ede9fe', main: '#7c3aed', accent: '#10b981' },
    emi: { bg: '#e0e7ff', main: '#4338ca', accent: '#f43f5e' },
    inflation: { bg: '#ffe4e6', main: '#e11d48', accent: '#f59e0b' },
    currency: { bg: '#cffafe', main: '#0891b2', accent: '#059669' },
    salary: { bg: '#e2e8f0', main: '#334155', accent: '#10b981' },
    'net-worth': { bg: '#dcfce7', main: '#15803d', accent: '#0284c7' },
    'loan-eligibility': { bg: '#e0e7ff', main: '#3730a3', accent: '#10b981' },
    fd: { bg: '#d1fae5', main: '#065f46', accent: '#0284c7' },
    rd: { bg: '#fef9c3', main: '#a16207', accent: '#10b981' },
    ppf: { bg: '#ccfbf1', main: '#115e59', accent: '#f59e0b' },
    retirement: { bg: '#ffedd5', main: '#c2410c', accent: '#0ea5e9' },
    tax: { bg: '#f1f5f9', main: '#1e293b', accent: '#f59e0b' },
  };
  const c = palette[calcId] ?? palette.budget;

  return (
    <svg viewBox="0 0 56 56" className={className} fill="none" aria-hidden="true">
      <rect x="4" y="4" width="48" height="48" rx="14" fill={c.bg} />
      {calcId === 'budget' && (
        <>
          <rect x="14" y="30" width="8" height="14" rx="2" fill={c.main} />
          <rect x="24" y="20" width="8" height="24" rx="2" fill={c.accent} />
          <rect x="34" y="25" width="8" height="19" rx="2" fill="#f59e0b" />
        </>
      )}
      {calcId === 'savings-goal' && (
        <>
          <circle cx="28" cy="30" r="12" fill={c.main} />
          <circle cx="28" cy="30" r="7" fill="#fff" fillOpacity="0.3" />
          <path d="M28 18V12M28 12L34 15M28 12L22 15" stroke={c.accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {calcId === 'simple-interest' && (
        <>
          <rect x="14" y="32" width="12" height="10" rx="3" fill={c.main} />
          <rect x="29" y="25" width="12" height="17" rx="3" fill={c.accent} />
          <path d="M16 24L39 16" stroke="#0369a1" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {calcId === 'compound-interest' && (
        <>
          <path d="M14 40Q26 39 40 16" stroke={c.main} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="40" cy="16" r="5" fill={c.accent} />
          <rect x="14" y="40" width="28" height="3" rx="1.5" fill={c.main} />
        </>
      )}
      {calcId === 'sip' && (
        <>
          <rect x="13" y="33" width="6" height="11" rx="2" fill={c.main} opacity="0.6" />
          <rect x="21" y="27" width="6" height="17" rx="2" fill={c.main} opacity="0.8" />
          <rect x="29" y="21" width="6" height="23" rx="2" fill={c.main} />
          <rect x="37" y="15" width="6" height="29" rx="2" fill={c.accent} />
        </>
      )}
      {calcId === 'emi' && (
        <>
          <path d="M16 28L28 18L40 28V41H16V28Z" fill={c.main} />
          <rect x="24" y="32" width="8" height="9" rx="1.5" fill="#fff" />
          <circle cx="38" cy="21" r="5" fill={c.accent} />
        </>
      )}
      {calcId === 'inflation' && (
        <>
          <path d="M15 19L27 29L33 24L41 37" stroke={c.main} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="41" cy="37" r="4" fill={c.accent} />
        </>
      )}
      {calcId === 'currency' && (
        <>
          <circle cx="22" cy="28" r="9" fill={c.main} />
          <circle cx="34" cy="28" r="9" fill={c.accent} stroke="#fff" strokeWidth="2" />
          <text x="22" y="31.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">₹</text>
          <text x="34" y="31.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">$</text>
        </>
      )}
      {calcId === 'salary' && (
        <>
          <rect x="16" y="14" width="24" height="28" rx="4" fill={c.main} />
          <rect x="21" y="20" width="14" height="3" rx="1.5" fill="#cbd5e1" />
          <rect x="21" y="26" width="10" height="3" rx="1.5" fill={c.accent} />
          <rect x="21" y="32" width="14" height="3" rx="1.5" fill="#94a3b8" />
        </>
      )}
      {calcId === 'net-worth' && (
        <>
          <path d="M28 15V41M16 41H40M17 24H39" stroke={c.main} strokeWidth="3" strokeLinecap="round" />
          <circle cx="17" cy="28" r="5" fill={c.accent} />
          <circle cx="39" cy="22" r="5" fill="#10b981" />
        </>
      )}
      {calcId === 'loan-eligibility' && (
        <>
          <path d="M28 14L40 19V28C40 35 34.8 40.5 28 42.5C21.2 40.5 16 35 16 28V19L28 14Z" fill={c.main} />
          <path d="M22.5 28.5L26.5 32.5L34 24.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {calcId === 'fd' && (
        <>
          <rect x="14" y="24" width="28" height="17" rx="3" fill={c.main} />
          <path d="M13 24L28 14L43 24H13Z" fill={c.accent} />
          <rect x="20" y="29" width="4" height="8" rx="1" fill="#d1fae5" />
          <rect x="32" y="29" width="4" height="8" rx="1" fill="#d1fae5" />
        </>
      )}
      {calcId === 'rd' && (
        <>
          <rect x="14" y="34" width="28" height="6" rx="2" fill={c.main} />
          <rect x="17" y="26" width="22" height="6" rx="2" fill={c.accent} />
          <rect x="20" y="18" width="16" height="6" rx="2" fill="#f59e0b" />
        </>
      )}
      {calcId === 'ppf' && (
        <>
          <rect x="16" y="17" width="24" height="24" rx="5" fill={c.main} />
          <circle cx="28" cy="29" r="7" stroke={c.accent} strokeWidth="3" />
          <path d="M28 24V29L31 31" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {calcId === 'retirement' && (
        <>
          <circle cx="28" cy="29" r="9" fill={c.accent} />
          <path d="M14 38H42" stroke={c.main} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M28 14V17M17 19L19.5 21.5M39 19L36.5 21.5" stroke={c.main} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {calcId === 'tax' && (
        <>
          <rect x="16" y="14" width="24" height="28" rx="4" fill={c.main} />
          <text x="28" y="33" textAnchor="middle" fontSize="15" fontWeight="800" fill={c.accent}>₹</text>
          <rect x="21" y="19" width="14" height="2.5" rx="1" fill="#94a3b8" />
        </>
      )}
    </svg>
  );
}

export function FeatureIllustration({
  kind,
  className = 'w-16 h-16',
}: {
  kind:
    | 'assessment'
    | 'quizzes'
    | 'simulator'
    | 'ai-companion'
    | 'dashboard'
    | 'roadmap'
    | 'achievements'
    | 'support'
    | 'faq';
  className?: string;
}) {
  switch (kind) {
    case 'assessment':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-emerald-100 dark:fill-emerald-950/80" />
          <rect x="20" y="16" width="40" height="48" rx="8" fill="#047857" />
          <rect x="26" y="24" width="28" height="5" rx="2.5" fill="#a7f3d0" />
          <circle cx="30" cy="39" r="3.5" fill="#34d399" />
          <rect x="37" y="37" width="17" height="4" rx="2" fill="#d1fae5" />
          <circle cx="30" cy="51" r="3.5" fill="#fbbf24" />
          <rect x="37" y="49" width="17" height="4" rx="2" fill="#d1fae5" />
        </svg>
      );
    case 'quizzes':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-amber-100 dark:fill-amber-950/80" />
          <path d="M26 22H54V36C54 44.8 47.7 51 40 51C32.3 51 26 44.8 26 36V22Z" fill="#d97706" />
          <rect x="36" y="51" width="8" height="8" fill="#b45309" />
          <rect x="28" y="58" width="24" height="5" rx="2.5" fill="#92400e" />
          <circle cx="40" cy="35" r="8" fill="#fde68a" />
          <path d="M40 30L41.8 33.6L45.8 34.1L42.9 36.9L43.6 40.9L40 39L36.4 40.9L37.1 36.9L34.2 34.1L38.2 33.6L40 30Z" fill="#b45309" />
        </svg>
      );
    case 'simulator':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-indigo-100 dark:fill-indigo-950/80" />
          <rect x="16" y="25" width="48" height="32" rx="14" fill="#4f46e5" />
          <path d="M30 35V47M24 41H36" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="49" cy="37" r="3.5" fill="#fbbf24" />
          <circle cx="55" cy="43" r="3.5" fill="#34d399" />
        </svg>
      );
    case 'roadmap':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-teal-100 dark:fill-teal-950/80" />
          <path d="M22 58C22 44 58 46 58 26" stroke="#0d9488" strokeWidth="5" strokeLinecap="round" strokeDasharray="4 6" />
          <circle cx="22" cy="58" r="7" fill="#0f766e" stroke="#fff" strokeWidth="2" />
          <circle cx="40" cy="42" r="7" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
          <circle cx="58" cy="24" r="8" fill="#10b981" stroke="#fff" strokeWidth="2" />
        </svg>
      );
    case 'achievements':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-amber-100 dark:fill-amber-950/80" />
          <path d="M32 45L26 64L40 57L54 64L48 45" fill="#0284c7" />
          <circle cx="40" cy="34" r="16" fill="#f59e0b" />
          <circle cx="40" cy="34" r="11" fill="#fde68a" />
          <path d="M40 26L42.5 31L48 31.8L44 35.7L44.9 41.2L40 38.6L35.1 41.2L36 35.7L32 31.8L37.5 31L40 26Z" fill="#b45309" />
        </svg>
      );
    case 'dashboard':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-sky-100 dark:fill-sky-950/80" />
          <rect x="16" y="18" width="48" height="44" rx="8" fill="#0369a1" />
          <rect x="23" y="42" width="8" height="12" rx="2" fill="#7dd3fc" />
          <rect x="36" y="34" width="8" height="20" rx="2" fill="#34d399" />
          <rect x="49" y="26" width="8" height="28" rx="2" fill="#fbbf24" />
        </svg>
      );
    case 'faq':
    case 'support':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-cyan-100 dark:fill-cyan-950/80" />
          <rect x="16" y="20" width="48" height="34" rx="10" fill="#0891b2" />
          <path d="M28 54L24 63L37 54H28Z" fill="#0891b2" />
          <text x="40" y="44" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">?</text>
        </svg>
      );
    case 'ai-companion':
    default:
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="68" height="68" rx="20" className="fill-emerald-100 dark:fill-emerald-950/80" />
          <rect x="22" y="26" width="36" height="30" rx="12" fill="#0f172a" />
          <circle cx="33" cy="40" r="4.5" fill="#34d399" />
          <circle cx="47" cy="40" r="4.5" fill="#34d399" />
          <path d="M35 48C37.5 50 42.5 50 45 48" stroke="#6ee7b7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M40 26V19" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="40" cy="17" r="4" fill="#fbbf24" />
        </svg>
      );
  }
}

/**
 * Lightweight concept diagram tailored to each module, rendered inside every lesson page
 * to turn abstract Indian finance rules into quick visual mental models.
 */
export function LessonDiagram({ moduleId }: { moduleId: string }) {
  if (moduleId === 'saving-budgeting') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
          Visual Blueprint: The 50 / 30 / 20 Payday Flow
        </p>
        <div className="flex h-11 w-full rounded-xl overflow-hidden text-xs font-bold text-white shadow-inner">
          <div className="w-[50%] bg-emerald-600 flex items-center justify-center">50% Needs</div>
          <div className="w-[30%] bg-amber-500 flex items-center justify-center">30% Wants</div>
          <div className="w-[20%] bg-sky-600 flex items-center justify-center">20% Save</div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-600 dark:text-slate-400">
          <p>Rent, groceries, bills, travel</p>
          <p>Eating out, movies, upgrades</p>
          <p>Emergency fund, SIP, debt payoff</p>
        </div>
      </div>
    );
  }

  if (moduleId === 'digital-payments' || moduleId === 'fraud-safety') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
          Visual Safety Rule: Sending vs Receiving Money
        </p>
        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 space-y-1">
            <p className="font-bold text-emerald-800 dark:text-emerald-300">RECEIVING money</p>
            <p className="text-slate-700 dark:text-slate-300">Share UPI ID / QR → Money arrives automatically.</p>
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">PIN needed? NEVER.</p>
          </div>
          <div className="rounded-xl p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 space-y-1">
            <p className="font-bold text-rose-800 dark:text-rose-300">SENDING money</p>
            <p className="text-slate-700 dark:text-slate-300">Verify name + amount → Enter UPI PIN to approve debit.</p>
            <p className="font-semibold text-rose-700 dark:text-rose-400">Emergency fraud helpline: 1930</p>
          </div>
        </div>
      </div>
    );
  }

  if (moduleId === 'investing-foundations' || moduleId === 'mutual-funds-markets') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
          Visual Mental Model: Simple vs Compound Growth Over Time
        </p>
        <svg viewBox="0 0 360 110" className="w-full h-28" role="img" aria-label="Comparison curve showing compounding accelerating above linear simple growth">
          <line x1="20" y1="95" x2="345" y2="95" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="20" y1="15" x2="20" y2="95" stroke="#94a3b8" strokeWidth="1.5" />
          <path d="M20 90L340 50" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
          <path d="M20 90Q190 88 340 16" stroke="#059669" strokeWidth="3.5" fill="none" />
          <circle cx="340" cy="16" r="5" fill="#059669" />
          <circle cx="340" cy="50" r="4" fill="#0284c7" />
          <text x="230" y="25" fontSize="11" fontWeight="700" fill="#059669">Compounding (grows faster)</text>
          <text x="220" y="68" fontSize="11" fontWeight="600" fill="#0284c7">Linear / Simple</text>
          <text x="150" y="108" fontSize="10" fill="#64748b">Time invested → (staying patient matters most)</text>
        </svg>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
      <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
        Visual Hierarchy: Strong Financial Foundation Pyramid
      </p>
      <div className="flex flex-col items-center gap-1.5 text-xs font-semibold text-white">
        <div className="w-[46%] rounded-lg bg-violet-600 py-1.5 text-center">Growth &amp; Freedom</div>
        <div className="w-[66%] rounded-lg bg-sky-600 py-1.5 text-center">Insurance &amp; Tax Efficiency</div>
        <div className="w-[84%] rounded-lg bg-amber-500 py-1.5 text-center">Budget &amp; Emergency Buffer</div>
        <div className="w-full rounded-lg bg-emerald-700 py-1.5 text-center">Safe Bank Account + KYC + Scam Defense</div>
      </div>
    </div>
  );
}
