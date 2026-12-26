import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Flame,
  Loader2,
  Lock,
  RefreshCw,
  ShieldCheck,
  Trophy,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  fetchLeaderboard,
  publishLeaderboardEntry,
  removeLeaderboardEntry,
} from '../lib/firestoreSync';
import type { LeaderboardEntry } from '../types';
import { playSound } from '../utils/sound';

export function LeaderboardPage() {
  const {
    state,
    displayName,
    user,
    setAuthModalOpen,
    setLeaderboardOptIn,
    resendVerificationEmail,
  } = useApp();

  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadBoard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await fetchLeaderboard();
      setEntries(list);
    } catch {
      setError('Unable to load the community leaderboard right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBoard();
  }, [loadBoard]);

  const currentOverallScore = Math.max(
    state.assessmentResult?.overallScore ?? 0,
    state.quizAttempts.length > 0
      ? Math.round(state.quizAttempts.reduce((s, q) => s + q.score, 0) / state.quizAttempts.length)
      : 0,
    Math.min(100, Math.round((state.completedFeatures.length / 95) * 100))
  );

  const myEntry = user ? entries.find((e) => e.userId === user.uid) : undefined;
  const isOptedIn = Boolean(user && (state.leaderboardOptIn || myEntry));

  const handleToggleOptIn = async () => {
    setError(null);
    setNotice(null);

    if (!user) {
      setAuthModalOpen(true);
      return;
    }

    if (!user.emailVerified) {
      setError('Please verify your email address before joining the public leaderboard.');
      return;
    }

    setSaving(true);
    try {
      if (isOptedIn) {
        await removeLeaderboardEntry(user.uid);
        setLeaderboardOptIn(false);
        setNotice('You have opted out and your entry was removed from the public leaderboard.');
        playSound('click');
      } else {
        await publishLeaderboardEntry(user.uid, {
          displayName,
          overallScore: currentOverallScore,
          completedCount: state.completedFeatures.length,
          streakCount: state.streakCount,
        });
        setLeaderboardOptIn(true);
        setNotice('Your display name and learning scores are now live on the leaderboard.');
        playSound('success');
      }
      await loadBoard();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not update your leaderboard status.';
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleSyncScore = async () => {
    if (!user || !user.emailVerified) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      await publishLeaderboardEntry(user.uid, {
        displayName,
        overallScore: currentOverallScore,
        completedCount: state.completedFeatures.length,
        streakCount: state.streakCount,
      });
      setLeaderboardOptIn(true);
      setNotice('Score updated on the leaderboard.');
      playSound('success');
      await loadBoard();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh your score.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <section className="ps-hero-mesh text-white rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-emerald-300 inline-flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5" />
            Community &amp; Leaderboard · Privacy-First
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
            Learner Leaderboard
          </h1>
          <p className="text-sm text-slate-200 max-w-xl">
            Opt-in community rankings powered by Cloud Firestore. Only your chosen display name, score, completed lessons, and streak are ever shown—never your email or personal data.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadBoard()}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm transition-colors shrink-0 cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
        </button>
      </section>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold inline-flex items-center gap-2 text-slate-900 dark:text-slate-100">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Your Leaderboard Privacy Setting
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Current score: <strong>{currentOverallScore}%</strong> · Lessons:{' '}
              <strong>{state.completedFeatures.length}/95</strong> · Streak:{' '}
              <strong>{state.streakCount}d</strong>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {user && user.emailVerified && isOptedIn && (
              <button
                type="button"
                onClick={() => void handleSyncScore()}
                disabled={saving}
                className="px-4 py-2.5 rounded-xl border border-emerald-600 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                Update My Score
              </button>
            )}
            <button
              type="button"
              onClick={() => void handleToggleOptIn()}
              disabled={saving}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer disabled:opacity-60 ${
                isOptedIn
                  ? 'bg-slate-200 dark:bg-slate-800 hover:bg-rose-100 hover:text-rose-700 dark:hover:bg-rose-950/40 text-slate-800 dark:text-slate-200'
                  : 'bg-emerald-700 hover:bg-emerald-800 text-white'
              }`}
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : user ? (
                <UserCheck className="w-4 h-4" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              {!user
                ? 'Sign In to Join'
                : isOptedIn
                  ? 'Opt Out & Remove Entry'
                  : 'Opt In to Leaderboard'}
            </button>
          </div>
        </div>

        {user && !user.emailVerified && (
          <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
            <span>Verify your email address to publish your progress securely.</span>
            <button
              type="button"
              onClick={() => void resendVerificationEmail()}
              className="font-bold underline cursor-pointer"
            >
              Resend verification email
            </button>
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {notice && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{notice}</span>
          </div>
        )}
      </section>

      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            Top Opt-In Learners
          </h2>
          <span className="text-xs text-slate-500">Top 20 · Live Firestore</span>
        </div>

        {loading ? (
          <div className="py-14 flex items-center justify-center gap-2 text-sm text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin" /> Loading leaderboard...
          </div>
        ) : entries.length === 0 ? (
          <div className="py-14 px-6 text-center space-y-2">
            <Award className="w-8 h-8 text-slate-300 dark:text-slate-700 mx-auto" />
            <p className="font-semibold text-sm text-slate-700 dark:text-slate-300">
              No learners have opted in yet
            </p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Be the first to share your learning streak and quiz score with the PocketSaathi community. We never display fake placeholder entries.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-500 uppercase tracking-wide">
                <tr>
                  <th className="py-3 px-4 text-left">Rank</th>
                  <th className="py-3 px-4 text-left">Learner</th>
                  <th className="py-3 px-4 text-right">Score</th>
                  <th className="py-3 px-4 text-right">Lessons</th>
                  <th className="py-3 px-4 text-right">Streak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {entries.map((entry, idx) => {
                  const isMe = user?.uid === entry.userId;
                  return (
                    <tr
                      key={entry.userId}
                      className={
                        isMe ? 'bg-emerald-50/70 dark:bg-emerald-950/30 font-semibold' : ''
                      }
                    >
                      <td className="py-3.5 px-4 font-display font-bold text-slate-700 dark:text-slate-300">
                        #{idx + 1}
                      </td>
                      <td className="py-3.5 px-4 text-slate-900 dark:text-slate-100">
                        {entry.displayName}{' '}
                        {isMe && (
                          <span className="ml-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                            (You)
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-emerald-700 dark:text-emerald-400">
                        {entry.overallScore}%
                      </td>
                      <td className="py-3.5 px-4 text-right text-slate-600 dark:text-slate-300">
                        {entry.completedCount}/95
                      </td>
                      <td className="py-3.5 px-4 text-right text-amber-600 dark:text-amber-400 inline-flex items-center justify-end gap-1 w-full">
                        <Flame className="w-3.5 h-3.5" /> {entry.streakCount}d
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
