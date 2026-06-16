export declare class CreateCardDto {
    label: string;
    price: number;
    hours: number;
    speed?: string;
}
export declare class AddToStockDto {
    cardId: number;
    supplierId: number;
    qty: number;
    totalPrice: number;
    paidPrice: number;
}
export declare class RemoveFromStockDto {
    cardId: number;
    pointId: number;
    qty: number;
    totalPrice: number;
    paidPrice: number;
}
