import { Model } from 'sequelize-typescript';
import { CardOrder } from './card-order.model';
import { ChargingOrder } from './charging-order.model';
import { OtherOrder } from './other-order.model';
import { Session } from 'src/session/session.model';
export declare class Order extends Model {
    id: number;
    sessionId: number;
    type: 'CARD' | 'CHARGING' | 'OTHER';
    price: number;
    session: Promise<Session>;
    cardOrder: CardOrder;
    chargingOrder: ChargingOrder;
    otherOrder: OtherOrder;
}
