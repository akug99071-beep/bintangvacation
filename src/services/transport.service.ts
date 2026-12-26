import { PrismaClient, TransportStatus, VehicleType, PricingModel } from '@prisma/client';

const prisma = new PrismaClient();

export interface TransportFilters {
    vehicleType?: VehicleType;
    minCapacity?: number;
    maxDailyRate?: number;
    maxHourlyRate?: number;
    status?: TransportStatus;
}

export interface TransportListParams extends TransportFilters {
    page?: number;
    limit?: number;
}

export interface AvailabilityCheckParams {
    startDate: Date;
    endDate: Date;
    excludeBookingId?: string;
}

class TransportService {
    /**
     * List transports with filters and pagination
     */
    async listTransports(params: TransportListParams) {
        const {
            vehicleType,
            minCapacity,
            maxDailyRate,
            maxHourlyRate,
            status = TransportStatus.available,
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

        if (vehicleType) {
            where.vehicleType = vehicleType;
        }

        if (minCapacity) {
            where.capacity = { gte: minCapacity };
        }

        if (maxDailyRate) {
            where.dailyRate = { lte: maxDailyRate };
        }

        if (maxHourlyRate) {
            where.hourlyRate = { lte: maxHourlyRate };
        }

        // Execute query
        const [transports, total] = await Promise.all([
            prisma.transport.findMany({
                where,
                include: {
                    photos: {
                        orderBy: { displayOrder: 'asc' },
                    },
                },
                orderBy: [{ vehicleType: 'asc' }, { dailyRate: 'asc' }],
                skip,
                take: validLimit,
            }),
            prisma.transport.count({ where }),
        ]);

        return {
            transports,
            pagination: {
                page,
                limit: validLimit,
                total,
                totalPages: Math.ceil(total / validLimit),
            },
        };
    }

    /**
     * Get transport details by ID
     */
    async getTransportById(id: string) {
        const transport = await prisma.transport.findUnique({
            where: { id },
            include: {
                photos: {
                    orderBy: { displayOrder: 'asc' },
                },
            },
        });

        if (!transport) {
            throw new Error('Transport not found');
        }

        return transport;
    }

    /**
     * Check transport availability for date range
     */
    async checkAvailability(
        transportId: string,
        params: AvailabilityCheckParams
    ): Promise<boolean> {
        const { startDate, endDate, excludeBookingId } = params;

        // Get transport
        const transport = await prisma.transport.findUnique({
            where: { id: transportId },
        });

        if (!transport) {
            throw new Error('Transport not found');
        }

        if (transport.status !== TransportStatus.available) {
            return false;
        }

        // Check for overlapping bookings
        const where: any = {
            transportId,
            status: {
                in: ['pending_payment', 'confirmed'],
            },
            travelDate: {
                gte: startDate,
                lte: endDate,
            },
        };

        // Exclude specific booking (for updates)
        if (excludeBookingId) {
            where.id = { not: excludeBookingId };
        }

        const conflictingBookings = await prisma.booking.count({ where });

        return conflictingBookings === 0;
    }

    /**
     * Calculate transport booking price
     */
    calculatePrice(
        transport: any,
        startDate: Date,
        endDate: Date,
        hours?: number
    ): number {
        const { pricingModel, dailyRate, hourlyRate } = transport;

        switch (pricingModel) {
            case PricingModel.daily:
                if (!dailyRate) throw new Error('Daily rate not set');
                const days = Math.ceil(
                    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
                );
                return Number(dailyRate) * Math.max(1, days);

            case PricingModel.hourly:
                if (!hourlyRate) throw new Error('Hourly rate not set');
                if (!hours) throw new Error('Hours required for hourly pricing');
                return Number(hourlyRate) * hours;

            case PricingModel.fixed:
                if (!dailyRate) throw new Error('Fixed price not set');
                return Number(dailyRate);

            default:
                throw new Error('Invalid pricing model');
        }
    }

    /**
     * Create transport booking
     */
    async createBooking(data: {
        userId: string;
        transportId: string;
        startDate: Date;
        endDate: Date;
        hours?: number;
        tourPlanId?: string;
        pickupLocation: string;
        dropoffLocation: string;
        contactPhone: string;
        contactEmail: string;
        specialRequests?: string;
    }) {
        const {
            userId,
            transportId,
            startDate,
            endDate,
            hours,
            tourPlanId,
            pickupLocation,
            dropoffLocation,
            contactPhone,
            contactEmail,
            specialRequests,
        } = data;

        // Validate dates
        const now = new Date();
        const minStartDate = new Date(now);
        minStartDate.setDate(minStartDate.getDate() + 1); // Min 1 day advance

        if (startDate < minStartDate) {
            throw new Error('Start date must be at least 1 day in the future');
        }

        if (endDate <= startDate) {
            throw new Error('End date must be after start date');
        }

        // Get transport and check availability
        const transport = await this.getTransportById(transportId);

        const isAvailable = await this.checkAvailability(transportId, {
            startDate,
            endDate,
        });

        if (!isAvailable) {
            throw new Error('Transport not available for selected dates');
        }

        // Calculate price
        const totalPrice = this.calculatePrice(transport, startDate, endDate, hours);

        // Generate booking reference
        const bookingReference = await this.generateBookingReference();

        // Create booking with special requests in notes
        const booking = await prisma.booking.create({
            data: {
                bookingReference,
                userId,
                bookingType: 'transport',
                transportId,
                tourPlanId,
                travelDate: startDate,
                numParticipants: 1, // Transport bookings have 1 participant (the group)
                contactPhone,
                contactEmail,
                totalPrice,
                status: 'pending_payment',
                paymentStatus: 'unpaid',
                cancellationReason: specialRequests
                    ? `Pickup: ${pickupLocation} | Dropoff: ${dropoffLocation} | Requests: ${specialRequests}`
                    : `Pickup: ${pickupLocation} | Dropoff: ${dropoffLocation}`,
            },
            include: {
                transport: {
                    include: {
                        photos: { orderBy: { displayOrder: 'asc' }, take: 1 },
                    },
                },
            },
        });

        return booking;
    }

    /**
     * Generate unique booking reference
     */
    private async generateBookingReference(): Promise<string> {
        const date = new Date();
        const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');

        let reference: string;
        let attempts = 0;
        const maxAttempts = 10;

        do {
            const randomNum = Math.floor(1000 + Math.random() * 9000);
            reference = `BV-${dateStr}-${randomNum}`;

            const existing = await prisma.booking.findUnique({
                where: { bookingReference: reference },
            });

            if (!existing) {
                return reference;
            }

            attempts++;
        } while (attempts < maxAttempts);

        throw new Error('Failed to generate unique booking reference');
    }

    /**
     * Get available transports for date range
     */
    async getAvailableTransports(params: {
        startDate: Date;
        endDate: Date;
        vehicleType?: VehicleType;
        minCapacity?: number;
    }) {
        const { startDate, endDate, vehicleType, minCapacity } = params;

        // Get all matching transports
        const where: any = {
            status: TransportStatus.available,
        };

        if (vehicleType) {
            where.vehicleType = vehicleType;
        }

        if (minCapacity) {
            where.capacity = { gte: minCapacity };
        }

        const transports = await prisma.transport.findMany({
            where,
            include: {
                photos: {
                    orderBy: { displayOrder: 'asc' },
                    take: 1,
                },
            },
        });

        // Filter by availability
        const availableTransports = [];

        for (const transport of transports) {
            const isAvailable = await this.checkAvailability(transport.id, {
                startDate,
                endDate,
            });

            if (isAvailable) {
                availableTransports.push({
                    ...transport,
                    estimatedPrice: this.calculatePrice(transport, startDate, endDate),
                });
            }
        }

        return availableTransports;
    }
}

export default new TransportService();
