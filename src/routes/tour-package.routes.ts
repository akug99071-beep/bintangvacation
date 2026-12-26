import { Router } from 'express';
import tourPackageController from '../controllers/tour-package.controller';
import bookingController from '../controllers/booking.controller';
import { authenticateToken } from '../middleware/auth.middleware';
import { validate, validateQuery } from '../middleware/validator.middleware';
import { getTourPackagesSchema } from '../validators/tour-package.validator';
import { bookTourPackageSchema } from '../validators/booking.validator';

const router = Router();

// Public routes
router.get(
    '/',
    validateQuery(getTourPackagesSchema),
    tourPackageController.getTourPackages.bind(tourPackageController)
);

router.get(
    '/:id',
    tourPackageController.getTourPackageById.bind(tourPackageController)
);

// Protected routes
router.post(
    '/:id/book',
    authenticateToken,
    validate(bookTourPackageSchema),
    bookingController.bookTourPackage.bind(bookingController)
);

export default router;
