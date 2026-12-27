import prisma from '../config/database';
import { NotFoundError } from '../middleware/errorHandler';
import { Prisma, PackageStatus, FacilityType } from '@prisma/client';

interface GetPackagesFilters {
    destination?: string;
    minPrice?: number;
    maxPrice?: number;
    minDuration?: number;
    maxDuration?: number;
    page?: number;
    limit?: number;
}

interface CreateTourPackageData {
    title: string;
    description: string;
    destination: string;
    durationDays: number;
    price: number;
    capacity: number;
    photoUrls?: string[];
    facilities?: Array<{
        type: FacilityType;
        description: string;
    }>;
}

interface UpdateTourPackageData {
    title?: string;
    description?: string;
    destination?: string;
    durationDays?: number;
    price?: number;
    capacity?: number;
    status?: PackageStatus;
    photoUrls?: string[];
    facilities?: Array<{
        type: FacilityType;
        description: string;
    }>;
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
                    in: ['pending_payment', 'confirmed', 'completed'],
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

    // Create new tour package (admin only)
    async createTourPackage(data: CreateTourPackageData) {
        const tourPackage = await prisma.tourPackage.create({
            data: {
                title: data.title,
                description: data.description,
                destination: data.destination,
                durationDays: data.durationDays,
                price: data.price,
                capacity: data.capacity,
                status: PackageStatus.inactive,
                photos: data.photoUrls
                    ? {
                        create: data.photoUrls.map((url, index) => ({
                            photoUrl: url,
                            displayOrder: index,
                        })),
                    }
                    : undefined,
                facilities: data.facilities
                    ? {
                        create: data.facilities.map((facility) => ({
                            facilityType: facility.type,
                            description: facility.description,
                        })),
                    }
                    : undefined,
            },
            include: {
                photos: {
                    orderBy: { displayOrder: 'asc' },
                },
                facilities: true,
            },
        });

        return {
            id: tourPackage.id,
            title: tourPackage.title,
            description: tourPackage.description,
            destination: tourPackage.destination,
            durationDays: tourPackage.durationDays,
            price: tourPackage.price.toNumber(),
            capacity: tourPackage.capacity,
            status: tourPackage.status,
            photos: tourPackage.photos,
            facilities: tourPackage.facilities,
            publishedAt: tourPackage.publishedAt,
            createdAt: tourPackage.createdAt,
        };
    }

    // Update tour package (admin only)
    async updateTourPackage(id: string, data: UpdateTourPackageData) {
        // Check if package exists
        const existing = await prisma.tourPackage.findUnique({
            where: { id },
        });

        if (!existing) {
            throw new NotFoundError('Tour package not found');
        }

        // Prepare update data
        const updateData: Prisma.TourPackageUpdateInput = {};

        if (data.title !== undefined) updateData.title = data.title;
        if (data.description !== undefined)
            updateData.description = data.description;
        if (data.destination !== undefined)
            updateData.destination = data.destination;
        if (data.durationDays !== undefined)
            updateData.durationDays = data.durationDays;
        if (data.price !== undefined) updateData.price = data.price;
        if (data.capacity !== undefined) updateData.capacity = data.capacity;
        if (data.status !== undefined) {
            updateData.status = data.status;
            // Auto-publish when status changed to active
            if (data.status === PackageStatus.active && !existing.publishedAt) {
                updateData.publishedAt = new Date();
            }
        }

        // Handle photos update
        if (data.photoUrls !== undefined) {
            updateData.photos = {
                deleteMany: {},
                create: data.photoUrls.map((url, index) => ({
                    photoUrl: url,
                    displayOrder: index,
                })),
            };
        }

        // Handle facilities update
        if (data.facilities !== undefined) {
            updateData.facilities = {
                deleteMany: {},
                create: data.facilities.map((facility) => ({
                    facilityType: facility.type,
                    description: facility.description,
                })),
            };
        }

        const tourPackage = await prisma.tourPackage.update({
            where: { id },
            data: updateData,
            include: {
                photos: {
                    orderBy: { displayOrder: 'asc' },
                },
                facilities: true,
            },
        });

        return {
            id: tourPackage.id,
            title: tourPackage.title,
            description: tourPackage.description,
            destination: tourPackage.destination,
            durationDays: tourPackage.durationDays,
            price: tourPackage.price.toNumber(),
            capacity: tourPackage.capacity,
            status: tourPackage.status,
            photos: tourPackage.photos,
            facilities: tourPackage.facilities,
            publishedAt: tourPackage.publishedAt,
            createdAt: tourPackage.createdAt,
            updatedAt: tourPackage.updatedAt,
        };
    }

    // Delete tour package (admin only)
    async deleteTourPackage(id: string) {
        // Check if package exists
        const existing = await prisma.tourPackage.findUnique({
            where: { id },
            include: {
                bookings: {
                    where: {
                        status: {
                            in: ['pending_payment', 'confirmed'],
                        },
                    },
                },
            },
        });

        if (!existing) {
            throw new NotFoundError('Tour package not found');
        }

        // Prevent deletion if there are active bookings
        if (existing.bookings.length > 0) {
            throw new Error(
                'Cannot delete tour package with active bookings. Cancel or complete all bookings first.'
            );
        }

        // Delete package (cascade deletes photos and facilities)
        await prisma.tourPackage.delete({
            where: { id },
        });

        return { success: true, message: 'Tour package deleted successfully' };
    }
}

export default new TourPackageService();
