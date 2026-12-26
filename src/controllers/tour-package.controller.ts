import { Request, Response, NextFunction } from 'express';
import tourPackageService from '../services/tour-package.service';
import { GetTourPackagesQuery } from '../validators/tour-package.validator';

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
}

export default new TourPackageController();
