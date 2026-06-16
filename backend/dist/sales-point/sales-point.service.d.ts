import { SalesPoint } from './sales-point.model';
import { CreateSalesPointDto } from './sales-point.dto';
import { PointBilling } from 'src/point-billing/point-billing.model';
export declare class SalesPointService {
    private salesPointModel;
    private PointBillingModel;
    constructor(salesPointModel: typeof SalesPoint, PointBillingModel: typeof PointBilling);
    getSalesPoints(page?: number, limit?: number): Promise<{
        salesPoints: import("../custom-model/custom-model").CustomModel[];
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getSalesPointsWithSearch(page: number | undefined, limit: number | undefined, q: string): Promise<{
        salesPoints: import("../custom-model/custom-model").CustomModel[];
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getSalesPointReport(pointId: number, page?: number, limit?: number): Promise<{
        salesPoint: SalesPoint;
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    createSalesPoint(createSalesPointDto: CreateSalesPointDto): Promise<SalesPoint>;
}
