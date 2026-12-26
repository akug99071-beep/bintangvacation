import { Request, Response, NextFunction } from 'express';
import authService from '../services/auth.service';
import { UnauthorizedError, ForbiddenError } from './errorHandler';
import { UserRole } from '@prisma/client';

export const authenticateToken = async (
    req: Request,
    _res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

        if (!token) {
            throw new UnauthorizedError('Access token required');
        }

        const payload = authService.verifyAccessToken(token);
        req.user = payload;

        next();
    } catch (error) {
        next(error);
    }
};

export const requireAdmin = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    if (!req.user) {
        throw new UnauthorizedError('Authentication required');
    }

    if (req.user.role !== UserRole.admin) {
        throw new ForbiddenError('Admin access required');
    }

    next();
};

export const requireTraveler = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    if (!req.user) {
        throw new UnauthorizedError('Authentication required');
    }

    if (req.user.role !== UserRole.traveler && req.user.role !== UserRole.admin) {
        throw new ForbiddenError('Traveler access required');
    }

    next();
};

// Alias for consistency
export const authenticate = authenticateToken;
