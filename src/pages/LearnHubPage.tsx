import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Compass,
  Map,
  Search,
  Sparkles,
} from 'lucide-react';
import { MODULES } from '../data/modules';
import { FEATURES, getFeatureById } from '../data/features';
import { useApp } from '../context/AppContext';
import { buildPersonalizedRoadmap } from '../utils/roadmap';
import type { SkillLevel } from '../types';
import { DynamicIcon } from '../utils/icons';
import { getModuleTheme } from '../utils/moduleThemes';
import { AnimatedBackdrop } from '../components/AnimatedBackdrop';
import { LayerWorldMap } from '../components/LayerWorldMap';
import { JourneySetupModal } from '../components/JourneySetupModal';
import { playSound } from '../utils/sound';
import { useTranslatedList } from '../lib/translator';

const PAGE_SIZE = 12;

export function LearnHubPage() {
  const { state, toggleBookmarkFeature, contentSettings } = useApp();
  const [tab, setTab] = useState<'map' | 'explorer' | 'picks'>('map');
  const [routeModalOpen, setRouteModalOpen] = useState(false);

  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<string>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | SkillLevel>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending' | 'saved' | 'recent'>('all');
  const [page, setPage] = useState(1);

  const completedSet = useMemo(() => new Set(state.completedFeatures), [state.completedFeatures]);
  const bookmarkSet = useMemo(() => new Set(state.bookmarkedFeatures), [state.bookmarkedFeatures]);
  const recentSet = useMemo(() => new Set(state.recentFeatureIds ?? []), [state.recentFeatureIds]);
  const hiddenModuleSet = useMemo(
    () => new Set(contentSettings.unpublishedModuleIds ?? []),
    [contentSettings.unpublishedModuleIds]
  );
  const hiddenLessonSet = useMemo(
    () => new Set(contentSettings.unpublishedLessonIds ?? []),
    [contentSettings.unpublishedLessonIds]
  );

  const visibleFeatures = useMemo(
    () => FEATURES.filter((f) => !hiddenModuleSet.has(f.moduleId) && !hiddenLessonSet.has(f.id)),
    [hiddenModuleSet, hiddenLessonSet]
  );

  const roadmap = useMemo(
    () => buildPersonalizedRoadmap(state.onboardingProfile, state.assessmentResult, state.completedFeatures),
    [state.onboardingProfile, state.assessmentResult, state.completedFeatures]
  );

  const recommendedLessons = useMemo(() => {
    const recModIds = new Set(roadmap.recommendedStartingModules.map((m) => m.id));
    return visibleFeatures
      .filter((f) => recModIds.has(f.moduleId) && !completedSet.has(f.id))
      .slice(0, 6);
  }, [visibleFeatures, roadmap.recommendedStartingModules, completedSet]);

  const recentLessons = useMemo(() => {
    return (state.recentFeatureIds ?? [])
      .map((id) => getFeatureById(id))
      .filter(
        (f): f is NonNullable<typeof f> =>
          Boolean(f) && !hiddenModuleSet.has(f!.moduleId) && !hiddenLessonSet.has(f!.id)
      );
  }, [state.recentFeatureIds, hiddenModuleSet, hiddenLessonSet]);

  const savedLessons = useMemo(() => {
    return state.bookmarkedFeatures
      .map((id) => getFeatureById(id))
      .filter(
        (f): f is NonNullable<typeof f> =>
          Boolean(f) && !hiddenModuleSet.has(f!.moduleId) && !hiddenLessonSet.has(f!.id)
      );
  }, [state.bookmarkedFeatures, hiddenModuleSet, hiddenLessonSet]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visibleFeatures.filter((f) => {
      if (moduleFilter !== 'all' && f.moduleId !== moduleFilter) return false;
      if (levelFilter !== 'all' && f.level !== levelFilter) return false;
      if (statusFilter === 'completed' && !completedSet.has(f.id)) return false;
      if (statusFilter === 'pending' && completedSet.has(f.id)) return false;
      if (statusFilter === 'saved' && !bookmarkSet.has(f.id)) return false;
      if (statusFilter === 'recent' && !recentSet.has(f.id)) return false;
      if (!q) return true;
      return (
        f.title.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        String(f.number) === q
      );
    });
  }, [query, moduleFilter, levelFilter, statusFilter, completedSet, bookmarkSet, recentSet, visibleFeatures]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedFeatures = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const overallPct =
    visibleFeatures.length > 0
      ? Math.round((state.completedFeatures.length / visibleFeatures.length) * 100)
      : 0;

  const { items: tx } = useTranslatedList(
    [
      'Layer-Based Financial Universe',
      'Explore all 10 layers and 95 practical lessons without endless scrolling—switch between the interactive world map, fast search explorer, and your personal picks.',
      'World Map',
      'Explore All 95',
      'My Picks',
      'Customize Route',
    ],
    state.language
  );

  return (
    <div className="space-y-8 pb-16">
      <JourneySetupModal open={routeModalOpen} onClose={() => setRouteModalOpen(false)} />

      {/* Atmospheric Header */}
      <section className="relative overflow-hidden text-white">
        <AnimatedBackdrop theme="welcome" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-emerald-300 inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                10 Layers · 95 Lessons · Zero Endless Scrolling
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                {tx[0] || 'Layer-Based Financial Universe'}
              </h1>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                {tx[1] ||
                  'Explore all 10 layers and 95 practical lessons without endless scrolling—switch between the interactive world map, fast search explorer, and your personal picks.'}
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
              <span className="text-xs font-mono font-bold tabular-nums text-emerald-200">
                {state.completedFeatures.length} / {visibleFeatures.length} completed ({overallPct}%)
              </span>
              <div className="w-48 h-2 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-300 to-amber-300 ps-concept-bar"
                  style={{ width: `${Math.max(overallPct > 0 ? 4 : 0, overallPct)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Interactive Workspace Tab Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-black/25 backdrop-blur border border-white/15">
              {(
                [
                  ['map', Map, tx[2] || 'World Map'],
                  ['explorer', Search, tx[3] || 'Explore All 95'],
                  ['picks', Sparkles, tx[4] || 'My Picks'],
                ] as const
              ).map(([key, Icon, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setTab(key);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    tab === key
                      ? 'bg-white text-slate-950 shadow-md'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                playSound('click');
                setRouteModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold text-white cursor-pointer"
            >
              {tx[5] || 'Customize Route'}
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TAB 1: Interactive 10-Layer World Map */}
        {tab === 'map' && (
          <LayerWorldMap onOpenRoutePlanner={() => setRouteModalOpen(true)} />
        )}

        {/* TAB 2: Fast Paginated Explorer (12 per page — zero endless scroll!) */}
        {tab === 'explorer' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-5 space-y-4 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-5 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search topic, title, or # (e.g. UPI, SIP, 42)..."
                    className="w-full pl-9 pr-3 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="md:col-span-4">
                  <select
                    value={moduleFilter}
                    onChange={(e) => {
                      setModuleFilter(e.target.value);
                      setPage(1);
                    }}
                    aria-label="Filter by layer"
                    className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="all">All 10 Layers (95 lessons)</option>
                    {MODULES.map((m) => (
                      <option key={m.id} value={m.id}>
                        Layer {m.number}: {m.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-3">
                  <select
                    value={levelFilter}
                    onChange={(e) => {
                      setLevelFilter(e.target.value as 'all' | SkillLevel);
                      setPage(1);
                    }}
                    aria-label="Filter by difficulty"
                    className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="all">All Levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ['all', 'All'],
                      ['pending', 'To Study'],
                      ['completed', 'Completed'],
                      ['saved', 'Bookmarked'],
                      ['recent', 'Recent'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setStatusFilter(key);
                        setPage(1);
                      }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-colors cursor-pointer ${
                        statusFilter === key
                          ? 'bg-emerald-700 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  Showing {pagedFeatures.length} of {filtered.length} (Page {safePage}/{totalPages})
                </span>
              </div>
            </div>

            {pagedFeatures.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center space-y-3">
                <p className="font-bold text-slate-900 dark:text-white">No lessons match those filters</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setModuleFilter('all');
                    setLevelFilter('all');
                    setStatusFilter('all');
                    setPage(1);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pagedFeatures.map((feat) => {
                    const done = completedSet.has(feat.id);
                    const saved = bookmarkSet.has(feat.id);
                    const mod = MODULES.find((m) => m.id === feat.moduleId);
                    const theme = getModuleTheme(feat.moduleId);
                    return (
                      <article
                        key={feat.id}
                        className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${theme.borderHoverClass} rounded-3xl p-5 flex flex-col justify-between ps-card-lift hover:shadow-md`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className={`text-[11px] font-mono font-bold ${theme.textAccentClass}`}>
                              L{mod?.number} · #{String(feat.number).padStart(2, '0')} · {feat.level}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleBookmarkFeature(feat.id)}
                              className={`p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer ${
                                saved ? 'text-amber-500' : 'text-slate-400'
                              }`}
                              aria-label={saved ? 'Remove bookmark' : 'Save bookmark'}
                            >
                              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                          <Link to={`/feature/${feat.id}`} className="block group space-y-2">
                            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 flex items-start gap-2.5">
                              <span className={`w-8 h-8 rounded-xl ${theme.softBgClass} ${theme.textAccentClass} flex items-center justify-center shrink-0`}>
                                <DynamicIcon name={feat.icon} className="w-4 h-4" />
                              </span>
                              <span>{feat.title}</span>
                            </h2>
                            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                              {feat.summary}
                            </p>
                          </Link>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                          <span className="text-slate-500">{feat.readMinutes} min</span>
                          {done ? (
                            <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Done
                            </span>
                          ) : (
                            <Link to={`/feature/${feat.id}`} className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
                              Open →
                            </Link>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Pagination Bar */}
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => {
                      playSound('click');
                      setPage((p) => Math.max(1, p - 1));
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Previous
                  </button>
                  <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                    {safePage} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => {
                      playSound('click');
                      setPage((p) => Math.min(totalPages, p + 1));
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    Next <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB 3: Personal Picks (Recommended + Recent + Bookmarked) */}
        {tab === 'picks' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-lg font-extrabold inline-flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" /> Recommended
              </h2>
              <div className="space-y-2.5">
                {recommendedLessons.map((f) => (
                  <Link
                    key={f.id}
                    to={`/feature/${f.id}`}
                    className="block p-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-100/80 dark:hover:bg-emerald-950/50 transition-colors"
                  >
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{f.title}</p>
                    <p className="text-[11px] text-slate-500">#{f.number} · {f.readMinutes}m · {f.level}</p>
                  </Link>
                ))}
              </div>
            </section>

            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-lg font-extrabold inline-flex items-center gap-2">
                <Clock className="w-5 h-5 text-sky-600" /> Recently Visited
              </h2>
              {recentLessons.length === 0 ? (
                <p className="text-xs text-slate-500">Open any lesson to track your recent history here.</p>
              ) : (
                <div className="space-y-2.5">
                  {recentLessons.slice(0, 6).map((f) => (
                    <Link
                      key={f.id}
                      to={`/feature/${f.id}`}
                      className="block p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-sky-950/30 transition-colors"
                    >
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{f.title}</p>
                      <p className="text-[11px] text-slate-500">#{f.number} · {f.readMinutes}m</p>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-lg font-extrabold inline-flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-amber-500" /> Bookmarks
              </h2>
              {savedLessons.length === 0 ? (
                <p className="text-xs text-slate-500">Tap the bookmark icon on any lesson to save it here.</p>
              ) : (
                <div className="space-y-2.5">
                  {savedLessons.slice(0, 6).map((f) => (
                    <Link
                      key={f.id}
                      to={`/feature/${f.id}`}
                      className="block p-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 hover:bg-amber-100/80 dark:hover:bg-amber-950/40 transition-colors"
                    >
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{f.title}</p>
                      <p className="text-[11px] text-slate-500">#{f.number} · {f.readMinutes}m</p>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
