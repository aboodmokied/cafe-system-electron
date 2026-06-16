import { CustomModel } from 'src/custom-model/custom-model';
import { PointBilling } from 'src/point-billing/point-billing.model';
export declare class SalesPoint extends CustomModel {
    id: number;
    name: string;
    phone: string;
    pointBillings: PointBilling[];
    getBillingsCount(): Promise<number>;
}
