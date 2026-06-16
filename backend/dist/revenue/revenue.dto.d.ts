declare class AddRevenueDto {
    type: 'GUEST' | 'SUBSCRIPER' | 'POINT';
    date: Date;
    amount: number;
    userId?: number;
}
export declare class AddSubscriperRevenueDto extends AddRevenueDto {
    type: 'SUBSCRIPER';
    billingId: number;
    subscriperId: number;
}
export declare class AddGuestRevenueDto extends AddRevenueDto {
    type: 'GUEST';
    username: string;
    sessionId: number;
}
export declare class AddPointRevenueDto extends AddRevenueDto {
    type: 'POINT';
    pointBillingId: number;
    pointId: number;
}
export {};
