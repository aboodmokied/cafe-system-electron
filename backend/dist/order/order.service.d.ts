import { Order } from './order.model';
import { AddCardOrderDto, AddChargingOrderDto, AddOtherOrderDto, GetOrdersDto, StopChargingOrderDto } from './order.dto';
import { CardOrder } from './card-order.model';
import { ChargingOrder } from './charging-order.model';
import { OtherOrder } from './other-order.model';
import { CardService } from 'src/card/card.service';
import { BillingService } from 'src/billing/billing.service';
import { SessionService } from 'src/session/session.service';
export declare class OrderService {
    private orderModel;
    private cardOrderModel;
    private chargingOrderModel;
    private otherOrderModel;
    private cardService;
    private billingService;
    private sessionService;
    constructor(orderModel: typeof Order, cardOrderModel: typeof CardOrder, chargingOrderModel: typeof ChargingOrder, otherOrderModel: typeof OtherOrder, cardService: CardService, billingService: BillingService, sessionService: SessionService);
    private updateBillngIfExist;
    getOrders(getOrdersDto: GetOrdersDto): Promise<Order[]>;
    addCardOrder(addOrderDto: AddCardOrderDto): Promise<Order>;
    addChargingOrder(addOrderDto: AddChargingOrderDto): Promise<Order>;
    stopChargingOrder(stopChargingOrderDto: StopChargingOrderDto): Promise<Order>;
    addOtherOrder(addOrderDto: AddOtherOrderDto): Promise<Order>;
    sessionHasActiveChargingOrder(sessionId: number): Promise<Order | null>;
    removeOrder(orderId: number): Promise<void>;
}
