"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderController = void 0;
const common_1 = require("@nestjs/common");
const order_service_1 = require("./order.service");
const order_dto_1 = require("./order.dto");
const types_1 = require("../types");
let OrderController = class OrderController {
    constructor(orderService) {
        this.orderService = orderService;
    }
    async getOders(res, getOrdersDto) {
        const orders = await this.orderService.getOrders(getOrdersDto);
        return res.send({ orders });
    }
    async addOrder(res, addOrderDto) {
        const { type } = addOrderDto;
        let order;
        if (type == types_1.OrderTypes.card) {
            order = await this.orderService.addCardOrder(addOrderDto);
        }
        else if (type == types_1.OrderTypes.charging) {
            order = await this.orderService.addChargingOrder(addOrderDto);
        }
        else if (type == types_1.OrderTypes.other) {
            order = await this.orderService.addOtherOrder(addOrderDto);
        }
        else {
            throw new common_1.BadRequestException([`This order type ${type} not provided`]);
        }
        return res.status(201).send({ order });
    }
    async stopChargingOrder(res, stopChargingOrderDto) {
        await this.orderService.stopChargingOrder(stopChargingOrderDto);
        return res.sendStatus(204);
    }
    ;
    async deleteOrder(res, id) {
        await this.orderService.removeOrder(id);
        return res.sendStatus(204);
    }
};
exports.OrderController = OrderController;
__decorate([
    (0, common_1.Get)(':sessionId'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, order_dto_1.GetOrdersDto]),
    __metadata("design:returntype", Promise)
], OrderController.prototype, "getOders", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], OrderController.prototype, "addOrder", null);
__decorate([
    (0, common_1.Patch)('stop-charging'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, order_dto_1.StopChargingOrderDto]),
    __metadata("design:returntype", Promise)
], OrderController.prototype, "stopChargingOrder", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number]),
    __metadata("design:returntype", Promise)
], OrderController.prototype, "deleteOrder", null);
exports.OrderController = OrderController = __decorate([
    (0, common_1.Controller)('order'),
    __metadata("design:paramtypes", [order_service_1.OrderService])
], OrderController);
//# sourceMappingURL=order.controller.js.map