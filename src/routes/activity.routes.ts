import { Router } from 'express';
import activityController from '../controllers/activity.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateBody, validateQuery } from '../middleware/validator.middleware';
import {
    listActivitiesQuerySchema,
    searchActivitiesQuerySchema,
    addToTourPlanSchema,
    popularActivitiesQuerySchema,
    recommendedActivitiesQuerySchema,
} from '../validators/activity.validator';

const router = Router();

/**
 * Public routes
 */

// Search activities (must be before /:id to avoid route conflict)
router.get(
    '/search',
    validateQuery(searchActivitiesQuerySchema),
    activityController.searchActivities
);

// Get popular activities
router.get(
    '/popular',
    validateQuery(popularActivitiesQuerySchema),
    activityController.getPopular
);

// Get recommended activities for destination
router.get(
    '/recommended/:destination',
    validateQuery(recommendedActivitiesQuerySchema),
    activityController.getRecommended
);

// Get activities by destination
router.get('/destination/:destination', activityController.getByDestination);

// Get activities by category
router.get('/category/:category', activityController.getByCategory);

// List activities with filters
router.get(
    '/',
    validateQuery(listActivitiesQuerySchema),
    activityController.listActivities
);

// Get activity details
router.get('/:id', activityController.getActivity);

/**
 * Protected routes (require authentication)
 */

// Add activity to tour plan
router.post(
    '/:id/add-to-tour-plan',
    authenticate,
    validateBody(addToTourPlanSchema),
    activityController.addToTourPlan
);

export default router;
