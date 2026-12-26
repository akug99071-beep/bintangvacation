import { Router } from 'express';
import authController from '../controllers/auth.controller';
import { validate } from '../middleware/validator.middleware';
import { loginLimiter, strictLimiter } from '../middleware/rateLimiter';
import { authenticateToken } from '../middleware/auth.middleware';
import {
    registerSchema,
    loginSchema,
    verifyEmailSchema,
    resendVerificationSchema,
    refreshTokenSchema,
} from '../validators/auth.validator';

const router = Router();

// Public routes
router.post(
    '/register',
    strictLimiter,
    validate(registerSchema),
    authController.register.bind(authController)
);

router.post(
    '/verify-email',
    validate(verifyEmailSchema),
    authController.verifyEmail.bind(authController)
);

router.post(
    '/login',
    loginLimiter,
    validate(loginSchema),
    authController.login.bind(authController)
);

router.post(
    '/refresh',
    validate(refreshTokenSchema),
    authController.refreshToken.bind(authController)
);

router.post(
    '/resend-verification',
    strictLimiter,
    validate(resendVerificationSchema),
    authController.resendVerification.bind(authController)
);

// Protected routes
router.get(
    '/me',
    authenticateToken,
    authController.getProfile.bind(authController)
);

export default router;
