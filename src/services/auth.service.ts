import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import prisma from '../config/database';
import { env } from '../config/env';
import { ConflictError, UnauthorizedError, ValidationError } from '../middleware/errorHandler';
import { UserRole } from '@prisma/client';

const SALT_ROUNDS = 12;

interface RegisterInput {
    email: string;
    password: string;
    fullName: string;
    phone: string;
}

interface LoginInput {
    email: string;
    password: string;
}

interface TokenPayload {
    userId: string;
    id: string; // Alias for userId
    email: string;
    role: UserRole;
}

export class AuthService {
    // Register new user
    async register(input: RegisterInput) {
        const { email, password, fullName, phone } = input;

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });

        if (existingUser) {
            throw new ConflictError('Email already registered');
        }

        // Generate verification token
        const verificationToken = crypto.randomBytes(32).toString('hex');
        const tokenExpiresAt = new Date();
        tokenExpiresAt.setHours(tokenExpiresAt.getHours() + 24); // 24 hours validity

        // Hash password
        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

        // Create user
        const user = await prisma.user.create({
            data: {
                email: email.toLowerCase(),
                passwordHash,
                fullName,
                phone,
                role: UserRole.traveler,
                isVerified: false,
                verificationToken,
                tokenExpiresAt,
            },
            select: {
                id: true,
                email: true,
                fullName: true,
                phone: true,
                role: true,
                isVerified: true,
                createdAt: true,
            },
        });

        // TODO: Send verification email (Task 15)
        // await emailService.sendVerificationEmail(user.email, verificationToken);

        return {
            user,
            verificationToken, // Remove in production, only for development
        };
    }

    // Verify email
    async verifyEmail(token: string) {
        const user = await prisma.user.findFirst({
            where: {
                verificationToken: token,
                tokenExpiresAt: {
                    gt: new Date(),
                },
            },
        });

        if (!user) {
            throw new ValidationError('Invalid or expired verification token');
        }

        // Update user
        await prisma.user.update({
            where: { id: user.id },
            data: {
                isVerified: true,
                verificationToken: null,
                tokenExpiresAt: null,
            },
        });

        return { message: 'Email verified successfully' };
    }

    // Login
    async login(input: LoginInput) {
        const { email, password } = input;

        // Find user
        const user = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });

        if (!user) {
            throw new UnauthorizedError('Invalid credentials');
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

        if (!isPasswordValid) {
            throw new UnauthorizedError('Invalid credentials');
        }

        // Check if email is verified
        if (!user.isVerified) {
            throw new UnauthorizedError('Please verify your email before logging in');
        }

        // Generate tokens
        const accessToken = this.generateAccessToken({
            userId: user.id,
            id: user.id,
            email: user.email,
            role: user.role,
        });

        const refreshToken = this.generateRefreshToken({
            userId: user.id,
            id: user.id,
            email: user.email,
            role: user.role,
        });

        return {
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                role: user.role,
            },
        };
    }

    // Generate access token
    generateAccessToken(payload: TokenPayload): string {
        return jwt.sign(payload, env.JWT_SECRET, {
            expiresIn: '8h', // hardcode string yang valid
        });
    }

    // Generate refresh token
    generateRefreshToken(payload: TokenPayload): string {
        return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
            expiresIn: '7d', // hardcode string yang valid
        });
    }

    // Verify access token
    verifyAccessToken(token: string): TokenPayload {
        try {
            return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
        } catch (error) {
            throw new UnauthorizedError('Invalid or expired token');
        }
    }

    // Verify refresh token
    verifyRefreshToken(token: string): TokenPayload {
        try {
            return jwt.verify(token, env.JWT_REFRESH_SECRET) as TokenPayload;
        } catch (error) {
            throw new UnauthorizedError('Invalid or expired refresh token');
        }
    }

    // Refresh access token
    async refreshAccessToken(refreshToken: string) {
        const payload = this.verifyRefreshToken(refreshToken);

        // Verify user still exists
        const user = await prisma.user.findUnique({
            where: { id: payload.userId },
        });

        if (!user || !user.isVerified) {
            throw new UnauthorizedError('Invalid refresh token');
        }

        // Generate new access token
        const accessToken = this.generateAccessToken({
            userId: user.id,
            id: user.id,
            email: user.email,
            role: user.role,
        });

        return { accessToken };
    }

    // Resend verification email
    async resendVerificationEmail(email: string) {
        const user = await prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });

        if (!user) {
            throw new ValidationError('User not found');
        }

        if (user.isVerified) {
            throw new ValidationError('Email already verified');
        }

        // Generate new token
        const verificationToken = crypto.randomBytes(32).toString('hex');
        const tokenExpiresAt = new Date();
        tokenExpiresAt.setHours(tokenExpiresAt.getHours() + 24);

        await prisma.user.update({
            where: { id: user.id },
            data: {
                verificationToken,
                tokenExpiresAt,
            },
        });

        // TODO: Send verification email (Task 15)
        // await emailService.sendVerificationEmail(user.email, verificationToken);

        return {
            message: 'Verification email sent',
            verificationToken, // Remove in production
        };
    }
}

export default new AuthService();
