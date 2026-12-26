import { Router } from 'express';
import bookingController from '../controllers/booking.controller';
import paymentController from '../controllers/payment.controller';
import { authenticateToken } from '../middleware/auth.middleware';
import { validate } from '../middleware/validator.middleware';
import { initiatePaymentSchema } from '../validators/payment.validator';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// Get user's bookings
router.get('/', bookingController.getUserBookings.bind(bookingController));

// Get specific booking
router.get('/:id', bookingController.getBookingById.bind(bookingController));

// Initiate payment for booking
router.post(
    '/:id/pay',
    validate(initiatePaymentSchema),
    paymentController.initiatePayment.bind(paymentController)
);

// Get payment transactions for booking
router.get(
    '/:id/transactions',
    paymentController.getPaymentTransactions.bind(paymentController)
);

export default router;
