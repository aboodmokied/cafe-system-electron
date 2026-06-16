import { SupplierBilling } from './supplier-billing.model';
import { CreateSupplierBillingDto, SupplierBillingPaymentDto } from './supplier-billing.dto';
import { ExpensesService } from 'src/expenses/expenses.service';
export declare class SupplierBillingService {
    private supplierBillingModel;
    private expensesService;
    constructor(supplierBillingModel: typeof SupplierBilling, expensesService: ExpensesService);
    createSupplierBilling(createSupplierBiliingDto: CreateSupplierBillingDto): Promise<SupplierBilling>;
    supplierBillingPayment(billingPaymentDto: SupplierBillingPaymentDto): Promise<SupplierBilling>;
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
