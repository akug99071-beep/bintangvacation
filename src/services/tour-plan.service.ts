import prisma from '../config/database';
import { NotFoundError, ValidationError, ForbiddenError } from '../middleware/errorHandler';
import crypto from 'crypto';

interface CreateTourPlanInput {
    userId: string;
    tripName: string;
    destination: string;
    startDate: string;
    endDate: string;
}

interface AddActivityInput {
    dayId: string;
    activityName: string;
    time?: string;
    location?: string;
    notes?: string;
}

export class TourPlanService {
    // Generate daily slots from start to end date
    private generateDailySlots(tourPlanId: string, startDate: Date, endDate: Date) {
        const days = [];
        let currentDate = new Date(startDate);
        let dayNumber = 1;

        while (currentDate <= endDate) {
            days.push({
                tourPlanId,
                dayNumber,
                date: new Date(currentDate),
            });

            currentDate.setDate(currentDate.getDate() + 1);
            dayNumber++;
        }

        return days;
    }

    // Create tour plan
    async createTourPlan(input: CreateTourPlanInput) {
        const { userId, tripName, destination, startDate, endDate } = input;

        const start = new Date(startDate);
        const end = new Date(endDate);

        // Validate date range
        if (end <= start) {
            throw new ValidationError('End date must be after start date');
        }

        // Calculate trip duration
        const durationDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;

        // Validate duration (max 365 days)
        if (durationDays > 365) {
            throw new ValidationError('Trip duration cannot exceed 365 days');
        }

        // Create tour plan with days
        const tourPlan = await prisma.tourPlan.create({
            data: {
                userId,
                tripName,
                destination,
                startDate: start,
                endDate: end,
                days: {
                    create: this.generateDailySlots('', start, end).map((day) => ({
                        dayNumber: day.dayNumber,
                        date: day.date,
                    })),
                },
            },
            include: {
                days: {
                    orderBy: { dayNumber: 'asc' },
                    include: {
                        activities: {
                            orderBy: { orderIndex: 'asc' },
                        },
                    },
                },
            },
        });

        return this.formatTourPlan(tourPlan);
    }

    // Get tour plan by ID
    async getTourPlanById(tourPlanId: string, userId?: string) {
        const tourPlan = await prisma.tourPlan.findUnique({
            where: { id: tourPlanId },
            include: {
                days: {
                    orderBy: { dayNumber: 'asc' },
                    include: {
                        activities: {
                            orderBy: { orderIndex: 'asc' },
                        },
                    },
                },
                bookings: {
                    where: {
                        bookingType: 'transport',
                        status: {
                            in: ['confirmed', 'completed'],
                        },
                    },
                    include: {
                        transport: {
                            select: {
                                vehicleType: true,
                            },
                        },
                    },
                },
            },
        });

        if (!tourPlan) {
            throw new NotFoundError('Tour plan not found');
        }

        // If userId provided, verify ownership (for authenticated requests)
        if (userId && tourPlan.userId !== userId) {
            throw new ForbiddenError('You do not have access to this tour plan');
        }

        return this.formatTourPlan(tourPlan);
    }

    // Get user's tour plans
    async getUserTourPlans(userId: string) {
        const tourPlans = await prisma.tourPlan.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                tripName: true,
                destination: true,
                startDate: true,
                endDate: true,
                createdAt: true,
            },
        });

        return tourPlans;
    }

    // Add activity to day
    async addActivity(userId: string, input: AddActivityInput) {
        const { dayId, activityName, time, location, notes } = input;

        // Get day and verify ownership
        const day = await prisma.tourPlanDay.findUnique({
            where: { id: dayId },
            include: {
                tourPlan: true,
                activities: true,
            },
        });

        if (!day) {
            throw new NotFoundError('Tour plan day not found');
        }

        if (day.tourPlan.userId !== userId) {
            throw new ForbiddenError('You do not have access to this tour plan');
        }

        // Check max activities per day (20)
        if (day.activities.length >= 20) {
            throw new ValidationError('Maximum 20 activities per day');
        }

        // Get next order index
        const maxOrder = day.activities.length > 0
            ? Math.max(...day.activities.map((a) => a.orderIndex))
            : -1;

        // Create activity
        const activity = await prisma.tourPlanActivity.create({
            data: {
                dayId,
                activityName,
                time: time ? new Date(`1970-01-01T${time}`) : null,
                location,
                notes,
                orderIndex: maxOrder + 1,
            },
        });

        return {
            id: activity.id,
            dayId: activity.dayId,
            activityName: activity.activityName,
            time: activity.time ? this.formatTime(activity.time) : null,
            location: activity.location,
            notes: activity.notes,
            orderIndex: activity.orderIndex,
        };
    }

    // Reorder activity
    async reorderActivity(userId: string, activityId: string, newOrderIndex: number) {
        // Get activity and verify ownership
        const activity = await prisma.tourPlanActivity.findUnique({
            where: { id: activityId },
            include: {
                day: {
                    include: {
                        tourPlan: true,
                        activities: {
                            orderBy: { orderIndex: 'asc' },
                        },
                    },
                },
            },
        });

        if (!activity) {
            throw new NotFoundError('Activity not found');
        }

        if (activity.day.tourPlan.userId !== userId) {
            throw new ForbiddenError('You do not have access to this tour plan');
        }

        const oldIndex = activity.orderIndex;
        const activities = activity.day.activities;

        if (oldIndex === newOrderIndex) {
            return { message: 'No change needed' };
        }

        // Update order indices
        if (oldIndex < newOrderIndex) {
            // Moving down: decrement indices between old and new
            await prisma.tourPlanActivity.updateMany({
                where: {
                    dayId: activity.dayId,
                    orderIndex: {
                        gt: oldIndex,
                        lte: newOrderIndex,
                    },
                },
                data: {
                    orderIndex: {
                        decrement: 1,
                    },
                },
            });
        } else {
            // Moving up: increment indices between new and old
            await prisma.tourPlanActivity.updateMany({
                where: {
                    dayId: activity.dayId,
                    orderIndex: {
                        gte: newOrderIndex,
                        lt: oldIndex,
                    },
                },
                data: {
                    orderIndex: {
                        increment: 1,
                    },
                },
            });
        }

        // Update the moved activity
        await prisma.tourPlanActivity.update({
            where: { id: activityId },
            data: { orderIndex: newOrderIndex },
        });

        return { message: 'Activity reordered successfully' };
    }

    // Delete activity
    async deleteActivity(userId: string, activityId: string) {
        // Get activity and verify ownership
        const activity = await prisma.tourPlanActivity.findUnique({
            where: { id: activityId },
            include: {
                day: {
                    include: {
                        tourPlan: true,
                    },
                },
            },
        });

        if (!activity) {
            throw new NotFoundError('Activity not found');
        }

        if (activity.day.tourPlan.userId !== userId) {
            throw new ForbiddenError('You do not have access to this tour plan');
        }

        // Delete activity
        await prisma.tourPlanActivity.delete({
            where: { id: activityId },
        });

        // Reorder remaining activities
        await prisma.tourPlanActivity.updateMany({
            where: {
                dayId: activity.dayId,
                orderIndex: {
                    gt: activity.orderIndex,
                },
            },
            data: {
                orderIndex: {
                    decrement: 1,
                },
            },
        });

        return { message: 'Activity deleted successfully' };
    }

    // Share tour plan
    async shareTourPlan(userId: string, tourPlanId: string) {
        // Get tour plan and verify ownership
        const tourPlan = await prisma.tourPlan.findUnique({
            where: { id: tourPlanId },
        });

        if (!tourPlan) {
            throw new NotFoundError('Tour plan not found');
        }

        if (tourPlan.userId !== userId) {
            throw new ForbiddenError('You do not have access to this tour plan');
        }

        // Generate shareable link if not exists
        if (!tourPlan.shareableLink) {
            const token = crypto.randomBytes(32).toString('hex');
            const expiresAt = new Date();
            expiresAt.setDate(expiresAt.getDate() + 90); // 90 days validity

            await prisma.tourPlan.update({
                where: { id: tourPlanId },
                data: {
                    shareableLink: token,
                    linkExpiresAt: expiresAt,
                },
            });

            return {
                shareableLink: `${process.env.APP_URL}/tour-plans/shared/${token}`,
                expiresAt,
            };
        }

        return {
            shareableLink: `${process.env.APP_URL}/tour-plans/shared/${tourPlan.shareableLink}`,
            expiresAt: tourPlan.linkExpiresAt,
        };
    }

    // Get tour plan by shareable link
    async getTourPlanByShareableLink(token: string) {
        const tourPlan = await prisma.tourPlan.findUnique({
            where: { shareableLink: token },
            include: {
                days: {
                    orderBy: { dayNumber: 'asc' },
                    include: {
                        activities: {
                            orderBy: { orderIndex: 'asc' },
                        },
                    },
                },
            },
        });

        if (!tourPlan) {
            throw new NotFoundError('Invalid or expired link');
        }

        // Check if link is expired
        if (tourPlan.linkExpiresAt && tourPlan.linkExpiresAt < new Date()) {
            throw new NotFoundError('Link has expired');
        }

        return this.formatTourPlan(tourPlan);
    }

    // Copy tour plan to user's account
    async copyTourPlan(userId: string, token: string) {
        // Get original tour plan
        const originalPlan = await this.getTourPlanByShareableLink(token);

        // Create new tour plan for user
        const newPlan = await prisma.tourPlan.create({
            data: {
                userId,
                tripName: `Copy of ${originalPlan.tripName}`,
                destination: originalPlan.destination,
                startDate: new Date(originalPlan.startDate),
                endDate: new Date(originalPlan.endDate),
                days: {
                    create: originalPlan.days.map((day: any) => ({
                        dayNumber: day.dayNumber,
                        date: new Date(day.date),
                        activities: {
                            create: day.activities.map((activity: any) => ({
                                activityName: activity.activityName,
                                time: activity.time ? new Date(`1970-01-01T${activity.time}`) : null,
                                location: activity.location,
                                notes: activity.notes,
                                orderIndex: activity.orderIndex,
                            })),
                        },
                    })),
                },
            },
            include: {
                days: {
                    orderBy: { dayNumber: 'asc' },
                    include: {
                        activities: {
                            orderBy: { orderIndex: 'asc' },
                        },
                    },
                },
            },
        });

        return {
            id: newPlan.id,
            message: 'Tour plan copied to your account',
        };
    }

    // Format tour plan for response
    private formatTourPlan(tourPlan: any) {
        return {
            id: tourPlan.id,
            tripName: tourPlan.tripName,
            destination: tourPlan.destination,
            startDate: tourPlan.startDate,
            endDate: tourPlan.endDate,
            days: tourPlan.days.map((day: any) => ({
                id: day.id,
                dayNumber: day.dayNumber,
                date: day.date,
                activities: day.activities.map((activity: any) => ({
                    id: activity.id,
                    activityName: activity.activityName,
                    time: activity.time ? this.formatTime(activity.time) : null,
                    location: activity.location,
                    notes: activity.notes,
                    orderIndex: activity.orderIndex,
                })),
            })),
            linkedTransport: tourPlan.bookings && tourPlan.bookings.length > 0
                ? {
                    id: tourPlan.bookings[0].id,
                    vehicleType: tourPlan.bookings[0].transport.vehicleType,
                }
                : null,
            createdAt: tourPlan.createdAt,
        };
    }

    // Format time for response (HH:mm)
    private formatTime(date: Date): string {
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${hours}:${minutes}`;
    }
}

export default new TourPlanService();
