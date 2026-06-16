import { BillingService } from './billing.service';
import { Response } from 'express';
import { BillingPaymentDto } from './billing.dto';
export declare class BillingController {
    private billingService;
    constructor(billingService: BillingService);
    getCollectionBillings(res: Response, page: string, limit: string): Promise<Response<any, Record<string, any>>>;
    billingPayment(res: Response, billingPaymentDto: BillingPaymentDto): Promise<Response<any, Record<string, any>>>;
}
