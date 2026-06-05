import { getApps } from 'firebase/app';
import {
    doc,
    getDoc,
    getFirestore,
    setDoc,
    Timestamp
} from 'firebase/firestore';

const MAILTRAP_API_KEY = process.env.EXPO_PUBLIC_MAILTRAP_API_KEY || '';
const MAILTRAP_FROM_EMAIL = process.env.EXPO_PUBLIC_MAILTRAP_FROM_EMAIL || 'verify@infomakina.com';
const OTP_EXPIRY_MINUTES = 10;
const OTP_LENGTH = 6;

export type OTPPurpose = 'email_verification' | 'forgot_password' | 'change_password';

/**
 * Generate a random 6-digit OTP code
 */
export function generateOTP(): string {
  const digits = '0123456789';
  let otp = '';
  for (let i = 0; i < OTP_LENGTH; i++) {
    otp += digits[Math.floor(Math.random() * 10)];
  }
  return otp;
}

/**
 * Hash OTP for storage (simple hash for development)
 */
function hashOTP(otp: string): string {
  // Simple hash for development — in production use bcrypt
  let hash = 0;
  for (let i = 0; i < otp.length; i++) {
    const char = otp.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString(36);
}

/**
 * Send OTP email via Mailtrap API
 */
export async function sendOTPEmail(
  toEmail: string,
  otp: string,
  purpose: OTPPurpose,
): Promise<boolean> {
  if (!MAILTRAP_API_KEY) {
    console.error('Mailtrap API key not configured');
    return false;
  }

  const subjectMap: Record<OTPPurpose, string> = {
    email_verification: 'Verify Your Email — InfoMakina',
    forgot_password: 'Reset Your Password — InfoMakina',
    change_password: 'Change Password Verification — InfoMakina',
  };

  const bodyMap: Record<OTPPurpose, string> = {
    email_verification: `Your email verification code is: ${otp}\n\nThis code expires in ${OTP_EXPIRY_MINUTES} minutes.\n\nIf you didn't request this, please ignore this email.`,
    forgot_password: `Your password reset code is: ${otp}\n\nThis code expires in ${OTP_EXPIRY_MINUTES} minutes.\n\nIf you didn't request this, please ignore this email.`,
    change_password: `Your password change verification code is: ${otp}\n\nThis code expires in ${OTP_EXPIRY_MINUTES} minutes.\n\nIf you didn't request this, please ignore this email.`,
  };

  const htmlBodyMap: Record<OTPPurpose, string> = {
    email_verification: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
        <h2 style="color: #E63946;">Verify Your Email</h2>
        <p>Your verification code is:</p>
        <div style="background: #f4f4f4; padding: 16px; border-radius: 8px; text-align: center; margin: 16px 0;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #333;">${otp}</span>
        </div>
        <p style="color: #666; font-size: 14px;">This code expires in ${OTP_EXPIRY_MINUTES} minutes.</p>
        <p style="color: #999; font-size: 12px;">If you didn't request this, please ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
        <p style="color: #999; font-size: 12px;">InfoMakina</p>
      </div>
    `,
    forgot_password: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
        <h2 style="color: #E63946;">Reset Your Password</h2>
        <p>Your password reset code is:</p>
        <div style="background: #f4f4f4; padding: 16px; border-radius: 8px; text-align: center; margin: 16px 0;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #333;">${otp}</span>
        </div>
        <p style="color: #666; font-size: 14px;">This code expires in ${OTP_EXPIRY_MINUTES} minutes.</p>
        <p style="color: #999; font-size: 12px;">If you didn't request this, please ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
        <p style="color: #999; font-size: 12px;">InfoMakina</p>
      </div>
    `,
    change_password: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
        <h2 style="color: #E63946;">Change Password Verification</h2>
        <p>Your verification code is:</p>
        <div style="background: #f4f4f4; padding: 16px; border-radius: 8px; text-align: center; margin: 16px 0;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #333;">${otp}</span>
        </div>
        <p style="color: #666; font-size: 14px;">This code expires in ${OTP_EXPIRY_MINUTES} minutes.</p>
        <p style="color: #999; font-size: 12px;">If you didn't request this, please ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
        <p style="color: #999; font-size: 12px;">InfoMakina</p>
      </div>
    `,
  };

  try {
    const response = await fetch('https://send.api.mailtrap.io/api/send', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${MAILTRAP_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: {
          email: MAILTRAP_FROM_EMAIL,
          name: 'InfoMakina',
        },
        to: [{ email: toEmail }],
        subject: subjectMap[purpose],
        text: bodyMap[purpose],
        html: htmlBodyMap[purpose],
        category: purpose,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Mailtrap API error:', response.status, errorText);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Failed to send email via Mailtrap:', error);
    return false;
  }
}

/**
 * Store OTP in Firestore for verification
 */
export async function storeOTP(
  uid: string,
  otp: string,
  purpose: OTPPurpose,
): Promise<void> {
  const apps = getApps();
  if (apps.length === 0) return;

  const db = getFirestore();
  const otpRef = doc(db, `users/${uid}/otp/${purpose}`);

  const expiresAt = Timestamp.fromDate(
    new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000),
  );

  await setDoc(otpRef, {
    hash: hashOTP(otp),
    expiresAt,
    purpose,
    createdAt: Timestamp.now(),
  });
}

/**
 * Verify OTP against stored value in Firestore
 */
export async function verifyOTP(
  uid: string,
  otp: string,
  purpose: OTPPurpose,
): Promise<{ valid: boolean; error?: string }> {
  const apps = getApps();
  if (apps.length === 0) {
    return { valid: false, error: 'Firebase not initialized' };
  }

  const db = getFirestore();
  const otpRef = doc(db, `users/${uid}/otp/${purpose}`);
  const snap = await getDoc(otpRef);

  if (!snap.exists()) {
    return { valid: false, error: 'No OTP found. Please request a new code.' };
  }

  const data = snap.data();
  const now = Timestamp.now();

  // Check expiry
  if (data.expiresAt && data.expiresAt.toMillis() < now.toMillis()) {
    return { valid: false, error: 'Code has expired. Please request a new one.' };
  }

  // Check hash
  if (data.hash !== hashOTP(otp)) {
    return { valid: false, error: 'Invalid code. Please try again.' };
  }

  return { valid: true };
}

/**
 * Send OTP and store it — complete flow
 */
export async function sendAndStoreOTP(
  uid: string,
  email: string,
  purpose: OTPPurpose,
): Promise<{ success: boolean; error?: string }> {
  const otp = generateOTP();

  // Store OTP first
  try {
    await storeOTP(uid, otp, purpose);
  } catch (error) {
    console.error('Failed to store OTP:', error);
    return { success: false, error: 'Failed to generate code. Please try again.' };
  }

  // Send email
  const emailSent = await sendOTPEmail(email, otp, purpose);

  if (!emailSent) {
    return { success: false, error: 'Failed to send email. Please try again.' };
  }

  return { success: true };
}