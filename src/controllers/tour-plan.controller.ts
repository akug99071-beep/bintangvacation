import { Request, Response, NextFunction } from 'express';
import tourPlanService from '../services/tour-plan.service';
import {
    CreateTourPlanInput,
    AddActivityInput,
    ReorderActivityInput,
} from '../validators/tour-plan.validator';

export class TourPlanController {
    // POST /api/tour-plans
    async createTourPlan(
        req: Request<{}, {}, CreateTourPlanInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            const tourPlan = await tourPlanService.createTourPlan({
                userId: req.user.userId,
                ...req.body,
            });

            res.status(201).json({
                success: true,
                message: 'Tour plan created successfully',
                data: tourPlan,
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /api/tour-plans
    async getUserTourPlans(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            const tourPlans = await tourPlanService.getUserTourPlans(req.user.userId);

            res.json({
                success: true,
                data: tourPlans,
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /api/tour-plans/:id
    async getTourPlanById(
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const userId = req.user?.userId;
            const tourPlan = await tourPlanService.getTourPlanById(req.params.id, userId);

            res.json({
                success: true,
                data: tourPlan,
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/tour-plans/activities
    async addActivity(
        req: Request<{}, {}, AddActivityInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            const activity = await tourPlanService.addActivity(req.user.userId, req.body);

            res.status(201).json({
                success: true,
                message: 'Activity added successfully',
                data: activity,
            });
        } catch (error) {
            next(error);
        }
    }

    // PUT /api/tour-plans/activities/:id/reorder
    async reorderActivity(
        req: Request<{ id: string }, {}, ReorderActivityInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            const result = await tourPlanService.reorderActivity(
                req.user.userId,
                req.params.id,
                req.body.newOrderIndex
            );

            res.json({
                success: true,
                message: result.message,
            });
        } catch (error) {
            next(error);
        }
    }

    // DELETE /api/tour-plans/activities/:id
    async deleteActivity(
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            const result = await tourPlanService.deleteActivity(req.user.userId, req.params.id);

            res.json({
                success: true,
                message: result.message,
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/tour-plans/:id/share
    async shareTourPlan(
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            const result = await tourPlanService.shareTourPlan(req.user.userId, req.params.id);

            res.json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /api/tour-plans/shared/:token
    async getTourPlanByShareableLink(
        req: Request<{ token: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const tourPlan = await tourPlanService.getTourPlanByShareableLink(req.params.token);

            res.json({
                success: true,
                data: tourPlan,
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/tour-plans/shared/:token/copy
    async copyTourPlan(
        req: Request<{ token: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            const result = await tourPlanService.copyTourPlan(req.user.userId, req.params.token);

            res.status(201).json({
                success: true,
                message: result.message,
                data: {
                    id: result.id,
                },
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new TourPlanController();
