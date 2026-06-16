import { Supplier } from './supplier.model';
import { CreateSupplierDto } from './supplier.dto';
import { SupplierBilling } from 'src/supplier-billing/supplier-billing.model';
export declare class SupplierService {
    private supplierModel;
    private supplierBillingModel;
    constructor(supplierModel: typeof Supplier, supplierBillingModel: typeof SupplierBilling);
    getSuppliers(page?: number, limit?: number): Promise<{
        suppliers: import("../custom-model/custom-model").CustomModel[];
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getSuppliersWithSearch(page: number | undefined, limit: number | undefined, q: string): Promise<{
        suppliers: import("../custom-model/custom-model").CustomModel[];
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getSupplierReport(supplierId: number, page?: number, limit?: number): Promise<{
        supplier: Supplier;
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    createSupplier(createSupplierDto: CreateSupplierDto): Promise<Supplier>;
}
