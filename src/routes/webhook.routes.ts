import { Router } from 'express';
import paymentController from '../controllers/payment.controller';
import { validate } from '../middleware/validator.middleware';
import { paymentCallbackSchema } from '../validators/payment.validator';

const router = Router();

// Payment gateway webhook (no authentication required - comes from gateway)
router.post(
    '/payment',
    validate(paymentCallbackSchema),
    paymentController.handlePaymentCallback.bind(paymentController)
);

export default router;
