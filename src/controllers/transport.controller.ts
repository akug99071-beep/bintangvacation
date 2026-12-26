import { Request, Response, NextFunction } from 'express';
import transportService from '../services/transport.service';
import { VehicleType } from '@prisma/client';

class TransportController {
    /**
     * List transports with filters
     * GET /api/transports
     */
    async listTransports(req: Request, res: Response, next: NextFunction) {
        try {
            const {
                vehicleType,
                minCapacity,
                maxDailyRate,
                maxHourlyRate,
                page,
                limit,
            } = req.query;

            const result = await transportService.listTransports({
                vehicleType: vehicleType as VehicleType,
                minCapacity: minCapacity ? Number(minCapacity) : undefined,
                maxDailyRate: maxDailyRate ? Number(maxDailyRate) : undefined,
                maxHourlyRate: maxHourlyRate ? Number(maxHourlyRate) : undefined,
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
     * Get transport details
     * GET /api/transports/:id
     */
    async getTransport(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;

            const transport = await transportService.getTransportById(id);

            res.json({
                success: true,
                data: transport,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Check transport availability
     * POST /api/transports/:id/check-availability
     */
    async checkAvailability(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const { startDate, endDate } = req.body;

            const isAvailable = await transportService.checkAvailability(id, {
                startDate: new Date(startDate),
                endDate: new Date(endDate),
            });

            res.json({
                success: true,
                data: {
                    available: isAvailable,
                    transportId: id,
                    startDate,
                    endDate,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get available transports for date range
     * POST /api/transports/available
     */
    async getAvailableTransports(req: Request, res: Response, next: NextFunction) {
        try {
            const { startDate, endDate, vehicleType, minCapacity } = req.body;

            const transports = await transportService.getAvailableTransports({
                startDate: new Date(startDate),
                endDate: new Date(endDate),
                vehicleType: vehicleType as VehicleType,
                minCapacity: minCapacity ? Number(minCapacity) : undefined,
            });

            res.json({
                success: true,
                data: {
                    transports,
                    count: transports.length,
                    startDate,
                    endDate,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Book transport
     * POST /api/transports/:id/book
     */
    async bookTransport(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const userId = req.user!.userId;
            const {
                startDate,
                endDate,
                hours,
                tourPlanId,
                pickupLocation,
                dropoffLocation,
                contactPhone,
                contactEmail,
                specialRequests,
            } = req.body;

            const booking = await transportService.createBooking({
                userId,
                transportId: id,
                startDate: new Date(startDate),
                endDate: new Date(endDate),
                hours: hours ? Number(hours) : undefined,
                tourPlanId,
                pickupLocation,
                dropoffLocation,
                contactPhone,
                contactEmail,
                specialRequests,
            });

            res.status(201).json({
                success: true,
                message: 'Transport booked successfully',
                data: booking,
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Calculate transport price
     * POST /api/transports/:id/calculate-price
     */
    async calculatePrice(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const { startDate, endDate, hours } = req.body;

            const transport = await transportService.getTransportById(id);

            const price = transportService.calculatePrice(
                transport,
                new Date(startDate),
                new Date(endDate),
                hours ? Number(hours) : undefined
            );

            res.json({
                success: true,
                data: {
                    transportId: id,
                    startDate,
                    endDate,
                    hours,
                    pricingModel: transport.pricingModel,
                    price,
                },
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new TransportController();
