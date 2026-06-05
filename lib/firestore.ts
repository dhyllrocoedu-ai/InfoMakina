import { firebaseConfig, isFirebaseConfigured } from '@/config/firebase';
import {
  ActiveSession,
  ConnectedAccount,
  NotificationPreferences,
  ProfileUpdatePayload,
  UserProfile,
} from '@/types';
import { initializeApp } from 'firebase/app';
import {
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  DocumentData,
  Firestore,
  getDoc,
  getDocs,
  getFirestore,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';

let firestoreInstance: Firestore | null = null;

export function getFirestoreDb(): Firestore | null {
  if (!isFirebaseConfigured()) return null;
  if (firestoreInstance) return firestoreInstance;

  const app = initializeApp(firebaseConfig);
  firestoreInstance = getFirestore(app);
  return firestoreInstance;
}

/** Collection references */
export const COLLECTIONS = {
  users: 'users',
  favorites: 'favorites',
  progress: 'progress',
  content: 'content',
} as const;

/** Default notification preferences */
export const DEFAULT_NOTIFICATIONS: NotificationPreferences = {
  pushEnabled: true,
  emailDigests: false,
  smsAlerts: false,
  marketingUpdates: false,
  transactionalAlerts: true,
  securityAlerts: true,
  contentUpdates: true,
  communityNotifications: false,
};

/** Default user profile values */
export function createDefaultProfile(email: string, displayName?: string): UserProfile {
  return {
    displayName: displayName || '',
    username: '',
    firstName: '',
    lastName: '',
    bio: '',
    photoURL: undefined,
    verificationStatus: 'unverified',
    email: email,
    emailVerified: false,
    phone: undefined,
    phoneVerified: false,
    theme: 'system',
    language: 'en',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    dateFormat: 'DD/MM/YYYY',
    currency: 'USD',
    metricUnits: true,
    visibility: 'public',
    allowProfileDiscovery: true,
    showActivityStatus: true,
    notifications: { ...DEFAULT_NOTIFICATIONS },
    connectedAccounts: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

/** User favorites document */
export interface UserFavoritesDoc {
  userId: string;
  itemIds: string[];
  updatedAt: ReturnType<typeof serverTimestamp>;
}

/** User progress document */
export interface UserProgressDoc {
  userId: string;
  triviaScore: number;
  triviaAttempts: number;
  itemsViewed: string[];
  lastActive: ReturnType<typeof serverTimestamp>;
  updatedAt: ReturnType<typeof serverTimestamp>;
}

/**
 * Save or update user profile in Firestore (legacy compat)
 * Accepts partial data to avoid passing undefined values to Firestore
 */
export async function saveUserProfile(
  uid: string,
  data: Partial<{ displayName: string; email: string; photoURL: string }>,
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  // Filter out undefined values — Firestore rejects them
  const cleanData: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) {
      cleanData[key] = value;
    }
  }

  const userRef = doc(db, COLLECTIONS.users, uid);
  await setDoc(
    userRef,
    {
      ...cleanData,
      updatedAt: Date.now(),
    },
    { merge: true },
  );
}

/**
 * Remove undefined values from an object (Firestore rejects undefined)
 */
function removeUndefinedValues(obj: Record<string, unknown>): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== undefined) {
      // Also clean nested objects
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        clean[key] = removeUndefinedValues(value as Record<string, unknown>);
      } else {
        clean[key] = value;
      }
    }
  }
  return clean;
}

/**
 * Save full user profile to Firestore
 */
export async function saveFullUserProfile(uid: string, profile: UserProfile): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const userRef = doc(db, COLLECTIONS.users, uid);
  const cleanProfile = removeUndefinedValues(profile as unknown as Record<string, unknown>);
  await setDoc(userRef, {
    ...cleanProfile,
    updatedAt: Date.now(),
  }, { merge: true });
}

/**
 * Get user profile from Firestore (legacy compat)
 */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const db = getFirestoreDb();
  if (!db) return null;

  const userRef = doc(db, COLLECTIONS.users, uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return null;

  const data = snap.data();
  // Merge with defaults for any missing fields
  return {
    ...createDefaultProfile(data.email || '', data.displayName),
    ...data,
  } as UserProfile;
}

/**
 * Update user profile (legacy compat)
 */
export async function updateUserProfile(
  uid: string,
  data: Partial<{ displayName: string; photoURL: string }>,
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const userRef = doc(db, COLLECTIONS.users, uid);
  await updateDoc(userRef, {
    ...data,
    updatedAt: Date.now(),
  });
}

/**
 * Update user profile with extended fields
 */
export async function updateFullUserProfile(
  uid: string,
  data: ProfileUpdatePayload,
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const userRef = doc(db, COLLECTIONS.users, uid);
  const cleanData = removeUndefinedValues(data as unknown as Record<string, unknown>);
  await updateDoc(userRef, {
    ...cleanData,
    updatedAt: Date.now(),
  });
}

/**
 * Update notification preferences
 */
export async function updateNotificationPreferences(
  uid: string,
  notifications: Partial<NotificationPreferences>,
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const userRef = doc(db, COLLECTIONS.users, uid);
  const snap = await getDoc(userRef);
  const current = snap.exists() ? snap.data() : {};
  const currentNotifications = current.notifications || DEFAULT_NOTIFICATIONS;

  await updateDoc(userRef, {
    notifications: { ...currentNotifications, ...notifications },
    updatedAt: Date.now(),
  });
}

/**
 * Add connected account
 */
export async function addConnectedAccount(
  uid: string,
  account: ConnectedAccount,
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const userRef = doc(db, COLLECTIONS.users, uid);
  const snap = await getDoc(userRef);
  const current = snap.exists() ? snap.data() : {};
  const accounts: ConnectedAccount[] = current.connectedAccounts || [];

  // Replace any existing account from same provider
  const filtered = accounts.filter((a) => a.provider !== account.provider);

  await updateDoc(userRef, {
    connectedAccounts: [...filtered, account],
    updatedAt: Date.now(),
  });
}

/**
 * Remove connected account
 */
export async function removeConnectedAccount(
  uid: string,
  provider: string,
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const userRef = doc(db, COLLECTIONS.users, uid);
  const snap = await getDoc(userRef);
  const current = snap.exists() ? snap.data() : {};
  const accounts: ConnectedAccount[] = current.connectedAccounts || [];

  await updateDoc(userRef, {
    connectedAccounts: accounts.filter((a) => a.provider !== provider),
    updatedAt: Date.now(),
  });
}

/**
 * Save active session
 */
export async function saveActiveSession(
  uid: string,
  session: ActiveSession,
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const sessionRef = doc(db, `users/${uid}/sessions/${session.id}`);
  await setDoc(sessionRef, session, { merge: true });
}

/**
 * Get active sessions
 */
export async function getActiveSessions(uid: string): Promise<ActiveSession[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const sessionsRef = collection(db, `users/${uid}/sessions`);
  const snap = await getDocs(sessionsRef);
  return snap.docs.map((d) => d.data() as ActiveSession);
}

/**
 * Remove session
 */
export async function removeSession(uid: string, sessionId: string): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  await deleteDoc(doc(db, `users/${uid}/sessions/${sessionId}`));
}

/**
 * Remove all sessions except current
 */
export async function removeAllOtherSessions(
  uid: string,
  currentSessionId: string,
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const sessionsRef = collection(db, `users/${uid}/sessions`);
  const snap = await getDocs(sessionsRef);

  for (const d of snap.docs) {
    if (d.id !== currentSessionId) {
      await deleteDoc(d.ref);
    }
  }
}

/**
 * Toggle favorite item for a user
 */
export async function toggleFavoriteItem(uid: string, itemId: string): Promise<string[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const favRef = doc(db, COLLECTIONS.favorites, uid);
  const snap = await getDoc(favRef);

  if (snap.exists()) {
    const data = snap.data();
    const itemIds: string[] = data.itemIds || [];
    const isFav = itemIds.includes(itemId);

    await updateDoc(favRef, {
      itemIds: isFav ? arrayRemove(itemId) : arrayUnion(itemId),
      updatedAt: serverTimestamp(),
    });

    return isFav ? itemIds.filter((id: string) => id !== itemId) : [...itemIds, itemId];
  } else {
    await setDoc(favRef, {
      userId: uid,
      itemIds: [itemId],
      updatedAt: serverTimestamp(),
    });
    return [itemId];
  }
}

/**
 * Get user favorites
 */
export async function getUserFavorites(uid: string): Promise<string[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const favRef = doc(db, COLLECTIONS.favorites, uid);
  const snap = await getDoc(favRef);

  if (snap.exists()) {
    const data = snap.data();
    return data.itemIds || [];
  }
  return [];
}

/**
 * Set all favorites for a user (bulk sync)
 */
export async function setUserFavorites(uid: string, itemIds: string[]): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const favRef = doc(db, COLLECTIONS.favorites, uid);
  await setDoc(
    favRef,
    {
      userId: uid,
      itemIds,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

/**
 * Record trivia attempt
 */
export async function recordTriviaAttempt(
  uid: string,
  correct: boolean,
): Promise<UserProgressDoc | null> {
  const db = getFirestoreDb();
  if (!db) return null;

  const progressRef = doc(db, COLLECTIONS.progress, uid);
  const snap = await getDoc(progressRef);

  const increment = correct ? 1 : 0;

  if (snap.exists()) {
    const data = snap.data();
    await updateDoc(progressRef, {
      triviaScore: (data.triviaScore || 0) + increment,
      triviaAttempts: (data.triviaAttempts || 0) + 1,
      lastActive: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      ...data,
      triviaScore: (data.triviaScore || 0) + increment,
      triviaAttempts: (data.triviaAttempts || 0) + 1,
    } as UserProgressDoc;
  } else {
    const newProgress: Partial<UserProgressDoc> = {
      userId: uid,
      triviaScore: increment,
      triviaAttempts: 1,
      itemsViewed: [],
      lastActive: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(progressRef, newProgress);
    return newProgress as UserProgressDoc;
  }
}

/**
 * Record item view
 */
export async function recordItemView(uid: string, itemId: string): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const progressRef = doc(db, COLLECTIONS.progress, uid);
  const snap = await getDoc(progressRef);

  if (snap.exists()) {
    await updateDoc(progressRef, {
      itemsViewed: arrayUnion(itemId),
      lastActive: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } else {
    await setDoc(progressRef, {
      userId: uid,
      triviaScore: 0,
      triviaAttempts: 0,
      itemsViewed: [itemId],
      lastActive: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
}

/**
 * Get user progress
 */
export async function getUserProgress(uid: string): Promise<UserProgressDoc | null> {
  const db = getFirestoreDb();
  if (!db) return null;

  const progressRef = doc(db, COLLECTIONS.progress, uid);
  const snap = await getDoc(progressRef);
  return snap.exists() ? (snap.data() as UserProgressDoc) : null;
}

/**
 * Sync local content items to Firestore (admin/seed operation)
 */
export async function seedContentToFirestore(items: DocumentData[]): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const contentRef = collection(db, COLLECTIONS.content);

  for (const item of items) {
    const itemRef = doc(contentRef, item.id);
    await setDoc(itemRef, item, { merge: true });
  }
}

/**
 * Get all content from Firestore
 */
export async function getContentFromFirestore(): Promise<DocumentData[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const contentRef = collection(db, COLLECTIONS.content);
  const snap = await getDocs(contentRef);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Get content items by type from Firestore
 */
export async function getContentByType(type: string): Promise<DocumentData[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const contentRef = collection(db, COLLECTIONS.content);
  const q = query(contentRef, where('type', '==', type));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}