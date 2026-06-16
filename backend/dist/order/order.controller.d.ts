import { OrderService } from './order.service';
import { AddCardOrderDto, AddChargingOrderDto, AddOtherOrderDto, GetOrdersDto, StopChargingOrderDto } from './order.dto';
import { Response } from 'express';
export declare class OrderController {
    private orderService;
    constructor(orderService: OrderService);
    getOders(res: any, getOrdersDto: GetOrdersDto): Promise<any>;
    addOrder(res: Response, addOrderDto: AddCardOrderDto | AddChargingOrderDto | AddOtherOrderDto): Promise<Response<any, Record<string, any>>>;
    stopChargingOrder(res: Response, stopChargingOrderDto: StopChargingOrderDto): Promise<Response<any, Record<string, any>>>;
    deleteOrder(res: Response, id: number): Promise<Response<any, Record<string, any>>>;
}
