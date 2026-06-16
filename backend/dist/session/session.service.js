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
exports.SessionService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const session_model_1 = require("./session.model");
const billing_service_1 = require("../billing/billing.service");
const subscriper_service_1 = require("../subscriper/subscriper.service");
const revenue_service_1 = require("../revenue/revenue.service");
const sequelize_2 = require("sequelize");
const order_model_1 = require("../order/order.model");
const charging_order_model_1 = require("../order/charging-order.model");
let SessionService = class SessionService {
    constructor(sessionModel, orderModel, billingService, subscriperService, revenueService) {
        this.sessionModel = sessionModel;
        this.orderModel = orderModel;
        this.billingService = billingService;
        this.subscriperService = subscriperService;
        this.revenueService = revenueService;
    }
    async createSession({ username, clientType }) {
        const count = await this.sessionModel.count({ where: { isActive: true, username, clientType } });
        if (count) {
            throw new common_1.BadRequestException(`هذا المستخدم لديه جلسة نشطة بالفعل`);
        }
        return this.sessionModel.create({ username, clientType });
    }
    async createSubscriperSession(createSessionDto) {
        const { clientType, username, subscriperId } = createSessionDto;
        if (!subscriperId) {
            throw new common_1.BadRequestException(['subscriperId required']);
        }
        const count = await this.sessionModel.count({ where: { isActive: true, subscriperId, clientType } });
        if (count) {
            throw new common_1.BadRequestException([`هذا المستخدم لديه جلسة نشطة بالفعل`]);
        }
        const subscriper = await this.subscriperService.getSubscriperById(subscriperId);
        if (!subscriper) {
            throw new common_1.NotFoundException('subscriper not found');
        }
        const validSubscriperBilling = await this.billingService.getLatestValidBillingByDay(subscriperId, subscriper.type);
        if (validSubscriperBilling?.isPaid) {
            validSubscriperBilling.isPaid = false;
            await validSubscriperBilling.save();
        }
        const session = await this.sessionModel.create({
            clientType,
            username,
            subscriperId,
            billingId: validSubscriperBilling.id
        });
        return session;
    }
    async closeSession({ id }) {
        const session = await this.sessionModel.findByPk(id);
        if (!session) {
            throw new common_1.BadRequestException('هذه الجلسة غير موجودة');
        }
        else if (!session.isActive) {
            throw new common_1.BadRequestException('هذه الجلسة مغلقة بالفعل');
        }
        const activeOrder = await this.orderModel.findOne({
            where: {
                sessionId: session.id,
                type: 'CHARGING'
            },
            include: [
                {
                    model: charging_order_model_1.ChargingOrder,
                    where: { endAt: null },
                    required: true
                }
            ]
        });
        console.log({ activeOrder });
        if (activeOrder) {
            throw new common_1.BadRequestException(['الجلسة تحتوي طلب شحن مفتوح قم بإغلاقه كي تقوم بإنهاء الجلسة']);
        }
        if (session.clientType == 'GUEST') {
            const result = await this.orderModel.findOne({
                where: { sessionId: id },
                attributes: [[(0, sequelize_2.literal)('COALESCE(SUM(price), 0)'), 'total']],
                raw: true,
            });
            if (!result) {
                throw new Error('problem when calcualting the total amount');
            }
            const amount = parseFloat(result.total);
            if (amount > 0) {
                await this.revenueService.addGuestRevenue({
                    type: 'GUEST',
                    amount,
                    sessionId: session.id,
                    username: session.username,
                    date: new Date(),
                });
            }
        }
        return session.update({ isActive: false, endAt: Date.now() });
    }
    async getSessionBillingId(sessionId) {
        const session = await this.sessionModel.findByPk(sessionId, {
            attributes: ['billingId']
        });
        const { billingId } = session;
        return billingId;
    }
    async getSessions(page = 1, limit = 10, status = 'open') {
        let where = {};
        if (status == 'open') {
            where.isActive = true;
        }
        else if (status == 'closed') {
            where.isActive = false;
        }
        return this.sessionModel.findWithPagination(page, limit, {
            where,
            order: [['createdAt', 'DESC']],
        });
    }
    async getSessionType(sessionId) {
        const session = await this.sessionModel.findOne({
            where: { id: sessionId },
            attributes: ['clientType']
        });
        if (!session) {
            throw new common_1.NotFoundException('session not found');
        }
        return session.clientType;
    }
};
exports.SessionService = SessionService;
exports.SessionService = SessionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(session_model_1.Session)),
    __param(1, (0, sequelize_1.InjectModel)(order_model_1.Order)),
    __metadata("design:paramtypes", [Object, Object, billing_service_1.BillingService,
        subscriper_service_1.SubscriperService,
        revenue_service_1.RevenueService])
], SessionService);
//# sourceMappingURL=session.service.js.map