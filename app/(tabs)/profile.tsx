import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useAuth } from '@/context/AuthContext';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { routes } from '@/lib/routes';

export default function ProfileScreen() {
  const { user, logout, firebaseReady } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [metricUnits, setMetricUnits] = useState(true);

  async function handleLogout() {
    await logout();
    router.replace(firebaseReady ? routes.login : routes.home);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView>
        <ScreenHeader title="Profile" subtitle="Account and preferences" />

        <View style={styles.card}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={32} color={colors.text} />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.name}>
              {user?.displayName ?? (user ? 'InfoMakina User' : 'Guest')}
            </Text>
            <Text style={styles.email}>
              {user?.email ?? (firebaseReady ? 'Not signed in' : 'Demo mode — configure Firebase')}
            </Text>
          </View>
        </View>

        {!user && firebaseReady && (
          <Pressable style={styles.primaryButton} onPress={() => router.push(routes.login)}>
            <Text style={styles.primaryButtonText}>Sign in</Text>
          </Pressable>
        )}

        <Text style={styles.sectionLabel}>Preferences</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingText}>Push notifications</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ true: colors.primary }}
          />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingText}>Metric units</Text>
          <Switch
            value={metricUnits}
            onValueChange={setMetricUnits}
            trackColor={{ true: colors.primary }}
          />
        </View>

        {user && (
          <Pressable style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={20} color={colors.primary} />
            <Text style={styles.logoutText}>Sign out</Text>
          </Pressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userInfo: { flex: 1 },
  name: { ...typography.subheading, color: colors.text },
  email: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  primaryButton: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  primaryButtonText: { ...typography.subheading, color: colors.text },
  sectionLabel: {
    ...typography.label,
    color: colors.textMuted,
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingText: { ...typography.body, color: colors.text },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    margin: spacing.lg,
    padding: spacing.md,
  },
  logoutText: { color: colors.primary, fontWeight: '600', fontSize: 16 },
});
