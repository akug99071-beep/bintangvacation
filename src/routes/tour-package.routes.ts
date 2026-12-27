import { Router } from 'express';
import tourPackageController from '../controllers/tour-package.controller';
import bookingController from '../controllers/booking.controller';
import { authenticateToken, requireAdmin } from '../middleware/auth.middleware';
import { validate, validateQuery } from '../middleware/validator.middleware';
import { getTourPackagesSchema, createTourPackageSchema, updateTourPackageSchema } from '../validators/tour-package.validator';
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

// Admin routes - create, update, delete
router.post(
    '/',
    authenticateToken,
    requireAdmin,
    validate(createTourPackageSchema),
    tourPackageController.createTourPackage.bind(tourPackageController)
);

router.put(
    '/:id',
    authenticateToken,
    requireAdmin,
    validate(updateTourPackageSchema),
    tourPackageController.updateTourPackage.bind(tourPackageController)
);

router.delete(
    '/:id',
    authenticateToken,
    requireAdmin,
    tourPackageController.deleteTourPackage.bind(tourPackageController)
);

// Protected routes - booking
router.post(
    '/:id/book',
    authenticateToken,
    validate(bookTourPackageSchema),
    bookingController.bookTourPackage.bind(bookingController)
);

export default router;
