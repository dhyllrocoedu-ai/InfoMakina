import { ProfileSection } from '@/components/ProfileSection';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SettingRow } from '@/components/SettingRow';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { useUserProfile } from '@/context/UserProfileContext';
import { routes } from '@/lib/routes';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const LANGUAGE_MAP: Record<string, string> = {
  en: 'English',
  fil: 'Filipino',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  ja: 'Japanese',
  ko: 'Korean',
  zh: 'Chinese',
};

const CURRENCY_MAP: Record<string, string> = {
  USD: '$ USD',
  EUR: '€ EUR',
  GBP: '£ GBP',
  PHP: '₱ PHP',
  JPY: '¥ JPY',
};

const PROVIDER_ICON_MAP: Record<string, keyof typeof Ionicons.glyphMap> = {
  google: 'logo-google',
  apple: 'logo-apple',
  facebook: 'logo-facebook',
  github: 'logo-github',
};

export default function ProfileScreen() {
  const { user, logout, firebaseReady, signInWithGoogle } = useAuth();
  const {
    profile,
    loading,
    updateProfile,
    updateNotifications,
    disconnectAccount,
    connectAccount,
  } = useUserProfile();
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  async function handlePickPhoto() {
    if (!user) return;

    // Request permission
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Please allow access to your photos to change your profile picture.');
      return;
    }

    // Pick image
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (result.canceled || !result.assets[0]) return;

    const uri = result.assets[0].uri;
    setUploadingPhoto(true);

    try {
      // For now, use the local URI directly (works in development)
      // In production, you'd upload to Firebase Storage or a CDN
      // and store the remote URL instead
      await updateProfile({ photoURL: uri });
      Alert.alert('Success', 'Profile photo updated!');
    } catch {
      Alert.alert('Error', 'Failed to update profile photo.');
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleTakePhoto() {
    if (!user) return;

    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Required', 'Please allow camera access to take a profile picture.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (result.canceled || !result.assets[0]) return;

    const uri = result.assets[0].uri;
    setUploadingPhoto(true);

    try {
      await updateProfile({ photoURL: uri });
      Alert.alert('Success', 'Profile photo updated!');
    } catch {
      Alert.alert('Error', 'Failed to update profile photo.');
    } finally {
      setUploadingPhoto(false);
    }
  }

  function handlePhotoAction() {
    Alert.alert(
      'Change Profile Photo',
      'Choose an option',
      [
        { text: 'Take Photo', onPress: handleTakePhoto },
        { text: 'Choose from Library', onPress: handlePickPhoto },
        { text: 'Cancel', style: 'cancel' },
      ],
    );
  }

  async function handleLogout() {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace(firebaseReady ? routes.login : routes.home);
        },
      },
    ]);
  }

  async function handleConnectGoogle() {
    try {
      await signInWithGoogle();
      if (user) {
        connectAccount({
          provider: 'google',
          connectedAt: Date.now(),
          email: user.email || '',
          displayName: user.displayName || '',
        });
      }
    } catch {
      // User cancelled or error
    }
  }

  async function handleDisconnectGoogle() {
    Alert.alert('Disconnect Google', 'Remove your Google account connection?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Disconnect',
        style: 'destructive',
        onPress: () => disconnectAccount('google'),
      },
    ]);
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="Profile" subtitle="Account and preferences" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  const fullName = [profile?.firstName, profile?.lastName]
    .filter(Boolean)
    .join(' ') || profile?.displayName || user?.displayName || 'User';

  const hasGoogleConnection = profile?.connectedAccounts?.some(
    (a) => a.provider === 'google',
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Profile" subtitle="Account and preferences" />

        {/* ─── 1. Identity & Public Details ─────────────────────── */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            {profile?.photoURL || user?.photoURL ? (
              <Image
                source={{ uri: profile?.photoURL || user?.photoURL || '' }}
                style={styles.avatar}
              />
            ) : (
              <View style={styles.avatar}>
                <Ionicons name="person" size={40} color={colors.textSecondary} />
              </View>
            )}
            <Pressable
              style={[styles.avatarEdit, uploadingPhoto && styles.avatarEditDisabled]}
              onPress={handlePhotoAction}
              disabled={uploadingPhoto}
            >
              {uploadingPhoto ? (
                <ActivityIndicator size="small" color={colors.text} />
              ) : (
                <Ionicons name="camera" size={14} color={colors.text} />
              )}
            </Pressable>
          </View>

          <View style={styles.identityInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{fullName}</Text>
              {profile?.verificationStatus === 'verified' && (
                <Ionicons name="checkmark-circle" size={18} color={colors.accent} />
              )}
            </View>
            {profile?.username ? (
              <Text style={styles.username}>@{profile.username}</Text>
            ) : null}
            <Text style={styles.email}>
              {user?.email ?? (firebaseReady ? 'Not signed in' : 'Demo mode')}
            </Text>
            {profile?.bio ? (
              <Text style={styles.bio} numberOfLines={2}>
                {profile.bio}
              </Text>
            ) : null}
          </View>

          <Pressable
            style={styles.editProfileButton}
            onPress={() => router.push('/(tabs)/edit-profile' as any)}
          >
            <Ionicons name="pencil" size={16} color={colors.primary} />
            <Text style={styles.editProfileText}>Edit</Text>
          </Pressable>
        </View>

        {!user && firebaseReady && (
          <Pressable style={styles.signInButton} onPress={() => router.push(routes.login)}>
            <Text style={styles.signInButtonText}>Sign in</Text>
          </Pressable>
        )}

        {user && (
          <>
            {/* ─── 2. Contact & Account Credentials ─────────────── */}
            <ProfileSection title="Contact & Security" icon="shield-checkmark">
              <SettingRow
                label="Email"
                description={profile?.emailVerified ? 'Verified' : 'Pending verification'}
                icon="mail"
                iconColor={profile?.emailVerified ? colors.success : colors.warning}
                value={user.email || ''}
                badge={profile?.emailVerified ? 'Verified' : 'Pending'}
                badgeColor={profile?.emailVerified ? colors.success : colors.warning}
                showChevron={!profile?.emailVerified}
                onPress={
                  profile?.emailVerified
                    ? undefined
                    : () => router.push('/(auth)/verify-email' as any)
                }
                isFirst
              />
              <SettingRow
                label="Phone"
                description={
                  profile?.phone
                    ? profile.phoneVerified
                      ? 'Verified'
                      : 'Pending verification'
                    : 'Not linked'
                }
                icon="call"
                iconColor={profile?.phone ? colors.accent : colors.textMuted}
                value={profile?.phone || 'Add phone'}
                showChevron
                onPress={() => {}}
              />
              <SettingRow
                label="Change Password"
                description="Update your account password"
                icon="key"
                iconColor={colors.accent}
                showChevron
                onPress={() => router.push('/(tabs)/change-password' as any)}
                isLast
              />
            </ProfileSection>

            {/* ─── 3. Preferences & App Settings ────────────────── */}
            <ProfileSection title="Preferences" icon="options">
              <SettingRow
                label="Theme"
                icon="moon"
                iconColor={colors.accent}
                value={
                  profile?.theme === 'system'
                    ? 'System Default'
                    : profile?.theme === 'dark'
                    ? 'Dark Mode'
                    : 'Light Mode'
                }
                showChevron
                onPress={() =>
                  updateProfile({
                    theme:
                      profile?.theme === 'dark'
                        ? 'light'
                        : profile?.theme === 'light'
                        ? 'system'
                        : 'dark',
                  })
                }
                isFirst
              />
              <SettingRow
                label="Language"
                icon="language"
                iconColor={colors.textMuted}
                value={LANGUAGE_MAP[profile?.language || 'en'] || 'English'}
                showChevron
                onPress={() => {
                  const langs = Object.keys(LANGUAGE_MAP);
                  const currentIdx = langs.indexOf(profile?.language || 'en');
                  const nextLang = langs[(currentIdx + 1) % langs.length];
                  updateProfile({ language: nextLang });
                }}
              />
              <SettingRow
                label="Date Format"
                icon="calendar"
                iconColor={colors.textMuted}
                value={profile?.dateFormat || 'DD/MM/YYYY'}
                showChevron
                onPress={() => {
                  const formats = ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'] as const;
                  const currentIdx = formats.indexOf(profile?.dateFormat || 'DD/MM/YYYY');
                  updateProfile({ dateFormat: formats[(currentIdx + 1) % formats.length] });
                }}
              />
              <SettingRow
                label="Currency"
                icon="cash"
                iconColor={colors.success}
                value={CURRENCY_MAP[profile?.currency || 'USD'] || '$ USD'}
                showChevron
                onPress={() => {
                  const currencies = Object.keys(CURRENCY_MAP);
                  const currentIdx = currencies.indexOf(profile?.currency || 'USD');
                  updateProfile({ currency: currencies[(currentIdx + 1) % currencies.length] });
                }}
              />
              <SettingRow
                label="Metric Units"
                description="Use km, kg, °C instead of miles, lbs, °F"
                icon="speedometer"
                iconColor={colors.textMuted}
                showToggle
                toggleValue={profile?.metricUnits ?? true}
                onToggleChange={(v) => updateProfile({ metricUnits: v })}
                isLast
              />
            </ProfileSection>

            {/* ─── 4. Privacy & Authorization Control ───────────── */}
            <ProfileSection title="Privacy & Sessions" icon="lock-closed">
              <SettingRow
                label="Profile Visibility"
                description={
                  profile?.visibility === 'public'
                    ? 'Anyone can see your profile'
                    : profile?.visibility === 'private'
                    ? 'Only approved followers'
                    : 'Hidden from everyone'
                }
                icon="eye"
                iconColor={colors.accent}
                value={
                  profile?.visibility === 'public'
                    ? 'Public'
                    : profile?.visibility === 'private'
                    ? 'Private'
                    : 'Hidden'
                }
                showChevron
                onPress={() => {
                  const modes = ['public', 'private', 'hidden'] as const;
                  const currentIdx = modes.indexOf(profile?.visibility || 'public');
                  updateProfile({ visibility: modes[(currentIdx + 1) % modes.length] });
                }}
                isFirst
              />
              <SettingRow
                label="Profile Discovery"
                description="Allow others to find you by email"
                icon="search"
                iconColor={colors.textMuted}
                showToggle
                toggleValue={profile?.allowProfileDiscovery ?? true}
                onToggleChange={(v) => updateProfile({ allowProfileDiscovery: v })}
              />
              <SettingRow
                label="Activity Status"
                description="Show when you're active"
                icon="pulse"
                iconColor={colors.success}
                showToggle
                toggleValue={profile?.showActivityStatus ?? true}
                onToggleChange={(v) => updateProfile({ showActivityStatus: v })}
              />

              {/* OAuth Connections */}
              <View style={styles.subHeader}>
                <Text style={styles.subHeaderText}>Connected Accounts</Text>
              </View>
              {hasGoogleConnection ? (
                <SettingRow
                  label="Google"
                  description={
                    profile?.connectedAccounts?.find((a) => a.provider === 'google')?.email || ''
                  }
                  icon="logo-google"
                  iconColor="#DB4437"
                  badge="Connected"
                  badgeColor={colors.success}
                  showChevron
                  onPress={handleDisconnectGoogle}
                  isLast={!hasGoogleConnection}
                />
              ) : (
                <SettingRow
                  label="Google"
                  description="Connect your Google account"
                  icon="logo-google"
                  iconColor="#DB4437"
                  showChevron
                  onPress={handleConnectGoogle}
                  isLast
                />
              )}
            </ProfileSection>

            {/* ─── 5. Notifications Hub ─────────────────────────── */}
            <ProfileSection title="Notifications" icon="notifications">
              <SettingRow
                label="Push Notifications"
                description="Receive alerts on your device"
                icon="notifications"
                iconColor={colors.primary}
                showToggle
                toggleValue={profile?.notifications?.pushEnabled ?? true}
                onToggleChange={(v) => updateNotifications({ pushEnabled: v })}
                isFirst
              />
              <SettingRow
                label="Email Digests"
                description="Weekly summary via email"
                icon="mail"
                iconColor={colors.textMuted}
                showToggle
                toggleValue={profile?.notifications?.emailDigests ?? false}
                onToggleChange={(v) => updateNotifications({ emailDigests: v })}
              />
              <SettingRow
                label="SMS Alerts"
                description="Critical alerts via text message"
                icon="chatbubbles"
                iconColor={colors.textMuted}
                showToggle
                toggleValue={profile?.notifications?.smsAlerts ?? false}
                onToggleChange={(v) => updateNotifications({ smsAlerts: v })}
              />

              <View style={styles.subHeader}>
                <Text style={styles.subHeaderText}>Notification Topics</Text>
              </View>
              <SettingRow
                label="Marketing Updates"
                icon="megaphone"
                iconColor={colors.warning}
                showToggle
                toggleValue={profile?.notifications?.marketingUpdates ?? false}
                onToggleChange={(v) => updateNotifications({ marketingUpdates: v })}
              />
              <SettingRow
                label="Transactional Alerts"
                icon="receipt"
                iconColor={colors.textMuted}
                showToggle
                toggleValue={profile?.notifications?.transactionalAlerts ?? true}
                onToggleChange={(v) => updateNotifications({ transactionalAlerts: v })}
              />
              <SettingRow
                label="Security Alerts"
                icon="shield"
                iconColor={colors.success}
                showToggle
                toggleValue={profile?.notifications?.securityAlerts ?? true}
                onToggleChange={(v) => updateNotifications({ securityAlerts: v })}
              />
              <SettingRow
                label="Content Updates"
                icon="book"
                iconColor={colors.accent}
                showToggle
                toggleValue={profile?.notifications?.contentUpdates ?? true}
                onToggleChange={(v) => updateNotifications({ contentUpdates: v })}
              />
              <SettingRow
                label="Community"
                icon="people"
                iconColor={colors.textMuted}
                showToggle
                toggleValue={profile?.notifications?.communityNotifications ?? false}
                onToggleChange={(v) => updateNotifications({ communityNotifications: v })}
                isLast
              />
            </ProfileSection>

            {/* ─── Sign Out ─────────────────────────────────────── */}
            <Pressable style={styles.logoutButton} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={20} color={colors.primary} />
              <Text style={styles.logoutText}>Sign out</Text>
            </Pressable>
          </>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>InfoMakina v1.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.xl * 3,
  },

  // Profile Card
  profileCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarEdit: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 26,
    height: 26,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
  },
  avatarEditDisabled: {
    opacity: 0.5,
  },
  identityInfo: {
    flex: 1,
    paddingTop: spacing.xs,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  name: { ...typography.heading, color: colors.text, fontSize: 20 },
  username: { ...typography.caption, color: colors.accent, marginTop: 2 },
  email: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  bio: { ...typography.caption, color: colors.textMuted, marginTop: spacing.xs },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  editProfileText: { ...typography.label, color: colors.primary },

  // Sign In Button
  signInButton: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  signInButtonText: { ...typography.subheading, color: '#FFF' },

  // Sub Headers
  subHeader: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surfaceElevated,
  },
  subHeaderText: { ...typography.label, color: colors.textMuted, textTransform: 'uppercase' },

  // Logout
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  logoutText: { color: colors.primary, fontWeight: '600', fontSize: 16 },

  // Footer
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  footerText: { ...typography.caption, color: colors.textMuted },
});