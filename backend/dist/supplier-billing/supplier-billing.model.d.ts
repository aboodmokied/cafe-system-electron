import { Card } from 'src/card/card.model';
import { CustomModel } from 'src/custom-model/custom-model';
import { Supplier } from 'src/supplier/supplier.model';
export declare class SupplierBilling extends CustomModel {
    supplierId: number;
    supplier: Supplier;
    totalAmount: number;
    paidAmount: number;
    isPaid: boolean;
    cardsCount: number;
    cardId: number;
    card: Card;
}
