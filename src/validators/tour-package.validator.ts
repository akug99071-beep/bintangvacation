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
