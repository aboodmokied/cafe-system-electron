import { Billing } from 'src/billing/billing.model';
import { CustomModel } from 'src/custom-model/custom-model';
export declare class Subscriper extends CustomModel {
    id: number;
    username: string;
    email: string;
    phone: string;
    type: 'monthly' | 'weekly';
    billings: Billing[];
    getBillingsCount(): Promise<number>;
}
