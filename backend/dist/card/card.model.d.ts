import { Model } from 'sequelize-typescript';
export declare class Card extends Model {
    label: string;
    price: number;
    qty: number;
    hours: number;
    speed: string;
}
