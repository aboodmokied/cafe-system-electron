import { AddGuestRevenueDto, AddPointRevenueDto, AddSubscriperRevenueDto } from './revenue.dto';
import { Revenue } from './revenue.model';
import { SubscriperRevenue } from './subscriper-revenue.model';
import { GuestRevenue } from './guest-revenue.model';
import { PointRevenue } from './point-revenue.model';
export declare class RevenueService {
    private revenueModel;
    private subscriperRevenueModel;
    private pointRevenueModel;
    private guestRevenueModel;
    constructor(revenueModel: typeof Revenue, subscriperRevenueModel: typeof SubscriperRevenue, pointRevenueModel: typeof PointRevenue, guestRevenueModel: typeof GuestRevenue);
    addSubscriperRevenue(addRevenueDto: AddSubscriperRevenueDto): Promise<Revenue>;
    addPointRevenue(addRevenueDto: AddPointRevenueDto): Promise<Revenue>;
    addGuestRevenue(addRevenueDto: AddGuestRevenueDto): Promise<Revenue>;
    getRevenuesByDate(options: {
        startDate?: Date;
        endDate?: Date;
        page?: number;
        limit?: number;
    }): Promise<{
        revenues: import("../custom-model/custom-model").CustomModel[];
        totalAmount: number;
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getRevenuesByUser(userId: number, page?: number, limit?: number): Promise<{
        revenues: import("../custom-model/custom-model").CustomModel[];
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
}
