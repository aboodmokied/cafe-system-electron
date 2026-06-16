import { PointBilling } from './point-billing.model';
import { RevenueService } from 'src/revenue/revenue.service';
import { CreatePointBillingDto, PointBillingPaymentDto } from './point-billing.dto';
export declare class PointBillingService {
    private pointBillingModel;
    private revenueService;
    constructor(pointBillingModel: typeof PointBilling, revenueService: RevenueService);
    createPointBilling(createPointBiliingDto: CreatePointBillingDto): Promise<PointBilling>;
    pointBillingPayment(pointBillingPaymentDto: PointBillingPaymentDto): Promise<PointBilling>;
    getCollectionBillings(page?: number, limit?: number): Promise<{
        billings: import("../custom-model/custom-model").CustomModel[];
        totalAmount: number;
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
}
