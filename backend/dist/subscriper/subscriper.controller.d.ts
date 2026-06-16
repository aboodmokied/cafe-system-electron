import { SubscriperService } from './subscriper.service';
import { Response } from 'express';
import { CreateSubscriperDto } from './subscriper.dto';
export declare class SubscriperController {
    private subscriperService;
    constructor(subscriperService: SubscriperService);
    getSubscripers(res: Response, page: string, limit: string, q?: string): Promise<Response<any, Record<string, any>>>;
    getSubscriperReport(res: Response, id: number, page: string, limit: string): Promise<Response<any, Record<string, any>>>;
    getSubscriper(res: Response, { username }: {
        username: any;
    }): Promise<Response<any, Record<string, any>>>;
    createSubscriper(res: Response, createSubscriperDto: CreateSubscriperDto): Promise<Response<any, Record<string, any>>>;
}
