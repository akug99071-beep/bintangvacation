import { Request, Response, NextFunction } from 'express';
import bookingService from '../services/booking.service';
import { BookTourPackageInput } from '../validators/booking.validator';

export class BookingController {
    // POST /api/tour-packages/:id/book
    async bookTourPackage(
        req: Request<{ id: string }, {}, BookTourPackageInput>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            const booking = await bookingService.bookTourPackage({
                packageId: req.params.id,
                userId: req.user.userId,
                ...req.body,
            });

            res.status(201).json({
                success: true,
                message: 'Booking created successfully',
                data: booking,
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /api/bookings
    async getUserBookings(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            const bookings = await bookingService.getUserBookings(req.user.userId);

            res.json({
                success: true,
                data: bookings,
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /api/bookings/:id
    async getBookingById(
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            if (!req.user) {
                return next(new Error('User not authenticated'));
            }

            const booking = await bookingService.getBookingById(
                req.params.id,
                req.user.userId
            );

            res.json({
                success: true,
                data: booking,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new BookingController();
