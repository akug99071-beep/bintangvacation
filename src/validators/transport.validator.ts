import { z } from 'zod';
import { VehicleType, PricingModel } from '@prisma/client';

// Query validators
export const listTransportsQuerySchema = z.object({
    vehicleType: z.nativeEnum(VehicleType).optional(),
    minCapacity: z.coerce.number().int().positive().optional(),
    maxDailyRate: z.coerce.number().positive().optional(),
    maxHourlyRate: z.coerce.number().positive().optional(),
    page: z.coerce.number().int().positive().default(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).default(50).optional(),
});

// Check availability schema
export const checkAvailabilitySchema = z
    .object({
        startDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
        endDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
    })
    .refine(
        (data) => {
            const start = new Date(data.startDate);
            const end = new Date(data.endDate);
            return end > start;
        },
        {
            message: 'End date must be after start date',
            path: ['endDate'],
        }
    );

// Get available transports schema
export const getAvailableTransportsSchema = z
    .object({
        startDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
        endDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
        vehicleType: z.nativeEnum(VehicleType).optional(),
        minCapacity: z.number().int().positive().optional(),
    })
    .refine(
        (data) => {
            const start = new Date(data.startDate);
            const end = new Date(data.endDate);
            return end > start;
        },
        {
            message: 'End date must be after start date',
            path: ['endDate'],
        }
    );

// Book transport schema
export const bookTransportSchema = z
    .object({
        startDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
        endDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
        hours: z.number().int().positive().optional(),
        tourPlanId: z.string().uuid().optional(),
        pickupLocation: z.string().min(1).max(200),
        dropoffLocation: z.string().min(1).max(200),
        contactPhone: z.string().min(8).max(20),
        contactEmail: z.string().email(),
        specialRequests: z.string().max(500).optional(),
    })
    .refine(
        (data) => {
            const start = new Date(data.startDate);
            const end = new Date(data.endDate);
            return end > start;
        },
        {
            message: 'End date must be after start date',
            path: ['endDate'],
        }
    )
    .refine(
        (data) => {
            const start = new Date(data.startDate);
            const now = new Date();
            const minStart = new Date(now);
            minStart.setDate(minStart.getDate() + 1);
            return start >= minStart;
        },
        {
            message: 'Start date must be at least 1 day in the future',
            path: ['startDate'],
        }
    );

// Calculate price schema
export const calculatePriceSchema = z
    .object({
        startDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
        endDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
        hours: z.number().int().positive().optional(),
    })
    .refine(
        (data) => {
            const start = new Date(data.startDate);
            const end = new Date(data.endDate);
            return end > start;
        },
        {
            message: 'End date must be after start date',
            path: ['endDate'],
        }
    );
