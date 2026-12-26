import { z } from 'zod';

export const bookTourPackageSchema = z.object({
    travelDate: z.string().datetime().or(z.string().date()),
    numParticipants: z.number().int().min(1, 'Number of participants must be at least 1'),
    contactPhone: z.string().min(1).max(20),
    contactEmail: z.string().email().max(255),
}).refine(
    (data) => {
        const travelDate = new Date(data.travelDate);
        const minDate = new Date();
        minDate.setDate(minDate.getDate() + 3); // 3 days from now
        minDate.setHours(0, 0, 0, 0);

        return travelDate >= minDate;
    },
    {
        message: 'Travel date must be at least 3 days in the future',
        path: ['travelDate'],
    }
);

export type BookTourPackageInput = z.infer<typeof bookTourPackageSchema>;
