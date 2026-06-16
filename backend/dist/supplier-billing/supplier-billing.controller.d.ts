import { SupplierBillingService } from './supplier-billing.service';
import { Response } from 'express';
import { SupplierBillingPaymentDto } from './supplier-billing.dto';
export declare class SupplierBillingController {
    private supplierBillingService;
    constructor(supplierBillingService: SupplierBillingService);
    getCollectionBillings(res: Response, page: string, limit: string): Promise<Response<any, Record<string, any>>>;
    billingPayment(res: Response, billingPaymentDto: SupplierBillingPaymentDto): Promise<Response<any, Record<string, any>>>;
}
