import { z } from 'zod';

export const createTourPlanSchema = z.object({
    tripName: z.string().min(1).max(200),
    destination: z.string().min(1).max(100),
    startDate: z.string().datetime().or(z.string().date()),
    endDate: z.string().datetime().or(z.string().date()),
}).refine(
    (data) => {
        const start = new Date(data.startDate);
        const end = new Date(data.endDate);
        return end > start;
    },
    {
        message: 'End date must be after start date',
        path: ['endDate'],
    }
).refine(
    (data) => {
        const start = new Date(data.startDate);
        const end = new Date(data.endDate);
        const diffDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
        return diffDays <= 365;
    },
    {
        message: 'Trip duration cannot exceed 365 days',
        path: ['endDate'],
    }
);

export const addActivitySchema = z.object({
    dayId: z.string().uuid(),
    activityName: z.string().min(1).max(200),
    time: z.string().regex(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:mm)').optional(),
    location: z.string().min(1).max(200).optional(),
    notes: z.string().max(1000).optional(),
});

export const reorderActivitySchema = z.object({
    newOrderIndex: z.number().int().min(0),
});

export type CreateTourPlanInput = z.infer<typeof createTourPlanSchema>;
export type AddActivityInput = z.infer<typeof addActivitySchema>;
export type ReorderActivityInput = z.infer<typeof reorderActivitySchema>;
