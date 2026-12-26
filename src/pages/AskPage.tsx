import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Search,
  BookOpen,
  ExternalLink,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';
import { useApp } from '../context/AppContext';
import type { FaqItem } from '../types';

const OFFICIAL_PORTALS = [
  {
    name: 'National Cyber Crime Portal',
    authority: 'MHA · Helpline 1930',
    desc: 'Report online banking, UPI, OTP, or investment fraud immediately.',
    url: 'https://cybercrime.gov.in/',
  },
  {
    name: 'RBI Complaint Management System',
    authority: 'RBI Ombudsman',
    desc: 'Escalate unresolved bank, card, or digital payment complaints.',
    url: 'https://cms.rbi.org.in/',
  },
  {
    name: 'SEBI SCORES Portal',
    authority: 'SEBI Investor Redressal',
    desc: 'Verify intermediaries and lodge stock market or mutual fund grievances.',
    url: 'https://scores.sebi.gov.in/',
  },
  {
    name: 'NPCI UPI Safety & Guidelines',
    authority: 'NPCI',
    desc: 'Official rules for UPI IDs, collect requests, and AutoPay mandates.',
    url: 'https://www.npci.org.in/what-we-do/upi/product-overview',
  },
  {
    name: 'Income Tax e-Filing Portal',
    authority: 'CBDT · Govt. of India',
    desc: 'Check tax slabs, Form 26AS, AIS, and file genuine ITR returns.',
    url: 'https://www.incometax.gov.in/',
  },
  {
    name: 'NCFE Financial Education',
    authority: 'National Centre for Financial Education',
    desc: 'Free government-backed financial literacy handbooks and workshops.',
    url: 'https://www.ncfe.org.in/',
  },
];

export function AskPage() {
  const [searchParams] = useSearchParams();
  const { openChatWithPrompt, contentSettings, state, t } = useApp();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const allFaqs = useMemo<FaqItem[]>(() => {
    const custom: FaqItem[] = (contentSettings.customFaqs ?? []).map((cf) => ({
      id: cf.id,
      question: cf.question,
      answer: cf.answer,
      category: cf.category || 'General',
      keywords: `${cf.question} ${cf.category}`
        .toLowerCase()
        .split(/\s+/)
        .filter((w) => w.length >= 3),
    }));
    return [...custom, ...FAQ_ITEMS];
  }, [contentSettings.customFaqs]);

  const categories = useMemo(() => {
    const uniq = Array.from(new Set(allFaqs.map((f) => f.category)));
    return ['All', ...uniq];
  }, [allFaqs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allFaqs.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory, allFaqs]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 mb-2">
            Offline Concept Explainer · {allFaqs.length} Verified Answers
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Ask PocketSaathi FAQ
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            Instant offline answers for common money questions in India—no internet or AI key needed. For personalized questions, open {t.aiAssistantTitle}.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            openChatWithPrompt(
              query.trim()
                ? query.trim()
                : 'Can you help me pick the best PocketSaathi module to start with today?'
            )
          }
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <MessageSquare className="w-4 h-4" />
          {t.openAiAssistant}
        </button>
      </header>

      {state.language !== 'en' && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 rounded-xl bg-sky-50/80 dark:bg-sky-950/35 border border-sky-200/80 dark:border-sky-800/60 text-xs sm:text-sm text-sky-900 dark:text-sky-200">
          <p>{t.languageNoteBanner}</p>
          <button
            type="button"
            onClick={() =>
              openChatWithPrompt('Explain India UPI safety and emergency funds simply in my selected language.')
            }
            className="inline-flex items-center gap-1.5 font-semibold underline whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            {t.openAiAssistant}
          </button>
        </div>
      )}

      {/* Search + Category filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search UPI, CIBIL score, SIP, emergency fund, ITR, fraud 1930..."
            aria-label="Search FAQs"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/40 focus:border-emerald-600"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                selectedCategory === cat
                  ? 'border-emerald-700 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
            No offline FAQ matched “{query}”
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Try another keyword or ask {t.aiAssistantTitle} directly.
          </p>
          <button
            type="button"
            onClick={() => openChatWithPrompt(query.trim())}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950 rounded-lg"
          >
            <MessageSquare className="w-4 h-4" />
            Ask AI Assistant
          </button>
        </div>
      ) : (
        <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 overflow-hidden">
          {filtered.map((item) => {
            const isOpen = expandedId === item.id;
            const isCustom = item.id.startsWith('cfaq-');
            return (
              <div key={item.id} className="p-5">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="w-full flex items-start justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                >
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                      {item.category}
                      {isCustom ? ' · Added by PocketSaathi Team' : ''}
                    </p>
                    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                      {item.question}
                    </h2>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                  )}
                </button>

                {isOpen && (
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                      {item.answer}
                    </p>
                    {item.tip && (
                      <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/60 rounded-lg px-3.5 py-2.5">
                        <span className="font-semibold">Tip:</span> {item.tip}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
                      {item.relatedFeatureId && (
                        <Link
                          to={`/feature/${item.relatedFeatureId}`}
                          className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 hover:underline"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Read full lesson
                        </Link>
                      )}
                      {item.relatedModuleId && !item.relatedFeatureId && (
                        <Link
                          to={`/modules/${item.relatedModuleId}`}
                          className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 hover:underline"
                        >
                          Explore module
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                      {item.relatedCalculatorId && (
                        <Link
                          to={`/calculators/${item.relatedCalculatorId}`}
                          className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 hover:underline"
                        >
                          <Calculator className="w-3.5 h-3.5" />
                          Open calculator
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => openChatWithPrompt(`Explain simply with a ₹ example: ${item.question}`)}
                        className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Ask AI for examples
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Official Indian Regulatory & Helpline Reference Centre */}
      <section className="pt-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Government &amp; Regulator Portals
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 mt-1">
              Official Indian Reference Centre
            </h2>
          </div>
          <Link
            to="/support"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Need help or want to report a bug?
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {OFFICIAL_PORTALS.map((portal) => (
            <a
              key={portal.url}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 dark:hover:border-emerald-500/50 rounded-xl p-4 flex flex-col justify-between gap-3 transition-colors"
            >
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {portal.authority}
                </p>
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100 mt-1 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 inline-flex items-center gap-1.5">
                  <span>{portal.name}</span>
                  <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                  {portal.desc}
                </p>
              </div>
              <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                Open official site →
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
