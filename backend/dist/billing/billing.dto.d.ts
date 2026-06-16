export declare class CreateBillingDto {
    subscriperId: number;
    type: 'weekly' | 'monthly';
}
export declare class BillingPaymentDto {
    billingId: number;
    amount: number;
}
