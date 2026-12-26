import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import type {
  AssessmentResult,
  ContentSettings,
  CustomFaqEntry,
  FeedbackItem,
  Language,
  LeaderboardEntry,
  QuizAttempt,
  SimulatorRun,
} from '../types';
import type { LocalChatMessage } from '../context/AppContext';

export interface CloudUserProfile {
  ownerId: string;
  displayName?: string;
  language: Language;
  completedFeatures: string[];
  bookmarkedFeatures: string[];
}

function safeDocId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100) || `id_${Date.now()}`;
}

export async function ensureCloudUserProfile(
  uid: string,
  displayName: string | null,
  fallback: { language: Language; completedFeatures: string[]; bookmarkedFeatures: string[] }
): Promise<CloudUserProfile> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        ownerId: uid,
        displayName: typeof data.displayName === 'string' ? data.displayName : undefined,
        language: (data.language as Language) || fallback.language,
        completedFeatures: Array.isArray(data.completedFeatures) ? data.completedFeatures : [],
        bookmarkedFeatures: Array.isArray(data.bookmarkedFeatures) ? data.bookmarkedFeatures : [],
      };
    }

    const initialPayload = {
      ownerId: uid,
      displayName: (displayName ?? 'Learner').slice(0, 100),
      language: fallback.language,
      completedFeatures: fallback.completedFeatures.slice(0, 100),
      bookmarkedFeatures: fallback.bookmarkedFeatures.slice(0, 100),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, initialPayload);
    return {
      ownerId: uid,
      displayName: initialPayload.displayName,
      language: initialPayload.language,
      completedFeatures: initialPayload.completedFeatures,
      bookmarkedFeatures: initialPayload.bookmarkedFeatures,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateCloudUserProgress(
  uid: string,
  patch: Partial<Pick<CloudUserProfile, 'language' | 'completedFeatures' | 'bookmarkedFeatures'>>
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (patch.language) payload.language = patch.language;
    if (patch.completedFeatures) payload.completedFeatures = patch.completedFeatures.slice(0, 100);
    if (patch.bookmarkedFeatures) payload.bookmarkedFeatures = patch.bookmarkedFeatures.slice(0, 100);
    await updateDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchCloudChatMessages(uid: string): Promise<LocalChatMessage[]> {
  const path = `users/${uid}/chatMessages`;
  try {
    let snap;
    try {
      const orderedQ = query(
        collection(db, path),
        where('ownerId', '==', uid),
        orderBy('createdAt', 'asc'),
        limit(60)
      );
      snap = await getDocs(orderedQ);
    } catch {
      console.warn('Firestore composite index missing for chatMessages; falling back to client-side sort.');
      snap = await getDocs(query(collection(db, path), where('ownerId', '==', uid), limit(60)));
    }
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt as Timestamp | undefined;
        const ms = ts?.toMillis ? ts.toMillis() : 0;
        return {
          ms,
          msg: {
            id: d.id,
            role: (data.role === 'assistant' ? 'assistant' : 'user') as 'user' | 'assistant',
            text: typeof data.text === 'string' ? data.text : '',
            model: typeof data.model === 'string' ? data.model : undefined,
            timestamp: ts?.toDate ? ts.toDate().toISOString() : new Date().toISOString(),
          },
        };
      })
      .sort((a, b) => a.ms - b.ms)
      .map((item) => item.msg);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudChatMessage(uid: string, message: LocalChatMessage): Promise<void> {
  const msgId = safeDocId(message.id);
  const path = `users/${uid}/chatMessages/${msgId}`;
  try {
    const payload: Record<string, unknown> = {
      ownerId: uid,
      role: message.role,
      text: message.text.slice(0, 8000),
      createdAt: serverTimestamp(),
    };
    if (message.model) {
      payload.model = message.model.slice(0, 80);
    }
    await setDoc(doc(db, 'users', uid, 'chatMessages', msgId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function clearCloudChatMessages(uid: string): Promise<void> {
  const path = `users/${uid}/chatMessages`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(100));
    const snap = await getDocs(q);
    if (snap.empty) return;
    const batch = writeBatch(db);
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveCloudQuizAttempt(uid: string, attempt: QuizAttempt): Promise<void> {
  const id = safeDocId(attempt.id);
  const path = `users/${uid}/quizAttempts/${id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'quizAttempts', id), {
      ownerId: uid,
      quizId: attempt.quizId.slice(0, 80),
      quizTitle: attempt.quizTitle.slice(0, 120),
      level: attempt.level,
      score: Math.max(0, Math.min(100, Math.round(attempt.score))),
      correct: Math.max(0, Math.min(100, Math.round(attempt.correct))),
      total: Math.max(1, Math.min(100, Math.round(attempt.total))),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchCloudQuizAttempts(uid: string): Promise<QuizAttempt[]> {
  const path = `users/${uid}/quizAttempts`;
  try {
    let snap;
    try {
      const orderedQ = query(
        collection(db, path),
        where('ownerId', '==', uid),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      snap = await getDocs(orderedQ);
    } catch {
      console.warn('Firestore composite index missing for quizAttempts; falling back to client-side sort.');
      snap = await getDocs(query(collection(db, path), where('ownerId', '==', uid), limit(50)));
    }
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt as Timestamp | undefined;
        const ms = ts?.toMillis ? ts.toMillis() : 0;
        return {
          ms,
          item: {
            id: d.id,
            quizId: String(data.quizId ?? ''),
            quizTitle: String(data.quizTitle ?? 'Quiz'),
            level: (data.level as QuizAttempt['level']) ?? 'Beginner',
            score: Number(data.score ?? 0),
            correct: Number(data.correct ?? 0),
            total: Number(data.total ?? 1),
            date: ts?.toDate ? ts.toDate().toISOString() : new Date().toISOString(),
          },
        };
      })
      .sort((a, b) => b.ms - a.ms)
      .map((x) => x.item);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function sanitizeAssessmentAnswers(raw: Record<string, number | null> | undefined): Record<string, number | null> {
  const clean: Record<string, number | null> = {};
  if (!raw || typeof raw !== 'object') return clean;
  for (const [key, val] of Object.entries(raw).slice(0, 100)) {
    const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
    if (!safeKey) continue;
    clean[safeKey] = typeof val === 'number' && Number.isFinite(val) ? Math.round(val) : null;
  }
  return clean;
}

export async function saveCloudAssessment(uid: string, result: AssessmentResult): Promise<void> {
  const id = `asm_${Date.now()}`;
  const path = `users/${uid}/assessments/${id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'assessments', id), {
      ownerId: uid,
      mode: result.mode,
      overallScore: Math.max(0, Math.min(100, Math.round(result.overallScore))),
      totalCorrect: Math.max(0, Math.min(100, Math.round(result.totalCorrect))),
      totalQuestions: Math.max(1, Math.min(100, Math.round(result.totalQuestions))),
      totalSkipped: Math.max(0, Math.min(100, Math.round(result.totalSkipped))),
      moduleScores: result.moduleScores.slice(0, 10),
      answers: sanitizeAssessmentAnswers(result.answers),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchLatestCloudAssessment(uid: string): Promise<AssessmentResult | null> {
  const path = `users/${uid}/assessments`;
  try {
    let snap;
    try {
      const orderedQ = query(
        collection(db, path),
        where('ownerId', '==', uid),
        orderBy('createdAt', 'desc'),
        limit(20)
      );
      snap = await getDocs(orderedQ);
    } catch {
      console.warn('Firestore composite index missing for assessments; falling back to client-side sort.');
      snap = await getDocs(query(collection(db, path), where('ownerId', '==', uid), limit(20)));
    }
    if (snap.empty) return null;
    const sorted = snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt as Timestamp | undefined;
        return { ms: ts?.toMillis ? ts.toMillis() : 0, data, ts };
      })
      .sort((a, b) => b.ms - a.ms);
    const { data, ts } = sorted[0];
    const restoredAnswers =
      data.answers && typeof data.answers === 'object'
        ? sanitizeAssessmentAnswers(data.answers as Record<string, number | null>)
        : {};
    return {
      date: ts?.toDate ? ts.toDate().toISOString() : new Date().toISOString(),
      mode: data.mode === 'quick' ? 'quick' : 'full',
      answers: restoredAnswers,
      overallScore: Number(data.overallScore ?? 0),
      totalCorrect: Number(data.totalCorrect ?? 0),
      totalQuestions: Number(data.totalQuestions ?? 1),
      totalSkipped: Number(data.totalSkipped ?? 0),
      moduleScores: Array.isArray(data.moduleScores) ? data.moduleScores : [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudSimulatorRun(uid: string, run: SimulatorRun): Promise<void> {
  const id = safeDocId(run.id);
  const path = `users/${uid}/simulatorRuns/${id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'simulatorRuns', id), {
      ownerId: uid,
      profileId: run.profileId,
      profileTitle: run.profileTitle.slice(0, 80),
      monthsPlayed: Math.max(1, Math.min(6, Math.round(run.monthsPlayed))),
      finalBalance: Math.round(run.finalBalance),
      finalEmergency: Math.round(run.finalEmergency),
      savingsRate: Math.max(-200, Math.min(200, Math.round(run.savingsRate))),
      goalReached: Boolean(run.goalReached),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchCloudSimulatorRuns(uid: string): Promise<SimulatorRun[]> {
  const path = `users/${uid}/simulatorRuns`;
  try {
    let snap;
    try {
      const orderedQ = query(
        collection(db, path),
        where('ownerId', '==', uid),
        orderBy('createdAt', 'desc'),
        limit(30)
      );
      snap = await getDocs(orderedQ);
    } catch {
      console.warn('Firestore composite index missing for simulatorRuns; falling back to client-side sort.');
      snap = await getDocs(query(collection(db, path), where('ownerId', '==', uid), limit(30)));
    }
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt as Timestamp | undefined;
        const ms = ts?.toMillis ? ts.toMillis() : 0;
        return {
          ms,
          item: {
            id: d.id,
            profileId: (data.profileId as SimulatorRun['profileId']) ?? 'student',
            profileTitle: String(data.profileTitle ?? 'Simulator'),
            monthsPlayed: Number(data.monthsPlayed ?? 6),
            finalBalance: Number(data.finalBalance ?? 0),
            finalEmergency: Number(data.finalEmergency ?? 0),
            savingsRate: Number(data.savingsRate ?? 0),
            goalReached: Boolean(data.goalReached),
            date: ts?.toDate ? ts.toDate().toISOString() : new Date().toISOString(),
          },
        };
      })
      .sort((a, b) => b.ms - a.ms)
      .map((x) => x.item);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudLessonNote(uid: string, featureId: string, text: string): Promise<void> {
  const noteId = safeDocId(featureId);
  const path = `users/${uid}/notes/${noteId}`;
  try {
    if (!text.trim()) {
      await deleteDoc(doc(db, 'users', uid, 'notes', noteId));
      return;
    }
    await setDoc(doc(db, 'users', uid, 'notes', noteId), {
      ownerId: uid,
      featureId: noteId,
      text: text.slice(0, 4000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchCloudLessonNotes(uid: string): Promise<Record<string, string>> {
  const path = `users/${uid}/notes`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(100));
    const snap = await getDocs(q);
    const notes: Record<string, string> = {};
    snap.docs.forEach((d) => {
      const data = d.data();
      if (typeof data.featureId === 'string' && typeof data.text === 'string') {
        notes[data.featureId] = data.text;
      }
    });
    return notes;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudFeedback(
  uid: string,
  payload: { category: FeedbackItem['category']; name: string; subject: string; message: string }
): Promise<string> {
  const id = `fb_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  const path = `feedback/${id}`;
  try {
    await setDoc(doc(db, 'feedback', id), {
      ownerId: uid,
      category: payload.category,
      name: payload.name.slice(0, 80),
      subject: payload.subject.slice(0, 140),
      message: payload.message.slice(0, 2000),
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAdminCloudFeedback(): Promise<FeedbackItem[]> {
  const path = 'feedback';
  try {
    let snap;
    try {
      snap = await getDocs(query(collection(db, path), orderBy('createdAt', 'desc'), limit(100)));
    } catch {
      snap = await getDocs(query(collection(db, path), limit(100)));
    }
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt as Timestamp | undefined;
        return {
          ms: ts?.toMillis ? ts.toMillis() : 0,
          item: {
            id: d.id,
            category: (data.category as FeedbackItem['category']) ?? 'feedback',
            name: String(data.name ?? 'Learner'),
            subject: String(data.subject ?? ''),
            message: String(data.message ?? ''),
            status: (data.status as FeedbackItem['status']) ?? 'new',
            source: 'cloud' as const,
            date: ts?.toDate ? ts.toDate().toISOString() : new Date().toISOString(),
          },
        };
      })
      .sort((a, b) => b.ms - a.ms)
      .map((x) => x.item);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateAdminCloudFeedbackStatus(
  id: string,
  status: FeedbackItem['status']
): Promise<void> {
  const safeId = safeDocId(id);
  const path = `feedback/${safeId}`;
  try {
    await updateDoc(doc(db, 'feedback', safeId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteAdminCloudFeedback(id: string): Promise<void> {
  const safeId = safeDocId(id);
  const path = `feedback/${safeId}`;
  try {
    await deleteDoc(doc(db, 'feedback', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchContentSettings(): Promise<ContentSettings> {
  try {
    const snap = await getDoc(doc(db, 'contentSettings', 'global'));
    if (!snap.exists()) {
      return { unpublishedLessonIds: [], unpublishedModuleIds: [], customFaqs: [] };
    }
    const data = snap.data();
    return {
      unpublishedLessonIds: Array.isArray(data.unpublishedLessonIds)
        ? data.unpublishedLessonIds.filter((v): v is string => typeof v === 'string')
        : [],
      unpublishedModuleIds: Array.isArray(data.unpublishedModuleIds)
        ? data.unpublishedModuleIds.filter((v): v is string => typeof v === 'string')
        : [],
      customFaqs: Array.isArray(data.customFaqs)
        ? (data.customFaqs as CustomFaqEntry[]).filter(
            (f) => f && typeof f.id === 'string' && typeof f.question === 'string' && typeof f.answer === 'string'
          )
        : [],
      updatedAt: (data.updatedAt as Timestamp | undefined)?.toDate?.().toISOString(),
    };
  } catch {
    return { unpublishedLessonIds: [], unpublishedModuleIds: [], customFaqs: [] };
  }
}

export async function saveAdminContentSettings(settings: ContentSettings): Promise<void> {
  const path = 'contentSettings/global';
  try {
    await setDoc(doc(db, 'contentSettings', 'global'), {
      unpublishedLessonIds: settings.unpublishedLessonIds.slice(0, 100),
      unpublishedModuleIds: settings.unpublishedModuleIds.slice(0, 20),
      customFaqs: settings.customFaqs.slice(0, 50),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    let snap;
    try {
      snap = await getDocs(
        query(
          collection(db, 'leaderboard'),
          orderBy('overallScore', 'desc'),
          orderBy('completedCount', 'desc'),
          limit(50)
        )
      );
    } catch {
      snap = await getDocs(query(collection(db, 'leaderboard'), limit(50)));
    }
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.updatedAt as Timestamp | undefined;
        return {
          userId: d.id,
          displayName: String(data.displayName ?? 'Learner').slice(0, 40),
          overallScore: Number(data.overallScore ?? 0),
          completedCount: Number(data.completedCount ?? 0),
          streakCount: Number(data.streakCount ?? 0),
          updatedAt: ts?.toDate ? ts.toDate().toISOString() : new Date().toISOString(),
        };
      })
      .sort((a, b) => b.overallScore - a.overallScore || b.completedCount - a.completedCount)
      .slice(0, 20);
  } catch {
    return [];
  }
}

export async function publishLeaderboardEntry(
  uid: string,
  entry: { displayName: string; overallScore: number; completedCount: number; streakCount: number }
): Promise<void> {
  const path = `leaderboard/${uid}`;
  try {
    await setDoc(doc(db, 'leaderboard', uid), {
      ownerId: uid,
      displayName: (entry.displayName.trim() || 'Learner').slice(0, 40),
      overallScore: Math.max(0, Math.min(100, Math.round(entry.overallScore))),
      completedCount: Math.max(0, Math.min(95, Math.round(entry.completedCount))),
      streakCount: Math.max(0, Math.min(3650, Math.round(entry.streakCount))),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeLeaderboardEntry(uid: string): Promise<void> {
  const path = `leaderboard/${uid}`;
  try {
    await deleteDoc(doc(db, 'leaderboard', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteCloudUserData(uid: string): Promise<void> {
  try {
    await clearCloudChatMessages(uid);
    for (const sub of ['quizAttempts', 'assessments', 'simulatorRuns', 'notes']) {
      const q = query(collection(db, `users/${uid}/${sub}`), where('ownerId', '==', uid), limit(100));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const batch = writeBatch(db);
        snap.docs.forEach((d) => batch.delete(d.ref));
        await batch.commit();
      }
    }
    // Remove opt-in leaderboard entry owned by this user
    await deleteDoc(doc(db, 'leaderboard', uid)).catch(() => {
      // Ignore if user never opted into the leaderboard
    });
    // Remove feedback records owned by this user
    try {
      const fbQ = query(collection(db, 'feedback'), where('ownerId', '==', uid), limit(100));
      const fbSnap = await getDocs(fbQ);
      if (!fbSnap.empty) {
        const fbBatch = writeBatch(db);
        fbSnap.docs.forEach((d) => fbBatch.delete(d.ref));
        await fbBatch.commit();
      }
    } catch {
      // Non-fatal if user has no feedback or rules restrict deletion
    }
    await deleteDoc(doc(db, 'users', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `users/${uid}`);
  }
}
