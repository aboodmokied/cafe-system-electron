import { Model } from 'sequelize-typescript';
export declare class SupplierExpenses extends Model {
    id: number;
    supplierId: number;
    supplierBillingId: number;
}
