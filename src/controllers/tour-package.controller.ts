import { Request, Response, NextFunction } from 'express';
import tourPackageService from '../services/tour-package.service';
import { GetTourPackagesQuery, CreateTourPackageInput, UpdateTourPackageInput } from '../validators/tour-package.validator';

export class TourPackageController {
    // GET /api/tour-packages
    async getTourPackages(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const result = await tourPackageService.getTourPackages(req.query as unknown as GetTourPackagesQuery);

            // Check if no results
            if (result.packages.length === 0) {
                res.json({
                    success: true,
                    message: 'No tour packages found matching your criteria',
                    data: {
                        packages: [],
                        pagination: result.pagination,
                    },
                });
                return;
            }

            res.json({
                success: true,
                data: result,
            });
        } catch (error) {
            next(error);
        }
    }

    // GET /api/tour-packages/:id
    async getTourPackageById(
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const tourPackage = await tourPackageService.getTourPackageById(
                req.params.id
            );

            res.json({
                success: true,
                data: tourPackage,
            });
        } catch (error) {
            next(error);
        }
    }

    // POST /api/tour-packages (admin only)
    async createTourPackage(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const data = req.body as CreateTourPackageInput;
            const tourPackage = await tourPackageService.createTourPackage(data);

            res.status(201).json({
                success: true,
                message: 'Tour package created successfully',
                data: tourPackage,
            });
        } catch (error) {
            next(error);
        }
    }

    // PUT /api/tour-packages/:id (admin only)
    async updateTourPackage(
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const data = req.body as UpdateTourPackageInput;
            const tourPackage = await tourPackageService.updateTourPackage(
                req.params.id,
                data
            );

            res.json({
                success: true,
                message: 'Tour package updated successfully',
                data: tourPackage,
            });
        } catch (error) {
            next(error);
        }
    }

    // DELETE /api/tour-packages/:id (admin only)
    async deleteTourPackage(
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ): Promise<void> {
        try {
            const result = await tourPackageService.deleteTourPackage(
                req.params.id
            );

            res.json({
                success: true,
                message: result.message,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new TourPackageController();
