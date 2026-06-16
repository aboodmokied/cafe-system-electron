import { Billing } from 'src/billing/billing.model';
import { CustomModel } from 'src/custom-model/custom-model';
import { Order } from 'src/order/order.model';
import { Subscriper } from 'src/subscriper/subscriper.model';
export declare class Session extends CustomModel {
    username: string;
    startAt: Date;
    endAt: Date;
    isActive: boolean;
    clientType: string;
    subscriperId: number;
    subscriper: Subscriper;
    billingId: number;
    billing: Billing;
    orders: Order[];
}
