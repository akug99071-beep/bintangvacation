import { Request, Response, NextFunction } from 'express';
import activityService from '../services/activity.service';
import { ActivityCategory } from '@prisma/client';

class ActivityController {
    /**
     * List activities with filters
     * GET /api/activities
     */
    async listActivities(req: Request, res: Response, next: NextFunction) {
        try {
            const { destination, category, search, page, limit } = req.query;

            const result = await activityService.listActivities({
                destination: destination as string,
                category: category as ActivityCategory,
                search: search as string,
                page: page ? Number(page) : undefined,
                limit: limit ? Number(limit) : undefined,
            });

            res.json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get activity details
     * GET /api/activities/:id
     */
    async getActivity(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;

            const activity = await activityService.getActivityById(id);

            res.json({
                success: true,
                data: activity,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get activities by destination
     * GET /api/activities/destination/:destination
     */
    async getByDestination(req: Request, res: Response, next: NextFunction) {
        try {
            const { destination } = req.params;

            const result = await activityService.getActivitiesByDestination(destination);

            res.json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get activities by category
     * GET /api/activities/category/:category
     */
    async getByCategory(req: Request, res: Response, next: NextFunction) {
        try {
            const { category } = req.params;

            const result = await activityService.getActivitiesByCategory(
                category as ActivityCategory
            );

            res.json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Search activities
     * GET /api/activities/search
     */
    async searchActivities(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { q, destination, category } = req.query;

            if (!q) {
                res.status(400).json({
                    success: false,
                    message: 'Search query parameter "q" is required',
                });
                return;
            }

            const result = await activityService.searchActivities(q as string, {
                destination: destination as string,
                category: category as ActivityCategory,
            });

            res.json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Add activity to tour plan
     * POST /api/activities/:id/add-to-tour-plan
     */
    async addToTourPlan(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const userId = req.user!.userId;
            const { tourPlanId, daySlotId, startTime, endTime, notes } = req.body;

            const result = await activityService.addActivityToTourPlan({
                userId,
                tourPlanId,
                daySlotId,
                activityId: id,
                startTime,
                endTime,
                notes,
            });

            res.status(201).json({
                success: true,
                message: 'Activity added to tour plan successfully',
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get popular activities
     * GET /api/activities/popular
     */
    async getPopular(req: Request, res: Response, next: NextFunction) {
        try {
            const { limit } = req.query;

            const activities = await activityService.getPopularActivities(
                limit ? Number(limit) : undefined
            );

            res.json({
                success: true,
                data: {
                    activities,
                    count: activities.length,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get recommended activities for destination
     * GET /api/activities/recommended/:destination
     */
    async getRecommended(req: Request, res: Response, next: NextFunction) {
        try {
            const { destination } = req.params;
            const { limit } = req.query;

            const activities = await activityService.getRecommendedForDestination(
                destination,
                limit ? Number(limit) : undefined
            );

            res.json({
                success: true,
                data: {
                    destination,
                    activities,
                    count: activities.length,
                },
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new ActivityController();
