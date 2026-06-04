import { useAuth } from '@/context/AuthContext';
import { getUserProfile, saveUserProfile, updateUserProfile as updateUserProfileFirestore } from '@/lib/firestore';
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';

type UserProfile = {
  displayName: string;
  email: string;
  photoURL?: string;
};

type UserProfileContextValue = {
  profile: UserProfile | null;
  loading: boolean;
  updateProfile: (data: Partial<{ displayName: string; photoURL: string }>) => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const UserProfileContext = createContext<UserProfileContextValue | null>(null);

export function UserProfileProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async () => {
    if (!user?.uid) {
      setProfile(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const data = await getUserProfile(user.uid);
      if (data) {
        setProfile({
          displayName: data.displayName,
          email: data.email,
          photoURL: data.photoURL,
        });
      } else {
        // First time user — create profile from auth data
        const newProfile: UserProfile = {
          displayName: user.displayName || '',
          email: user.email || '',
          photoURL: user.photoURL || undefined,
        };
        setProfile(newProfile);
        await saveUserProfile(user.uid, newProfile);
      }
    } catch {
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, [user?.uid, user?.displayName, user?.email, user?.photoURL]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const updateProfile = useCallback(
    async (data: Partial<{ displayName: string; photoURL: string }>) => {
      if (!user?.uid) return;

      // Optimistic update
      setProfile((prev) => (prev ? { ...prev, ...data } : prev));

      try {
        await updateUserProfileFirestore(user.uid, data);
      } catch {
        // Firestore sync failed, but local state is updated
      }
    },
    [user?.uid],
  );

  const refreshProfile = useCallback(async () => {
    await loadProfile();
  }, [loadProfile]);

  const value = useMemo(
    () => ({ profile, loading, updateProfile, refreshProfile }),
    [profile, loading, updateProfile, refreshProfile],
  );

  return <UserProfileContext.Provider value={value}>{children}</UserProfileContext.Provider>;
}

export function useUserProfile() {
  const ctx = useContext(UserProfileContext);
  if (!ctx) throw new Error('useUserProfile must be used within UserProfileProvider');
  return ctx;
}