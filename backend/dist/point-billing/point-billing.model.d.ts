import { Card } from 'src/card/card.model';
import { CustomModel } from 'src/custom-model/custom-model';
import { SalesPoint } from 'src/sales-point/sales-point.model';
export declare class PointBilling extends CustomModel {
    pointId: number;
    salesPoint: SalesPoint;
    totalAmount: number;
    paidAmount: number;
    isPaid: boolean;
    cardsCount: number;
    cardId: number;
    card: Card;
}
