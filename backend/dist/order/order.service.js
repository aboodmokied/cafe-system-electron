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
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const order_model_1 = require("./order.model");
const card_order_model_1 = require("./card-order.model");
const charging_order_model_1 = require("./charging-order.model");
const other_order_model_1 = require("./other-order.model");
const card_service_1 = require("../card/card.service");
const billing_service_1 = require("../billing/billing.service");
const session_service_1 = require("../session/session.service");
const sequelize_2 = require("sequelize");
let OrderService = class OrderService {
    constructor(orderModel, cardOrderModel, chargingOrderModel, otherOrderModel, cardService, billingService, sessionService) {
        this.orderModel = orderModel;
        this.cardOrderModel = cardOrderModel;
        this.chargingOrderModel = chargingOrderModel;
        this.otherOrderModel = otherOrderModel;
        this.cardService = cardService;
        this.billingService = billingService;
        this.sessionService = sessionService;
    }
    async updateBillngIfExist(sessionId, amount, action) {
        const billingId = await this.sessionService.getSessionBillingId(sessionId);
        if (billingId) {
            await this.billingService.updateBillingTotalAmount(billingId, amount, action);
        }
    }
    async getOrders(getOrdersDto) {
        const orders = await this.orderModel.findAll({
            where: { sessionId: getOrdersDto.sessionId },
            include: [
                { model: this.cardOrderModel, required: false },
                { model: this.chargingOrderModel, required: false },
                { model: this.otherOrderModel, required: false },
            ],
        });
        return orders;
    }
    ;
    async addCardOrder(addOrderDto) {
        const { cardId, sessionId, type } = addOrderDto;
        const card = await this.cardService.giveMeCard(cardId);
        if (!card) {
            throw new common_1.NotFoundException('Card Not Found');
        }
        const order = await this.orderModel.create({ sessionId, type, price: card.price });
        const cardOrder = await this.cardOrderModel.create({ id: order.id, cardId: card.id });
        order.cardOrder = cardOrder;
        this.updateBillngIfExist(sessionId, order.price, 'INC');
        return order;
    }
    ;
    async addChargingOrder(addOrderDto) {
        const { sessionId, type } = addOrderDto;
        const order = await this.orderModel.create({ sessionId, type });
        const chargingOrder = await this.chargingOrderModel.create({ id: order.id });
        order.chargingOrder = chargingOrder;
        return order;
    }
    ;
    async stopChargingOrder(stopChargingOrderDto) {
        const { orderId, price, endAt } = stopChargingOrderDto;
        const order = await this.orderModel.findByPk(orderId);
        if (!order) {
            throw new common_1.NotFoundException('order not found');
        }
        await order.update({ price });
        await this.chargingOrderModel.update({ endAt }, { where: { id: orderId } });
        this.updateBillngIfExist(order.sessionId, order.price, 'INC');
        return order;
    }
    ;
    async addOtherOrder(addOrderDto) {
        const { price, sessionId, title, type } = addOrderDto;
        const order = await this.orderModel.create({ sessionId, type, price });
        const otherOrder = await this.otherOrderModel.create({ id: order.id, title });
        order.otherOrder = otherOrder;
        this.updateBillngIfExist(sessionId, order.price, 'INC');
        return order;
    }
    ;
    async sessionHasActiveChargingOrder(sessionId) {
        return this.orderModel.findOne({
            where: {
                sessionId,
                type: 'CHARGING'
            },
            include: [
                {
                    model: charging_order_model_1.ChargingOrder,
                    where: { endAt: { [sequelize_2.Op.ne]: null } },
                    required: true
                }
            ]
        });
    }
    ;
    async removeOrder(orderId) {
        const order = await this.orderModel.findByPk(orderId);
        if (!order) {
            throw new common_1.NotFoundException('order not found');
        }
        const sessionType = await this.sessionService.getSessionType(order.sessionId);
        const { id, sessionId, type } = order;
        if (type == 'CARD') {
            const cardOrder = await this.cardOrderModel.findByPk(id);
            if (cardOrder) {
                const { cardId } = cardOrder;
                await this.cardService.returnCard(cardId);
                if (sessionType == 'SUBSCRIPER') {
                    this.updateBillngIfExist(sessionId, order.price, 'DEC');
                }
                await cardOrder.destroy();
            }
        }
        else if (type == 'CHARGING') {
            const chargingOrder = await this.chargingOrderModel.findByPk(id);
            if (chargingOrder) {
                const { endAt } = chargingOrder;
                if (sessionType == 'SUBSCRIPER' && endAt) {
                    this.updateBillngIfExist(sessionId, order.price, 'DEC');
                }
                await chargingOrder.destroy();
            }
        }
        else {
            await this.otherOrderModel.destroy({ where: { id: order.id } });
            if (sessionType == 'SUBSCRIPER') {
                this.updateBillngIfExist(sessionId, order.price, 'DEC');
            }
        }
        return order.destroy();
    }
    ;
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(order_model_1.Order)),
    __param(1, (0, sequelize_1.InjectModel)(card_order_model_1.CardOrder)),
    __param(2, (0, sequelize_1.InjectModel)(charging_order_model_1.ChargingOrder)),
    __param(3, (0, sequelize_1.InjectModel)(other_order_model_1.OtherOrder)),
    __metadata("design:paramtypes", [Object, Object, Object, Object, card_service_1.CardService,
        billing_service_1.BillingService,
        session_service_1.SessionService])
], OrderService);
//# sourceMappingURL=order.service.js.map