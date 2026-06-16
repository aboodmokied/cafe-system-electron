import { ExpensesService } from './expenses.service';
import { Response } from 'express';
export declare class ExpensesController {
    private expensesService;
    constructor(expensesService: ExpensesService);
    getExpenses(res: Response, page: string, limit: string, startDate?: string, endDate?: string): Promise<Response<any, Record<string, any>>>;
}
