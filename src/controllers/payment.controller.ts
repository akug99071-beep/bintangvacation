import { Request, Response, NextFunction } from 'express';
import paymentService from '../services/payment.service';
import {
    InitiatePaymentInput,
    PaymentCallbackInput,
} from '../validators/payment.validator';

export class PaymentController {
    // POST /api/bookings/:id/pay
    async initiatePayment(
        req: Request<{ id: string }, {}, InitiatePaymentInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const result = await paymentService.initiatePayment({
                bookingId: req.params.id,
                ...req.body,
            });

            res.json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/webhooks/payment (payment gateway callback)
    async handlePaymentCallback(
        req: Request<{}, {}, PaymentCallbackInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const result = await paymentService.handlePaymentCallback(req.body);

            res.json({
                success: true,
                message: result.message,
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /api/bookings/:id/transactions
    async getPaymentTransactions(
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const transactions = await paymentService.getPaymentTransactions(
                req.params.id
            );

            res.json({
                success: true,
                data: transactions,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new PaymentController();
