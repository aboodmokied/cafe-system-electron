import { CustomModel } from 'src/custom-model/custom-model';
import { Session } from 'src/session/session.model';
import { Subscriper } from 'src/subscriper/subscriper.model';
export declare class Billing extends CustomModel {
    subscriperId: number;
    subscriper: Subscriper;
    startDate: Date;
    endDate: Date;
    type: 'weekly' | 'monthly';
    totalAmount: number;
    paidAmount: number;
    isPaid: boolean;
    sessions: Session[];
}
