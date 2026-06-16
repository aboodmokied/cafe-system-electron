import { SupplierExpenses } from './supplier-expenses.model';
import { CustomModel } from 'src/custom-model/custom-model';
export declare class Expenses extends CustomModel {
    id: number;
    type: 'SUPPLIER';
    userId: number;
    amount: number;
    supplierExpenses: SupplierExpenses;
}
