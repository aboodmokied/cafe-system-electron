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
exports.PointBillingService = void 0;
const common_1 = require("@nestjs/common");
const point_billing_model_1 = require("./point-billing.model");
const revenue_service_1 = require("../revenue/revenue.service");
const sequelize_1 = require("@nestjs/sequelize");
const sales_point_model_1 = require("../sales-point/sales-point.model");
const sequelize_2 = require("sequelize");
const card_model_1 = require("../card/card.model");
let PointBillingService = class PointBillingService {
    constructor(pointBillingModel, revenueService) {
        this.pointBillingModel = pointBillingModel;
        this.revenueService = revenueService;
    }
    async createPointBilling(createPointBiliingDto) {
        const pointBilling = await this.pointBillingModel.create({ ...createPointBiliingDto });
        return pointBilling;
    }
    async pointBillingPayment(pointBillingPaymentDto) {
        const { pointBillingId, amount } = pointBillingPaymentDto;
        const billing = await this.pointBillingModel.findByPk(pointBillingId);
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
        await this.revenueService.addPointRevenue({
            type: 'POINT',
            amount,
            pointBillingId,
            pointId: billing.pointId,
            date: new Date(),
        });
        return billing;
    }
    async getCollectionBillings(page = 1, limit = 10) {
        const { data: billings, pagination } = await this.pointBillingModel.findWithPagination(page, limit, {
            where: {
                isPaid: false,
            },
            include: [
                {
                    model: sales_point_model_1.SalesPoint,
                    attributes: ['name'],
                },
                {
                    model: card_model_1.Card
                }
            ],
            order: [['date', 'DESC']],
        });
        const totalAmountResult = await this.pointBillingModel.findOne({
            attributes: [[sequelize_2.default.literal('SUM(`totalAmount` - `paidAmount`)'), 'totalAmount']],
            where: {
                isPaid: false,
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
exports.PointBillingService = PointBillingService;
exports.PointBillingService = PointBillingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(point_billing_model_1.PointBilling)),
    __metadata("design:paramtypes", [Object, revenue_service_1.RevenueService])
], PointBillingService);
//# sourceMappingURL=point-billing.service.js.map