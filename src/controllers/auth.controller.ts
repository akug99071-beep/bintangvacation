import { Request, Response, NextFunction } from 'express';
import authService from '../services/auth.service';
import {
    RegisterInput,
    LoginInput,
    VerifyEmailInput,
    ResendVerificationInput,
    RefreshTokenInput,
} from '../validators/auth.validator';

export class AuthController {
    // POST /api/auth/register
    async register(
        req: Request<{}, {}, RegisterInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const result = await authService.register(req.body);

            res.status(201).json({
                success: true,
                message: 'Registration successful. Please check your email for verification.',
                data: {
                    userId: result.user.id,
                    email: result.user.email,
                    // Include token in development for easy testing
                    ...(process.env.NODE_ENV === 'development' && {
                        verificationToken: result.verificationToken,
                    }),
                },
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/auth/verify-email
    async verifyEmail(
        req: Request<{}, {}, VerifyEmailInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const result = await authService.verifyEmail(req.body.token);

            res.json({
                success: true,
                message: result.message,
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/auth/login
    async login(
        req: Request<{}, {}, LoginInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const result = await authService.login(req.body);

            res.json({
                success: true,
                data: {
                    accessToken: result.accessToken,
                    refreshToken: result.refreshToken,
                    user: result.user,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/auth/refresh
    async refreshToken(
        req: Request<{}, {}, RefreshTokenInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const result = await authService.refreshAccessToken(req.body.refreshToken);

            res.json({
                success: true,
                data: {
                    accessToken: result.accessToken,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/auth/resend-verification
    async resendVerification(
        req: Request<{}, {}, ResendVerificationInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const result = await authService.resendVerificationEmail(req.body.email);

            res.json({
                success: true,
                message: result.message,
                ...(process.env.NODE_ENV === 'development' && {
                    verificationToken: result.verificationToken,
                }),
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /api/auth/me (authenticated)
    async getProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            res.json({
                success: true,
                data: {
                    userId: req.user.userId,
                    email: req.user.email,
                    role: req.user.role,
                },
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new AuthController();
