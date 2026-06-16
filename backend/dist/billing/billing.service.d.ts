import { Billing } from './billing.model';
import { BillingPaymentDto, CreateBillingDto } from './billing.dto';
import { RevenueService } from 'src/revenue/revenue.service';
export declare class BillingService {
    private billingModel;
    private revenueService;
    constructor(billingModel: typeof Billing, revenueService: RevenueService);
    getLatestValidBillingByDay(subscriperId: number, type: 'weekly' | 'monthly'): Promise<Billing | null>;
    createNewBilling(createBillingDto: CreateBillingDto): Promise<Billing>;
    updateBillingTotalAmount(billingId: number, amount: number, action: 'INC' | 'DEC'): Promise<void>;
    billingPayment(billingPaymentDto: BillingPaymentDto): Promise<Billing>;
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
