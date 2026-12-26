import { Router } from 'express';
import transportController from '../controllers/transport.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateBody, validateQuery } from '../middleware/validator.middleware';
import {
    listTransportsQuerySchema,
    checkAvailabilitySchema,
    getAvailableTransportsSchema,
    bookTransportSchema,
    calculatePriceSchema,
} from '../validators/transport.validator';

const router = Router();

/**
 * Public routes
 */

// List transports with filters
router.get(
    '/',
    validateQuery(listTransportsQuerySchema),
    transportController.listTransports
);

// Get transport details
router.get('/:id', transportController.getTransport);

// Get available transports for date range
router.post(
    '/available',
    validateBody(getAvailableTransportsSchema),
    transportController.getAvailableTransports
);

// Check transport availability
router.post(
    '/:id/check-availability',
    validateBody(checkAvailabilitySchema),
    transportController.checkAvailability
);

// Calculate transport price
router.post(
    '/:id/calculate-price',
    validateBody(calculatePriceSchema),
    transportController.calculatePrice
);

/**
 * Protected routes (require authentication)
 */

// Book transport
router.post(
    '/:id/book',
    authenticate,
    validateBody(bookTransportSchema),
    transportController.bookTransport
);

export default router;
