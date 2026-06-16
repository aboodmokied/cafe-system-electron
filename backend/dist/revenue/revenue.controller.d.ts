import { RevenueService } from './revenue.service';
import { Response } from 'express';
export declare class RevenueController {
    private revenueService;
    constructor(revenueService: RevenueService);
    getRevenues(res: Response, page: string, limit: string, startDate?: string, endDate?: string): Promise<Response<any, Record<string, any>>>;
}
