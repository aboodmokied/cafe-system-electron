export declare class CreatePointBillingDto {
    pointId: number;
    totalAmount: number;
    cardsCount: number;
    cardId: number;
    paidAmount?: number;
    isPaid?: boolean;
}
export declare class PointBillingPaymentDto {
    pointBillingId: number;
    amount: number;
}
