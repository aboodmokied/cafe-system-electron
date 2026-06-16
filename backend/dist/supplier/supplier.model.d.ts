import { CustomModel } from 'src/custom-model/custom-model';
import { SupplierBilling } from 'src/supplier-billing/supplier-billing.model';
export declare class Supplier extends CustomModel {
    id: number;
    name: string;
    phone: string;
    supplierBillings: SupplierBilling[];
    getBillingsCount(): Promise<number>;
}
