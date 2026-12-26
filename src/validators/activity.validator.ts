import { z } from 'zod';
import { ActivityCategory } from '@prisma/client';

// Query validators
export const listActivitiesQuerySchema = z.object({
    destination: z.string().min(1).max(100).optional(),
    category: z.nativeEnum(ActivityCategory).optional(),
    search: z.string().min(1).max(200).optional(),
    page: z.coerce.number().int().positive().default(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).default(50).optional(),
});

// Search query validator
export const searchActivitiesQuerySchema = z.object({
    q: z.string().min(1).max(200),
    destination: z.string().min(1).max(100).optional(),
    category: z.nativeEnum(ActivityCategory).optional(),
});

// Add to tour plan validator
export const addToTourPlanSchema = z.object({
    tourPlanId: z.string().uuid(),
    daySlotId: z.string().uuid(),
    startTime: z
        .string()
        .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
        .optional(),
    endTime: z
        .string()
        .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
        .optional(),
    notes: z.string().max(500).optional(),
});

// Popular activities query validator
export const popularActivitiesQuerySchema = z.object({
    limit: z.coerce.number().int().min(1).max(50).default(10).optional(),
});

// Recommended activities query validator
export const recommendedActivitiesQuerySchema = z.object({
    limit: z.coerce.number().int().min(1).max(50).default(10).optional(),
});
