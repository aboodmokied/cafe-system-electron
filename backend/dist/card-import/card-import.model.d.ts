import { Model } from 'sequelize-typescript';
import { Card } from 'src/card/card.model';
import { Supplier } from 'src/supplier/supplier.model';
export declare class CardImport extends Model {
    id: number;
    cardId: number;
    supplierId: number;
    qty: number;
    totalPrice: number;
    paidPrice: number;
    card: Card;
    supplier: Supplier;
    qtyBeforeImport: number;
    qtyAfterImport: number;
}
