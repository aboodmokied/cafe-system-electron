import { Subscriper } from './subscriper.model';
import { CreateSubscriperDto } from './subscriper.dto';
import { Billing } from 'src/billing/billing.model';
export declare class SubscriperService {
    private subscriperModel;
    private billingModel;
    constructor(subscriperModel: typeof Subscriper, billingModel: typeof Billing);
    allSubscripers(page?: number, limit?: number): Promise<{
        subscripers: import("../custom-model/custom-model").CustomModel[];
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    allSubscripersWithSearch(page: number | undefined, limit: number | undefined, q: string): Promise<{
        subscripers: import("../custom-model/custom-model").CustomModel[];
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getSubscriperById(subscriperId: number): Promise<Subscriper | null>;
    getSubscriperByUsername(username: string): Promise<Subscriper | null>;
    addSubscriper(createSubscriperDto: CreateSubscriperDto): Promise<Subscriper>;
    getSubscriperReport(subscriperId: number, page?: number, limit?: number): Promise<{
        subscriper: Subscriper;
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
}
