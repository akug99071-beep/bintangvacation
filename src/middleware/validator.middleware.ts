import { Request, Response, NextFunction } from 'express';
import { AnyZodObject, ZodError, ZodEffects } from 'zod';
import { ValidationError } from './errorHandler';

type ZodSchema = AnyZodObject | ZodEffects<any>;

export const validate = (schema: ZodSchema) => {
    return async (req: Request, _res: Response, next: NextFunction) => {
        try {
            const validated = await schema.parseAsync(req.body);
            req.body = validated;
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                const message = error.errors[0].message;
                next(new ValidationError(message));
            } else {
                next(error);
            }
        }
    };
};

// Alias for body validation
export const validateBody = validate;

export const validateQuery = (schema: ZodSchema) => {
    return async (req: Request, _res: Response, next: NextFunction) => {
        try {
            const validated = await schema.parseAsync(req.query);
            req.query = validated as any;
            next();
        } catch (error) {
            if (error instanceof ZodError) {
                const message = error.errors[0].message;
                next(new ValidationError(message));
            } else {
                next(error);
            }
        }
    };
};
