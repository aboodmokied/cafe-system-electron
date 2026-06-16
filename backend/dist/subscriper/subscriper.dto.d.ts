export declare enum SubscriptionType {
    MONTHLY = "monthly",
    WEEKLY = "weekly"
}
export declare class CreateSubscriperDto {
    username: string;
    email: string;
    phone: string;
    type: SubscriptionType;
}
