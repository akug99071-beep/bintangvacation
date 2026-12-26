import { Router } from 'express';
import tourPlanController from '../controllers/tour-plan.controller';
import { authenticateToken } from '../middleware/auth.middleware';
import { validate } from '../middleware/validator.middleware';
import {
    createTourPlanSchema,
    addActivitySchema,
    reorderActivitySchema,
} from '../validators/tour-plan.validator';

const router = Router();

// Public routes (shareable links)
router.get(
    '/shared/:token',
    tourPlanController.getTourPlanByShareableLink.bind(tourPlanController)
);

router.post(
    '/shared/:token/copy',
    authenticateToken,
    tourPlanController.copyTourPlan.bind(tourPlanController)
);

// Protected routes
router.use(authenticateToken);

router.post(
    '/',
    validate(createTourPlanSchema),
    tourPlanController.createTourPlan.bind(tourPlanController)
);

router.get('/', tourPlanController.getUserTourPlans.bind(tourPlanController));

router.get('/:id', tourPlanController.getTourPlanById.bind(tourPlanController));

router.post('/:id/share', tourPlanController.shareTourPlan.bind(tourPlanController));

router.post(
    '/activities',
    validate(addActivitySchema),
    tourPlanController.addActivity.bind(tourPlanController)
);

router.put(
    '/activities/:id/reorder',
    validate(reorderActivitySchema),
    tourPlanController.reorderActivity.bind(tourPlanController)
);

router.delete(
    '/activities/:id',
    tourPlanController.deleteActivity.bind(tourPlanController)
);

export default router;
