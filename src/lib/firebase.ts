import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  getAuth,
  GoogleAuthProvider,
  setPersistence,
} from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export async function applyAuthPersistence(stayLoggedIn: boolean): Promise<void> {
  try {
    await setPersistence(auth, stayLoggedIn ? browserLocalPersistence : browserSessionPersistence);
  } catch (err) {
    console.warn('Auth persistence fallback:', err);
  }
}

// Default to session-only persistence unless user opts into "Stay logged in"
const initialStay =
  typeof window !== 'undefined' &&
  localStorage.getItem('pocketsaathi_v2_stay_logged_in') === 'true';
void applyAuthPersistence(initialStay);

export function formatFirebaseAuthError(error: unknown): { code: string; message: string } {
  const rawCode =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code ?? '')
      : '';

  switch (rawCode) {
    case 'auth/popup-closed-by-user':
      return { code: rawCode, message: 'Sign-in window was closed before completing. Please try again.' };
    case 'auth/cancelled-popup-request':
      return { code: rawCode, message: 'Another sign-in popup is already open. Please finish or close it.' };
    case 'auth/popup-blocked':
      return {
        code: rawCode,
        message:
          'Your browser blocked the Google Sign-In popup. Allow popups for this site in your address bar (or open the app in a full browser tab) and click Continue with Google again—or continue as a Guest.',
      };
    case 'auth/unauthorized-domain':
      return {
        code: rawCode,
        message:
          'This domain is not yet authorized in Firebase Authentication > Settings > Authorized domains.',
      };
    case 'auth/operation-not-allowed':
      return {
        code: rawCode,
        message:
          'Email/Password sign-in is not enabled in Firebase Console yet. Use Continue with Google right now, or enable Email/Password under Firebase Console → Authentication → Sign-in method.',
      };
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return { code: rawCode, message: 'Invalid email or password. Please double-check or reset your password.' };
    case 'auth/email-already-in-use':
      return { code: rawCode, message: 'An account with this email already exists. Try signing in instead.' };
    case 'auth/weak-password':
      return { code: rawCode, message: 'Choose a stronger password (at least 6 characters).' };
    case 'auth/invalid-email':
      return { code: rawCode, message: 'Please enter a valid email address.' };
    case 'auth/network-request-failed':
      return { code: rawCode, message: 'Network error while contacting Firebase. Check your connection and retry.' };
    case 'auth/too-many-requests':
      return { code: rawCode, message: 'Too many attempts. Please wait a minute and try again.' };
    case 'auth/configuration-not-found':
      return {
        code: rawCode,
        message: 'Firebase Authentication is not fully configured for this project yet.',
      };
    default: {
      const msg = error instanceof Error ? error.message : 'Authentication failed. Please try again.';
      return { code: rawCode || 'auth/unknown', message: msg };
    }
  }
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;

export async function testConnection(): Promise<void> {
  if (connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
