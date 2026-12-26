import { z } from 'zod';
import { PaymentMethod } from '@prisma/client';

export const initiatePaymentSchema = z.object({
    paymentMethod: z.nativeEnum(PaymentMethod, {
        errorMap: () => ({
            message: 'Invalid payment method. Must be bank_transfer, credit_card, or e_wallet',
        }),
    }),
});

export const paymentCallbackSchema = z.object({
    transactionId: z.string().optional(),
    bookingReference: z.string().min(1),
    status: z.enum(['success', 'failed']),
    amount: z.number().positive(),
    gatewayReference: z.string().min(1),
    gatewayResponse: z.any().optional(),
});

export type InitiatePaymentInput = z.infer<typeof initiatePaymentSchema>;
export type PaymentCallbackInput = z.infer<typeof paymentCallbackSchema>;
