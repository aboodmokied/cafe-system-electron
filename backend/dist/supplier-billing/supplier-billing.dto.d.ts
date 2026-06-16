export declare class CreateSupplierBillingDto {
    supplierId: number;
    totalAmount: number;
    cardsCount: number;
    cardId: number;
    paidAmount?: number;
    isPaid?: boolean;
}
export declare class SupplierBillingPaymentDto {
    supplierBillingId: number;
    amount: number;
}
