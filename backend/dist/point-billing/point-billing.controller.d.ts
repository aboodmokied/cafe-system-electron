import { Response } from 'express';
import { PointBillingService } from './point-billing.service';
import { PointBillingPaymentDto } from './point-billing.dto';
export declare class PointBillingController {
    private pointBillingService;
    constructor(pointBillingService: PointBillingService);
    getCollectionBillings(res: Response, page: string, limit: string): Promise<Response<any, Record<string, any>>>;
    billingPayment(res: Response, billingPaymentDto: PointBillingPaymentDto): Promise<Response<any, Record<string, any>>>;
}
