import prisma from '../config/database';
import { ValidationError, NotFoundError } from '../middleware/errorHandler';
import { BookingStatus, PaymentStatus, BookingType } from '@prisma/client';
import tourPackageService from './tour-package.service';

interface BookTourPackageInput {
    packageId: string;
    userId: string;
    travelDate: string;
    numParticipants: number;
    contactPhone: string;
    contactEmail: string;
}

export class BookingService {
    // Generate unique booking reference
    private generateBookingReference(): string {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const random = Math.floor(1000 + Math.random() * 9000);

        return `BV-${year}${month}${day}-${random}`;
    }

    // Calculate price
    private calculateTourPackagePrice(pricePerPerson: number, numParticipants: number): number {
        return Number((pricePerPerson * numParticipants).toFixed(2));
    }

    // Book tour package
    async bookTourPackage(input: BookTourPackageInput) {
        const { packageId, userId, travelDate, numParticipants, contactPhone, contactEmail } = input;

        // Get package details
        const tourPackage = await prisma.tourPackage.findUnique({
            where: { id: packageId },
            select: {
                id: true,
                title: true,
                price: true,
                capacity: true,
                status: true,
                publishedAt: true,
            },
        });

        if (!tourPackage) {
            throw new NotFoundError('Tour package not found');
        }

        // Check if package is available
        if (tourPackage.status !== 'active' || !tourPackage.publishedAt) {
            throw new ValidationError('Package not available');
        }

        // Validate number of participants doesn't exceed capacity
        if (numParticipants > tourPackage.capacity) {
            throw new ValidationError(
                `Number of participants exceeds package capacity (${tourPackage.capacity})`
            );
        }

        // Check availability for the travel date
        const travelDateObj = new Date(travelDate);
        const availability = await tourPackageService.checkAvailability(
            packageId,
            travelDateObj,
            numParticipants
        );

        if (!availability.available) {
            throw new ValidationError(
                `Not enough available slots. Only ${availability.availableSlots} slots remaining.`
            );
        }

        // Calculate total price
        const totalPrice = this.calculateTourPackagePrice(
            tourPackage.price.toNumber(),
            numParticipants
        );

        // Generate booking reference
        const bookingReference = this.generateBookingReference();

        // Create booking
        const booking = await prisma.booking.create({
            data: {
                bookingReference,
                userId,
                bookingType: BookingType.tour_package,
                packageId,
                travelDate: travelDateObj,
                numParticipants,
                contactPhone,
                contactEmail,
                totalPrice,
                status: BookingStatus.pending_payment,
                paymentStatus: PaymentStatus.unpaid,
            },
            include: {
                package: {
                    select: {
                        title: true,
                        destination: true,
                        durationDays: true,
                    },
                },
            },
        });

        return {
            bookingId: booking.id,
            bookingReference: booking.bookingReference,
            status: booking.status,
            totalPrice: booking.totalPrice.toNumber(),
            packageDetails: {
                title: booking.package?.title,
                destination: booking.package?.destination,
                durationDays: booking.package?.durationDays,
            },
            travelDate: booking.travelDate,
            numParticipants: booking.numParticipants,
            contactPhone: booking.contactPhone,
            contactEmail: booking.contactEmail,
            // Payment URL will be added in Task 5
            paymentUrl: `${process.env.APP_URL}/payment/${booking.id}`,
        };
    }

    // Get booking by ID
    async getBookingById(bookingId: string, userId: string) {
        const booking = await prisma.booking.findUnique({
            where: { id: bookingId },
            include: {
                package: {
                    select: {
                        title: true,
                        destination: true,
                        durationDays: true,
                        price: true,
                    },
                },
                transport: {
                    select: {
                        vehicleType: true,
                    },
                },
                eTicket: {
                    select: {
                        pdfUrl: true,
                        sentAt: true,
                    },
                },
            },
        });

        if (!booking) {
            throw new NotFoundError('Booking not found');
        }

        // Verify user owns this booking
        if (booking.userId !== userId) {
            throw new NotFoundError('Booking not found');
        }

        return {
            id: booking.id,
            bookingReference: booking.bookingReference,
            bookingType: booking.bookingType,
            travelDate: booking.travelDate,
            numParticipants: booking.numParticipants,
            contactPhone: booking.contactPhone,
            contactEmail: booking.contactEmail,
            totalPrice: booking.totalPrice.toNumber(),
            status: booking.status,
            paymentStatus: booking.paymentStatus,
            packageDetails: booking.package
                ? {
                    title: booking.package.title,
                    destination: booking.package.destination,
                    durationDays: booking.package.durationDays,
                }
                : null,
            transportDetails: booking.transport
                ? {
                    vehicleType: booking.transport.vehicleType,
                }
                : null,
            eTicket: booking.eTicket
                ? {
                    pdfUrl: booking.eTicket.pdfUrl,
                    sentAt: booking.eTicket.sentAt,
                }
                : null,
            createdAt: booking.createdAt,
        };
    }

    // Get user's bookings
    async getUserBookings(userId: string) {
        const bookings = await prisma.booking.findMany({
            where: { userId },
            include: {
                package: {
                    select: {
                        title: true,
                        destination: true,
                    },
                },
                transport: {
                    select: {
                        vehicleType: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        return bookings.map((booking) => ({
            id: booking.id,
            bookingReference: booking.bookingReference,
            bookingType: booking.bookingType,
            travelDate: booking.travelDate,
            status: booking.status,
            paymentStatus: booking.paymentStatus,
            totalPrice: booking.totalPrice.toNumber(),
            packageDetails: booking.package
                ? {
                    title: booking.package.title,
                    destination: booking.package.destination,
                }
                : null,
            transportDetails: booking.transport
                ? {
                    vehicleType: booking.transport.vehicleType,
                }
                : null,
            createdAt: booking.createdAt,
        }));
    }
}

export default new BookingService();
