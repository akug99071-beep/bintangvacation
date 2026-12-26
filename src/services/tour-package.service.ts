import prisma from '../config/database';
import { NotFoundError } from '../middleware/errorHandler';
import { Prisma, PackageStatus } from '@prisma/client';

interface GetPackagesFilters {
    destination?: string;
    minPrice?: number;
    maxPrice?: number;
    minDuration?: number;
    maxDuration?: number;
    page?: number;
    limit?: number;
}

export class TourPackageService {
    // Get tour packages with filters and pagination
    async getTourPackages(filters: GetPackagesFilters) {
        const {
            destination,
            minPrice,
            maxPrice,
            minDuration,
            maxDuration,
            page = 1,
            limit = 50,
        } = filters;

        // Build where clause
        const where: Prisma.TourPackageWhereInput = {
            status: PackageStatus.active,
            publishedAt: {
                lte: new Date(), // Only show published packages
            },
        };

        // Destination filter (case-insensitive partial match)
        if (destination) {
            where.destination = {
                contains: destination,
                mode: 'insensitive',
            };
        }

        // Price range filter (inclusive boundaries)
        if (minPrice !== undefined || maxPrice !== undefined) {
            where.price = {};
            if (minPrice !== undefined) {
                where.price.gte = minPrice;
            }
            if (maxPrice !== undefined) {
                where.price.lte = maxPrice;
            }
        }

        // Duration range filter (in days)
        if (minDuration !== undefined || maxDuration !== undefined) {
            where.durationDays = {};
            if (minDuration !== undefined) {
                where.durationDays.gte = minDuration;
            }
            if (maxDuration !== undefined) {
                where.durationDays.lte = maxDuration;
            }
        }

        // Calculate pagination
        const skip = (page - 1) * limit;

        // Execute query with pagination
        const [packages, total] = await Promise.all([
            prisma.tourPackage.findMany({
                where,
                select: {
                    id: true,
                    title: true,
                    destination: true,
                    durationDays: true,
                    price: true,
                    status: true,
                    photos: {
                        take: 1,
                        orderBy: { displayOrder: 'asc' },
                        select: { photoUrl: true },
                    },
                },
                orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
                skip,
                take: limit,
            }),
            prisma.tourPackage.count({ where }),
        ]);

        // Transform response
        const transformedPackages = packages.map((pkg) => ({
            id: pkg.id,
            title: pkg.title,
            destination: pkg.destination,
            durationDays: pkg.durationDays,
            price: pkg.price.toNumber(),
            mainPhoto: pkg.photos[0]?.photoUrl || null,
            status: pkg.status,
        }));

        return {
            packages: transformedPackages,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    // Get tour package by ID with full details
    async getTourPackageById(id: string) {
        const tourPackage = await prisma.tourPackage.findUnique({
            where: { id },
            include: {
                photos: {
                    orderBy: { displayOrder: 'asc' },
                    select: {
                        id: true,
                        photoUrl: true,
                        displayOrder: true,
                    },
                },
                facilities: {
                    select: {
                        id: true,
                        facilityType: true,
                        description: true,
                    },
                },
                bookings: {
                    where: {
                        status: {
                            in: ['confirmed', 'completed'],
                        },
                    },
                    select: {
                        numParticipants: true,
                    },
                },
            },
        });

        if (!tourPackage) {
            throw new NotFoundError('Tour package not found');
        }

        // Check if package is available (published and active)
        const isAvailable =
            tourPackage.status === PackageStatus.active &&
            tourPackage.publishedAt !== null &&
            tourPackage.publishedAt <= new Date();

        if (!isAvailable) {
            throw new NotFoundError('Tour package not found');
        }

        // Calculate available slots
        const bookedSlots = tourPackage.bookings.reduce(
            (sum, booking) => sum + booking.numParticipants,
            0
        );
        const availableSlots = tourPackage.capacity - bookedSlots;

        // Check if fully booked
        const isFullyBooked = availableSlots <= 0;

        return {
            id: tourPackage.id,
            title: tourPackage.title,
            description: tourPackage.description,
            destination: tourPackage.destination,
            durationDays: tourPackage.durationDays,
            price: tourPackage.price.toNumber(),
            capacity: tourPackage.capacity,
            availableSlots: Math.max(0, availableSlots),
            status: tourPackage.status,
            isFullyBooked,
            photos: tourPackage.photos,
            facilities: tourPackage.facilities,
            publishedAt: tourPackage.publishedAt,
            createdAt: tourPackage.createdAt,
        };
    }

    // Check availability for booking
    async checkAvailability(
        packageId: string,
        travelDate: Date,
        requestedParticipants: number
    ) {
        const tourPackage = await prisma.tourPackage.findUnique({
            where: { id: packageId },
            select: {
                capacity: true,
                status: true,
                publishedAt: true,
            },
        });

        if (!tourPackage || tourPackage.status !== PackageStatus.active) {
            return { available: false, availableSlots: 0 };
        }

        // Check published status
        if (!tourPackage.publishedAt || tourPackage.publishedAt > new Date()) {
            return { available: false, availableSlots: 0 };
        }

        // Count confirmed bookings for this package on travel date
        const confirmedBookings = await prisma.booking.findMany({
            where: {
                packageId,
                travelDate,
                status: {
                    in: ['confirmed', 'completed'],
                },
            },
            select: {
                numParticipants: true,
            },
        });

        const bookedSlots = confirmedBookings.reduce(
            (sum, booking) => sum + booking.numParticipants,
            0
        );

        const availableSlots = tourPackage.capacity - bookedSlots;

        return {
            available: availableSlots >= requestedParticipants,
            availableSlots: Math.max(0, availableSlots),
        };
    }
}

export default new TourPackageService();
