import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  Calculator,
  BookOpen,
  HelpCircle,
  FolderOpen,
  Trophy,
} from 'lucide-react';
import { MODULES } from '../data/modules';
import { FEATURES } from '../data/features';
import { CALCULATORS } from '../data/calculators';
import { FAQ_ITEMS } from '../data/faq';
import { QUIZ_PACKS } from '../data/quizzes';
import { useApp } from '../context/AppContext';

type SearchTab = 'all' | 'lessons' | 'modules' | 'calculators' | 'quizzes' | 'faqs';

const SUGGESTIONS = ['UPI safety', '50/30/20', 'CIBIL score', 'SIP', 'Emergency fund', '1930 fraud'];

interface FlatResult {
  key: string;
  group: Exclude<SearchTab, 'all'>;
  title: string;
  subtitle: string;
  path: string;
}

export function SearchModal() {
  const { searchOpen, setSearchOpen, openChatWithPrompt, contentSettings, t } = useApp();
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTab>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
      setActiveIndex(0);
    } else {
      setQuery('');
      setActiveTab('all');
      setActiveIndex(0);
    }
  }, [searchOpen]);

  const allFaqs = useMemo(() => {
    const custom = contentSettings.customFaqs.map((cf) => ({
      id: cf.id,
      question: cf.question,
      answer: cf.answer,
      category: cf.category || 'General',
      keywords: [] as string[],
    }));
    return [...FAQ_ITEMS, ...custom];
  }, [contentSettings.customFaqs]);

  const flatResults = useMemo<FlatResult[]>(() => {
    const q = query.trim().toLowerCase();
    const match = (s: string) => s.toLowerCase().includes(q);
    const items: FlatResult[] = [];

    const hiddenModules = new Set(contentSettings.unpublishedModuleIds ?? []);
    const hiddenLessons = new Set(contentSettings.unpublishedLessonIds ?? []);
    const visibleModules = MODULES.filter((m) => !hiddenModules.has(m.id));
    const visibleFeatures = FEATURES.filter(
      (f) => !hiddenModules.has(f.moduleId) && !hiddenLessons.has(f.id)
    );

    const modList = q
      ? visibleModules.filter((m) => match(m.title) || match(m.description))
      : visibleModules.slice(0, 4);
    for (const m of modList.slice(0, activeTab === 'modules' ? 10 : 4)) {
      items.push({
        key: `mod-${m.id}`,
        group: 'modules',
        title: `${m.number}. ${m.title}`,
        subtitle: `${m.featureCount} lessons · ${m.audience}`,
        path: `/modules/${m.id}`,
      });
    }

    const featList = q
      ? visibleFeatures.filter(
          (f) =>
            match(f.title) ||
            match(f.summary) ||
            match(f.category) ||
            match(f.overview) ||
            String(f.number) === q
        )
      : visibleFeatures.slice(0, 6);
    for (const f of featList.slice(0, activeTab === 'lessons' ? 20 : 8)) {
      items.push({
        key: `feat-${f.id}`,
        group: 'lessons',
        title: `#${f.number} ${f.title}`,
        subtitle: `${f.category} · ${f.level} · ${f.readMinutes} min`,
        path: `/feature/${f.id}`,
      });
    }

    const calcList = q
      ? CALCULATORS.filter((c) => match(c.title) || match(c.description) || match(c.category))
      : CALCULATORS.slice(0, 4);
    for (const c of calcList.slice(0, activeTab === 'calculators' ? 10 : 5)) {
      items.push({
        key: `calc-${c.id}`,
        group: 'calculators',
        title: c.title,
        subtitle: c.description,
        path: `/calculators/${c.id}`,
      });
    }

    const quizList = q
      ? QUIZ_PACKS.filter((p) => match(p.title) || match(p.description) || match(p.level))
      : QUIZ_PACKS.slice(0, 3);
    for (const qz of quizList.slice(0, activeTab === 'quizzes' ? 12 : 3)) {
      items.push({
        key: `quiz-${qz.id}`,
        group: 'quizzes',
        title: qz.title,
        subtitle: `${qz.level} · ${qz.questions.length} questions`,
        path: `/quizzes?start=${qz.id}`,
      });
    }

    const faqList = q
      ? allFaqs.filter(
          (item) =>
            match(item.question) ||
            match(item.answer) ||
            item.keywords.some((k) => match(k) || q.includes(k))
        )
      : allFaqs.slice(0, 3);
    for (const faq of faqList.slice(0, activeTab === 'faqs' ? 15 : 4)) {
      items.push({
        key: `faq-${faq.id}`,
        group: 'faqs',
        title: faq.question,
        subtitle: faq.category,
        path: `/ask?q=${encodeURIComponent(faq.question)}`,
      });
    }

    if (activeTab === 'all') return items;
    return items.filter((item) => item.group === activeTab);
  }, [query, activeTab, allFaqs]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, activeTab]);

  if (!searchOpen) return null;

  const go = (path: string) => {
    setSearchOpen(false);
    navigate(path);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(Math.max(0, flatResults.length - 1), prev + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(0, prev - 1));
    } else if (e.key === 'Enter' && flatResults[activeIndex]) {
      e.preventDefault();
      go(flatResults[activeIndex].path);
    }
  };

  const iconForGroup = (group: FlatResult['group']) => {
    switch (group) {
      case 'modules':
        return <FolderOpen className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />;
      case 'lessons':
        return <BookOpen className="w-4 h-4 text-slate-500 shrink-0" />;
      case 'calculators':
        return <Calculator className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />;
      case 'quizzes':
        return <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />;
      case 'faqs':
        return <HelpCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />;
    }
  };

  const tabs: { id: SearchTab; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'lessons', label: 'Lessons' },
    { id: 'modules', label: 'Modules' },
    { id: 'calculators', label: 'Calculators' },
    { id: 'quizzes', label: 'Quizzes' },
    { id: 'faqs', label: 'FAQs' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 backdrop-blur-xs p-4 pt-12 sm:pt-16"
      onClick={() => setSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Global Search"
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="flex-1 bg-transparent text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4 space-y-3">
          {!query.trim() && (
            <div className="flex flex-wrap items-center gap-1.5 pb-1">
              <span className="text-[11px] font-medium text-slate-400 mr-1">Popular:</span>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {query.trim() && (
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                openChatWithPrompt(query.trim());
              }}
              className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/30 text-left hover:bg-emerald-50 dark:hover:bg-emerald-950/50 transition-colors"
            >
              <span className="text-sm font-medium text-emerald-900 dark:text-emerald-200 truncate">
                Ask PocketSaathi AI: &ldquo;{query.trim()}&rdquo;
              </span>
              <ArrowRight className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
            </button>
          )}

          {flatResults.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No matches for &ldquo;{query}&rdquo;. Try keywords like UPI, EMI, CIBIL, SIP, PPF, or 1930.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {flatResults.map((item, idx) => (
                <button
                  key={item.key}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => go(item.path)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                    idx === activeIndex
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 ring-1 ring-emerald-500/30'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {iconForGroup(item.group)}
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {item.subtitle}
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400 capitalize shrink-0">
                    {item.group}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 flex items-center justify-between text-[11px] text-slate-500">
          <span>Use ↑ ↓ arrows to navigate · Enter to open · Esc to close</span>
          <span className="font-mono">{flatResults.length} results</span>
        </div>
      </div>
    </div>
  );
}
