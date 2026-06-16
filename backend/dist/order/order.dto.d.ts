export declare class GetOrdersDto {
    sessionId: number;
}
declare class AddOrderDto {
    sessionId: number;
    type: 'CARD' | 'CHARGING' | 'OTHER';
}
export declare class AddCardOrderDto extends AddOrderDto {
    type: "CARD";
    cardId: number;
}
export declare class AddChargingOrderDto extends AddOrderDto {
    type: "CHARGING";
}
export declare class StopChargingOrderDto {
    orderId: number;
    price: number;
    endAt: Date;
}
export declare class AddOtherOrderDto extends AddOrderDto {
    type: "OTHER";
    title: string;
    price: number;
}
export declare class RemoveOrderDto {
    orderId: number;
}
export {};
