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
exports.BillingService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const billing_model_1 = require("./billing.model");
const revenue_service_1 = require("../revenue/revenue.service");
const sequelize_2 = require("sequelize");
const sequelize_3 = require("sequelize");
const subscriper_model_1 = require("../subscriper/subscriper.model");
let BillingService = class BillingService {
    constructor(billingModel, revenueService) {
        this.billingModel = billingModel;
        this.revenueService = revenueService;
    }
    async getLatestValidBillingByDay(subscriperId, type) {
        const billing = await this.billingModel.findOne({
            where: { subscriperId },
            order: [['endDate', 'DESC']]
        });
        if (billing) {
            const now = new Date();
            const endDay = new Date(billing.endDate);
            if (endDay > now) {
                return billing;
            }
        }
        const newBilling = await this.createNewBilling({ subscriperId, type });
        return newBilling;
    }
    async createNewBilling(createBillingDto) {
        const { subscriperId, type } = createBillingDto;
        const startDate = new Date();
        const endDate = new Date(startDate);
        if (type === 'weekly') {
            endDate.setDate(startDate.getDate() + 7);
        }
        else {
            endDate.setMonth(startDate.getMonth() + 1);
        }
        return this.billingModel.create({
            subscriperId,
            startDate,
            endDate,
            type,
            isPaid: false
        });
    }
    async updateBillingTotalAmount(billingId, amount, action) {
        if (action == 'INC') {
            await this.billingModel.increment('totalAmount', {
                by: amount,
                where: { id: billingId }
            });
        }
        else {
            await this.billingModel.decrement('totalAmount', {
                by: amount,
                where: { id: billingId }
            });
        }
    }
    async billingPayment(billingPaymentDto) {
        const { billingId, amount } = billingPaymentDto;
        const billing = await this.billingModel.findByPk(billingId);
        if (!billing) {
            throw new common_1.NotFoundException('billing not found');
        }
        if (billing.isPaid) {
            throw new common_1.BadRequestException(['الفاتورة مسددة بالفعل']);
        }
        const temp = billing.paidAmount + amount;
        if (temp > billing.totalAmount) {
            throw new common_1.BadRequestException(['المبلغ المدخل اكبر من المبلغ المطلوب']);
        }
        else if (temp == billing.totalAmount) {
            billing.isPaid = true;
        }
        billing.paidAmount = temp;
        billing.save();
        await this.revenueService.addSubscriperRevenue({
            type: 'SUBSCRIPER',
            amount,
            billingId,
            subscriperId: billing.subscriperId,
            date: new Date(),
        });
        return billing;
    }
    async getCollectionBillings(page = 1, limit = 10) {
        const now = new Date();
        const { data: billings, pagination } = await this.billingModel.findWithPagination(page, limit, {
            where: {
                isPaid: false,
                endDate: { [sequelize_2.Op.lte]: now },
            },
            include: [
                {
                    model: subscriper_model_1.Subscriper,
                    attributes: ['username'],
                },
            ],
            order: [['endDate', 'ASC']],
        });
        const totalAmountResult = await this.billingModel.findOne({
            attributes: [[sequelize_3.default.literal('SUM(`totalAmount` - `paidAmount`)'), 'totalAmount']],
            where: {
                isPaid: false,
                endDate: { [sequelize_2.Op.lte]: now },
            },
            raw: true,
        });
        const totalAmount = totalAmountResult?.totalAmount ?? 0;
        return {
            billings,
            totalAmount,
            pagination
        };
    }
};
exports.BillingService = BillingService;
exports.BillingService = BillingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(billing_model_1.Billing)),
    __metadata("design:paramtypes", [Object, revenue_service_1.RevenueService])
], BillingService);
//# sourceMappingURL=billing.service.js.map