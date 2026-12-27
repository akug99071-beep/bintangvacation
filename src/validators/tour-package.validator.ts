import { z } from 'zod';

export const getTourPackagesSchema = z.object({
    destination: z.string().optional(),
    minPrice: z.coerce.number().min(0).optional(),
    maxPrice: z.coerce.number().min(0).optional(),
    minDuration: z.coerce.number().int().min(1).optional(),
    maxDuration: z.coerce.number().int().min(1).optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(50),
}).refine(
    (data) => {
        if (data.minPrice && data.maxPrice) {
            return data.maxPrice >= data.minPrice;
        }
        return true;
    },
    { message: 'Max price must be greater than or equal to min price' }
).refine(
    (data) => {
        if (data.minDuration && data.maxDuration) {
            return data.maxDuration >= data.minDuration;
        }
        return true;
    },
    { message: 'Max duration must be greater than or equal to min duration' }
);

export type GetTourPackagesQuery = z.infer<typeof getTourPackagesSchema>;

export const createTourPackageSchema = z.object({
    title: z.string().min(1).max(200),
    description: z.string().min(1),
    destination: z.string().min(1).max(100),
    durationDays: z.number().int().min(1),
    price: z.number().min(0),
    capacity: z.number().int().min(1),
    photoUrls: z.array(z.string().url()).optional(),
    facilities: z.array(z.object({
        type: z.enum(['hotel', 'attraction_ticket', 'meal', 'tour_guide', 'insurance', 'other']),
        description: z.string().min(1),
    })).optional(),
});

export const updateTourPackageSchema = z.object({
    title: z.string().min(1).max(200).optional(),
    description: z.string().min(1).optional(),
    destination: z.string().min(1).max(100).optional(),
    durationDays: z.number().int().min(1).optional(),
    price: z.number().min(0).optional(),
    capacity: z.number().int().min(1).optional(),
    status: z.enum(['active', 'inactive']).optional(),
    photoUrls: z.array(z.string().url()).optional(),
    facilities: z.array(z.object({
        type: z.enum(['hotel', 'attraction_ticket', 'meal', 'tour_guide', 'insurance', 'other']),
        description: z.string().min(1),
    })).optional(),
});

export type CreateTourPackageInput = z.infer<typeof createTourPackageSchema>;
export type UpdateTourPackageInput = z.infer<typeof updateTourPackageSchema>;
