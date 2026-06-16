import { Model } from 'sequelize-typescript';
export declare class ChargingOrder extends Model {
    id: number;
    startAt: Date;
    endAt: Date;
    durationMinutes: number;
}
