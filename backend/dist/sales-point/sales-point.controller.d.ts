import { SalesPointService } from './sales-point.service';
import { Response } from 'express';
import { CreateSalesPointDto } from './sales-point.dto';
export declare class SalesPointController {
    private salesPointService;
    constructor(salesPointService: SalesPointService);
    getSalesPoints(res: Response, page?: string, limit?: string, q?: string): Promise<Response<any, Record<string, any>>>;
    getSalesPointReport(res: Response, id: number, page: string, limit: string): Promise<Response<any, Record<string, any>>>;
    addSalesPoint(res: Response, createSalesPointDto: CreateSalesPointDto): Promise<Response<any, Record<string, any>>>;
}
