import { firebaseConfig, isFirebaseConfigured } from '@/config/firebase';
import { initializeApp } from 'firebase/app';
import {
    arrayRemove,
    arrayUnion,
    collection,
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
    where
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

/** User profile document */
export interface UserProfileDoc {
  displayName: string;
  email: string;
  photoURL?: string;
  createdAt: ReturnType<typeof serverTimestamp>;
  updatedAt: ReturnType<typeof serverTimestamp>;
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
 * Save or update user profile in Firestore
 */
export async function saveUserProfile(
  uid: string,
  data: { displayName: string; email: string; photoURL?: string },
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;

  const userRef = doc(db, COLLECTIONS.users, uid);
  await setDoc(
    userRef,
    {
      ...data,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

/**
 * Get user profile from Firestore
 */
export async function getUserProfile(uid: string): Promise<UserProfileDoc | null> {
  const db = getFirestoreDb();
  if (!db) return null;

  const userRef = doc(db, COLLECTIONS.users, uid);
  const snap = await getDoc(userRef);
  return snap.exists() ? (snap.data() as UserProfileDoc) : null;
}

/**
 * Update user profile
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
    updatedAt: serverTimestamp(),
  });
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