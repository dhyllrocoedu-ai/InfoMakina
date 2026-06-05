import { AuthTextField } from '@/components/AuthTextField';
import { ScreenHeader } from '@/components/ScreenHeader';
import { colors, radius, spacing, typography } from '@/constants/theme';
import { getFirebaseAuth } from '@/lib/firebase';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { sendPasswordResetEmail } from 'firebase/auth';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleResetPassword() {
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const auth = getFirebaseAuth();
      if (!auth) {
        setError('Firebase is not configured.');
        setLoading(false);
        return;
      }

      // Firebase sends the reset email directly
      // Note: Firebase does NOT reveal whether the email exists for security reasons
      // It always returns success to prevent email enumeration
      await sendPasswordResetEmail(auth, email.trim());
      setSent(true);
    } catch (err: unknown) {
      const firebaseError = err as { code?: string; message?: string };
      if (firebaseError.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else if (firebaseError.code === 'auth/user-not-found') {
        // Firebase may or may not return this depending on settings
        setError('No account found with this email address.');
      } else {
        setError('Failed to send reset email. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScreenHeader title="Reset Password" showBack />

        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            {!sent ? (
              <>
                <View style={styles.iconContainer}>
                  <Ionicons name="lock-closed" size={64} color={colors.accent} />
                </View>

                <Text style={styles.title}>Forgot Password?</Text>
                <Text style={styles.description}>
                  Enter the email address associated with your account and we'll send you a link to reset your password.
                </Text>

                <AuthTextField
                  label="Email Address"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    setError('');
                  }}
                  keyboardType="email-address"
                  autoComplete="email"
                  placeholder="your@email.com"
                  autoCapitalize="none"
                />

                <Pressable
                  style={[styles.primaryButton, loading && styles.buttonDisabled]}
                  onPress={handleResetPassword}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator color="#FFF" />
                  ) : (
                    <>
                      <Ionicons name="send" size={20} color="#FFF" />
                      <Text style={styles.primaryButtonText}>Send Reset Link</Text>
                    </>
                  )}
                </Pressable>

                {error && <Text style={styles.errorText}>{error}</Text>}

                <Pressable
                  style={styles.backLink}
                  onPress={() => router.replace('/(auth)/login')}
                >
                  <Ionicons name="arrow-back" size={16} color={colors.textSecondary} />
                  <Text style={styles.backLinkText}>Back to Login</Text>
                </Pressable>
              </>
            ) : (
              <>
                <View style={styles.iconContainer}>
                  <Ionicons name="checkmark-circle" size={64} color={colors.success} />
                </View>

                <Text style={styles.title}>Check Your Email</Text>
                <Text style={styles.description}>
                  We've sent a password reset link to{'\n'}
                  <Text style={styles.emailInline}>{email}</Text>
                  {'\n\n'}Click the link in the email to reset your password. The link expires in 1 hour.
                </Text>

                <Pressable
                  style={styles.primaryButton}
                  onPress={() => router.replace('/(auth)/login')}
                >
                  <Ionicons name="log-in" size={20} color="#FFF" />
                  <Text style={styles.primaryButtonText}>Back to Login</Text>
                </Pressable>

                <Pressable
                  style={styles.secondaryButton}
                  onPress={() => {
                    setSent(false);
                    setEmail('');
                  }}
                >
                  <Text style={styles.secondaryButtonText}>Try a different email</Text>
                </Pressable>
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
    marginTop: spacing.md,
  },
  primaryButtonText: {
    ...typography.subheading,
    color: '#FFF',
  },
  secondaryButton: {
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
  },
  secondaryButtonText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  buttonDisabled: {
    opacity: 0.5,
  },

  // Back link
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.lg,
  },
  backLinkText: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  // Error
  errorText: {
    ...typography.caption,
    color: colors.primary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});