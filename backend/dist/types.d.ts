export type AuthPayload = {
    sub: number;
    email: string;
    jti: any;
};
export declare enum OrderTypes {
    card = "CARD",
    charging = "CHARGING",
    other = "OTHER"
}
