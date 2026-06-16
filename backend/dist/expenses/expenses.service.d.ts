import { Expenses } from './expenses.model';
import { SupplierExpenses } from './supplier-expenses.model';
import { AddSupplierExpensesDto } from './expenses.dto';
export declare class ExpensesService {
    private expensesModel;
    private supplierExpensesModel;
    constructor(expensesModel: typeof Expenses, supplierExpensesModel: typeof SupplierExpenses);
    addSupplierExpenses(addExpenses: AddSupplierExpensesDto): Promise<Expenses>;
    getExpensesByDate(options: {
        startDate?: Date;
        endDate?: Date;
        page?: number;
        limit?: number;
    }): Promise<{
        expenses: import("../custom-model/custom-model").CustomModel[];
        totalAmount: number;
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
}
