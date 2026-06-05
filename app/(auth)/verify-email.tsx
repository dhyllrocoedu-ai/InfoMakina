import { ScreenHeader } from '@/components/ScreenHeader';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { reload, sendEmailVerification } from 'firebase/auth';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VerifyEmailScreen() {
  const { user } = useAuth();

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [checking, setChecking] = useState(false);

  // Countdown timer for resend
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  async function handleSendVerification() {
    if (!user) {
      Alert.alert('Error', 'No user found.');
      return;
    }

    setSending(true);
    setError('');

    try {
      await sendEmailVerification(user);
      setSent(true);
      setCountdown(60); // 60 second cooldown before resend
    } catch (err: unknown) {
      const firebaseError = err as { code?: string; message?: string };
      if (firebaseError.code === 'auth/too-many-requests') {
        setError('Too many requests. Please try again later.');
      } else {
        setError('Failed to send verification email. Please try again.');
      }
    } finally {
      setSending(false);
    }
  }

  async function handleCheckVerification() {
    if (!user) return;

    setChecking(true);
    setError('');

    try {
      // Reload user to get latest verification status from Firebase
      await reload(user);

      // After reload, check if email is verified
      if (user.emailVerified) {
        Alert.alert('Success', 'Your email has been verified!', [
          { text: 'OK', onPress: () => router.back() },
        ]);
      } else {
        setError('Email not yet verified. Please click the link in your email.');
      }
    } catch {
      setError('Failed to check verification status. Please try again.');
    } finally {
      setChecking(false);
    }
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="Verify Email" showBack />
        <View style={styles.centered}>
          <Text style={styles.errorText}>You must be signed in to verify your email.</Text>
        </View>
      </SafeAreaView>
    );
  }

  // If already verified, show success
  if (user.emailVerified) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="Verify Email" showBack />
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            <View style={styles.iconContainer}>
              <Ionicons name="checkmark-circle" size={64} color={colors.success} />
            </View>

            <Text style={styles.title}>Email Verified!</Text>
            <Text style={styles.description}>
              Your email is already verified. You're all set!
            </Text>

            <Pressable
              style={styles.primaryButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={20} color="#FFF" />
              <Text style={styles.primaryButtonText}>Go Back</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScreenHeader title="Verify Email" showBack />

        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            {!sent ? (
              <>
                {/* Send Step */}
                <View style={styles.iconContainer}>
                  <Ionicons name="mail" size={64} color={colors.accent} />
                </View>

                <Text style={styles.title}>Verify Your Email</Text>
                <Text style={styles.description}>
                  We'll send a verification link to:
                </Text>

                <View style={styles.emailBadge}>
                  <Ionicons name="at" size={16} color={colors.accent} />
                  <Text style={styles.emailText}>{user.email}</Text>
                </View>

                <Pressable
                  style={[styles.primaryButton, sending && styles.buttonDisabled]}
                  onPress={handleSendVerification}
                  disabled={sending}
                >
                  {sending ? (
                    <ActivityIndicator color="#FFF" />
                  ) : (
                    <>
                      <Ionicons name="send" size={20} color="#FFF" />
                      <Text style={styles.primaryButtonText}>Send Verification Email</Text>
                    </>
                  )}
                </Pressable>

                {error && <Text style={styles.errorText}>{error}</Text>}
              </>
            ) : (
              <>
                {/* Sent Step */}
                <View style={styles.iconContainer}>
                  <Ionicons name="mail-open" size={64} color={colors.success} />
                </View>

                <Text style={styles.title}>Check Your Email</Text>
                <Text style={styles.description}>
                  We've sent a verification link to{'\n'}
                  <Text style={styles.emailInline}>{user.email}</Text>
                  {'\n\n'}Click the link in the email to verify your account.
                </Text>

                <Pressable
                  style={[styles.primaryButton, checking && styles.buttonDisabled]}
                  onPress={handleCheckVerification}
                  disabled={checking}
                >
                  {checking ? (
                    <ActivityIndicator color="#FFF" />
                  ) : (
                    <>
                      <Ionicons name="checkmark-done" size={20} color="#FFF" />
                      <Text style={styles.primaryButtonText}>I've Clicked the Link</Text>
                    </>
                  )}
                </Pressable>

                {/* Resend */}
                <View style={styles.resendRow}>
                  <Text style={styles.resendText}>Didn't receive the email? </Text>
                  {countdown > 0 ? (
                    <Text style={styles.countdownText}>Resend in {countdown}s</Text>
                  ) : (
                    <Pressable
                      onPress={() => {
                        setSent(false);
                        setError('');
                      }}
                    >
                      <Text style={styles.resendLink}>Resend Email</Text>
                    </Pressable>
                  )}
                </View>

                {error && <Text style={styles.errorText}>{error}</Text>}
              </>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  keyboardView: { flex: 1 },
  scroll: { flex: 1 },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },

  // Icon
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },

  // Text
  title: {
    ...typography.heading,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
    lineHeight: 22,
  },

  // Email Badge
  emailBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  emailText: {
    ...typography.body,
    color: colors.text,
    fontWeight: '500',
  },
  emailInline: {
    color: colors.accent,
    fontWeight: '600',
  },

  // Buttons
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
  },
  primaryButtonText: {
    ...typography.subheading,
    color: '#FFF',
  },
  buttonDisabled: {
    opacity: 0.5,
  },

  // Resend
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  resendText: {
    ...typography.caption,
    color: colors.textMuted,
  },
  resendLink: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  countdownText: {
    ...typography.caption,
    color: colors.textMuted,
  },

  // Error
  errorText: {
    ...typography.caption,
    color: colors.primary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});