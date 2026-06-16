import { SupplierService } from './supplier.service';
import { Response } from 'express';
import { CreateSupplierDto } from './supplier.dto';
export declare class SupplierController {
    private supplierService;
    constructor(supplierService: SupplierService);
    getSuppliers(res: Response, page: string, limit: string, q?: string): Promise<Response<any, Record<string, any>>>;
    getSubscriperReport(res: Response, id: number, page: string, limit: string): Promise<Response<any, Record<string, any>>>;
    addSuppliers(res: Response, createSupplierDto: CreateSupplierDto): Promise<Response<any, Record<string, any>>>;
}
