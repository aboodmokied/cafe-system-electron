import { Session } from './session.model';
import { CloseSessionDto, CreateSessionDto } from './session.dto';
import { BillingService } from 'src/billing/billing.service';
import { SubscriperService } from 'src/subscriper/subscriper.service';
import { RevenueService } from 'src/revenue/revenue.service';
import { Order } from 'src/order/order.model';
export declare class SessionService {
    private sessionModel;
    private orderModel;
    private billingService;
    private subscriperService;
    private revenueService;
    constructor(sessionModel: typeof Session, orderModel: typeof Order, billingService: BillingService, subscriperService: SubscriperService, revenueService: RevenueService);
    createSession({ username, clientType }: CreateSessionDto): Promise<Session>;
    createSubscriperSession(createSessionDto: CreateSessionDto): Promise<Session>;
    closeSession({ id }: CloseSessionDto): Promise<Session>;
    getSessionBillingId(sessionId: number): Promise<any>;
    getSessions(page?: number, limit?: number, status?: string): Promise<{
        data: import("../custom-model/custom-model").CustomModel[];
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    getSessionType(sessionId: number): Promise<string>;
}
