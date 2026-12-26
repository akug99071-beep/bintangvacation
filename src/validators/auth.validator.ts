import { z } from 'zod';

export const registerSchema = z.object({
    email: z
        .string()
        .email('Invalid email format')
        .max(255, 'Email must be at most 255 characters')
        .transform((val) => val.toLowerCase()),
    password: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .max(128, 'Password must be at most 128 characters'),
    fullName: z
        .string()
        .min(1, 'Full name is required')
        .max(100, 'Full name must be at most 100 characters')
        .trim(),
    phone: z
        .string()
        .min(1, 'Phone number is required')
        .max(20, 'Phone number must be at most 20 characters')
        .trim(),
});

export const loginSchema = z.object({
    email: z
        .string()
        .email('Invalid email format')
        .transform((val) => val.toLowerCase()),
    password: z.string().min(1, 'Password is required'),
});

export const verifyEmailSchema = z.object({
    token: z.string().min(1, 'Verification token is required'),
});

export const resendVerificationSchema = z.object({
    email: z
        .string()
        .email('Invalid email format')
        .transform((val) => val.toLowerCase()),
});

export const refreshTokenSchema = z.object({
    refreshToken: z.string().min(1, 'Refresh token is required'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;
export type ResendVerificationInput = z.infer<typeof resendVerificationSchema>;
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
