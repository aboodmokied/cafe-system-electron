import { Model } from 'sequelize-typescript';
export declare class SubscriperRevenue extends Model {
    id: number;
    subscriperId: number;
    billingId: number;
}
