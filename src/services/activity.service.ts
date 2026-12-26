import { PrismaClient, ActivityCategory, ActivityStatus } from '@prisma/client';

const prisma = new PrismaClient();

export interface ActivityFilters {
  destination?: string;
  category?: ActivityCategory;
  status?: ActivityStatus;
  search?: string;
}

export interface ActivityListParams extends ActivityFilters {
  page?: number;
  limit?: number;
}

class ActivityService {
  /**
   * List activity recommendations with filters and search
   */
  async listActivities(params: ActivityListParams) {
    const {
      destination,
      category,
      status = ActivityStatus.active,
      search,
      page = 1,
      limit = 50,
    } = params;

    // Validate pagination
    const validLimit = Math.min(Math.max(1, limit), 100);
    const skip = (page - 1) * validLimit;

    // Build filters
    const where: any = {
      status,
    };

    if (destination) {
      where.destination = {
        contains: destination,
        mode: 'insensitive',
      };
    }

    if (category) {
      where.category = category;
    }

    if (search) {
      where.OR = [
        {
          name: {
            contains: search,
            mode: 'insensitive',
          },
        },
        {
          description: {
            contains: search,
            mode: 'insensitive',
          },
        },
      ];
    }

    // Execute query
    const [activities, total] = await Promise.all([
      prisma.activityRecommendation.findMany({
        where,
        include: {
          photos: {
            orderBy: { displayOrder: 'asc' },
            take: 1,
          },
        },
        orderBy: [{ destination: 'asc' }, { category: 'asc' }, { name: 'asc' }],
        skip,
        take: validLimit,
      }),
      prisma.activityRecommendation.count({ where }),
    ]);

    return {
      activities,
      pagination: {
        page,
        limit: validLimit,
        total,
        totalPages: Math.ceil(total / validLimit),
      },
    };
  }

  /**
   * Get activity details by ID
   */
  async getActivityById(id: string) {
    const activity = await prisma.activityRecommendation.findUnique({
      where: { id },
      include: {
        photos: {
          orderBy: { displayOrder: 'asc' },
        },
      },
    });

    if (!activity) {
      throw new Error('Activity not found');
    }

    return activity;
  }

  /**
   * Get activities by destination
   */
  async getActivitiesByDestination(destination: string) {
    const activities = await prisma.activityRecommendation.findMany({
      where: {
        destination: {
          contains: destination,
          mode: 'insensitive',
        },
        status: ActivityStatus.active,
      },
      include: {
        photos: {
          orderBy: { displayOrder: 'asc' },
          take: 1,
        },
      },
      orderBy: [{ category: 'asc' }, { name: 'asc' }],
    });

    // Group by category
    const groupedByCategory: Record<string, any[]> = {};

    for (const activity of activities) {
      const category = activity.category;
      if (!groupedByCategory[category]) {
        groupedByCategory[category] = [];
      }
      groupedByCategory[category].push(activity);
    }

    return {
      destination,
      activities,
      groupedByCategory,
      totalCount: activities.length,
    };
  }

  /**
   * Get activities by category
   */
  async getActivitiesByCategory(category: ActivityCategory) {
    const activities = await prisma.activityRecommendation.findMany({
      where: {
        category,
        status: ActivityStatus.active,
      },
      include: {
        photos: {
          orderBy: { displayOrder: 'asc' },
          take: 1,
        },
      },
      orderBy: [{ destination: 'asc' }, { name: 'asc' }],
    });

    return {
      category,
      activities,
      count: activities.length,
    };
  }

  /**
   * Search activities with full-text search
   */
  async searchActivities(query: string, filters?: ActivityFilters) {
    const where: any = {
      status: ActivityStatus.active,
      OR: [
        {
          name: {
            contains: query,
            mode: 'insensitive',
          },
        },
        {
          description: {
            contains: query,
            mode: 'insensitive',
          },
        },
        {
          destination: {
            contains: query,
            mode: 'insensitive',
          },
        },
      ],
    };

    // Apply additional filters
    if (filters?.destination) {
      where.destination = {
        contains: filters.destination,
        mode: 'insensitive',
      };
    }

    if (filters?.category) {
      where.category = filters.category;
    }

    const activities = await prisma.activityRecommendation.findMany({
      where,
      include: {
        photos: {
          orderBy: { displayOrder: 'asc' },
          take: 1,
        },
      },
      orderBy: { name: 'asc' },
      take: 50, // Limit search results
    });

    return {
      query,
      activities,
      count: activities.length,
    };
  }

  /**
   * Add activity to tour plan
   */
  async addActivityToTourPlan(data: {
    userId: string;
    tourPlanId: string;
    daySlotId: string;
    activityId: string;
    startTime?: string;
    endTime?: string;
    notes?: string;
  }) {
    const { userId, tourPlanId, daySlotId, activityId, startTime, endTime, notes } = data;

    // Verify tour plan ownership
    const tourPlan = await prisma.tourPlan.findUnique({
      where: { id: tourPlanId },
    });

    if (!tourPlan) {
      throw new Error('Tour plan not found');
    }

    if (tourPlan.userId !== userId) {
      throw new Error('Unauthorized: You do not own this tour plan');
    }

    // Verify day slot belongs to tour plan
    const daySlot = await prisma.tourPlanDaySlot.findUnique({
      where: { id: daySlotId },
    });

    if (!daySlot || daySlot.tourPlanId !== tourPlanId) {
      throw new Error('Day slot not found or does not belong to this tour plan');
    }

    // Get activity details
    const activity = await this.getActivityById(activityId);

    // Check activity limit per day
    const existingActivities = await prisma.tourPlanActivity.count({
      where: { dayId: daySlotId },
    });

    if (existingActivities >= 20) {
      throw new Error('Maximum 20 activities per day');
    }

    // Get next order index
    const maxIndex = await prisma.tourPlanActivity.findFirst({
      where: { dayId: daySlotId },
      orderBy: { orderIndex: 'desc' },
      select: { orderIndex: true },
    });

    const nextIndex = maxIndex ? maxIndex.orderIndex + 1 : 0;

    // Create activity with location from recommendation
    const tourPlanActivity = await prisma.tourPlanActivity.create({
      data: {
        dayId: daySlotId,
        activityName: activity.name,
        time: startTime ? new Date(`1970-01-01T${startTime}`) : null,
        location: activity.destination,
        notes: notes || activity.description,
        orderIndex: nextIndex,
      },
      include: {
        day: {
          include: {
            tourPlan: {
              select: {
                id: true,
                tripName: true,
              },
            },
          },
        },
      },
    });

    return {
      ...tourPlanActivity,
      activityRecommendation: activity,
    };
  }

  /**
   * Get popular activities (most added to tour plans)
   */
  async getPopularActivities(limit: number = 10) {
    // Get all activities
    const activities = await prisma.activityRecommendation.findMany({
      where: {
        status: ActivityStatus.active,
      },
      include: {
        photos: {
          orderBy: { displayOrder: 'asc' },
          take: 1,
        },
      },
    });

    // Count how many times each activity name appears in tour plans
    const activityCounts = await Promise.all(
      activities.map(async (activity) => {
        const count = await prisma.tourPlanActivity.count({
          where: {
            activityName: {
              contains: activity.name,
              mode: 'insensitive',
            },
          },
        });

        return {
          ...activity,
          usageCount: count,
        };
      })
    );

    // Sort by usage count and limit
    const popularActivities = activityCounts
      .sort((a, b) => b.usageCount - a.usageCount)
      .slice(0, limit);

    return popularActivities;
  }

  /**
   * Get recommended activities for a destination
   */
  async getRecommendedForDestination(destination: string, limit: number = 10) {
    const activities = await prisma.activityRecommendation.findMany({
      where: {
        destination: {
          contains: destination,
          mode: 'insensitive',
        },
        status: ActivityStatus.active,
      },
      include: {
        photos: {
          orderBy: { displayOrder: 'asc' },
          take: 1,
        },
      },
      orderBy: { name: 'asc' },
      take: limit,
    });

    return activities;
  }
}

export default new ActivityService();
