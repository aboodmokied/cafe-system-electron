import { SubscriperRevenue } from './subscriper-revenue.model';
import { GuestRevenue } from './guest-revenue.model';
import { PointRevenue } from './point-revenue.model';
import { CustomModel } from 'src/custom-model/custom-model';
export declare class Revenue extends CustomModel {
    id: number;
    type: 'GUEST' | 'SUBSCRIPER' | 'POINT';
    userId: number;
    amount: number;
    subscriperRevenue: SubscriperRevenue;
    guestRevenue: GuestRevenue;
    pointRevenue: PointRevenue;
}
