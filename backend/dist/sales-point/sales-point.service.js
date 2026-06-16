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
exports.SalesPointService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const sales_point_model_1 = require("./sales-point.model");
const sequelize_2 = require("sequelize");
const point_billing_model_1 = require("../point-billing/point-billing.model");
const card_model_1 = require("../card/card.model");
let SalesPointService = class SalesPointService {
    constructor(salesPointModel, PointBillingModel) {
        this.salesPointModel = salesPointModel;
        this.PointBillingModel = PointBillingModel;
    }
    async getSalesPoints(page = 1, limit = 10) {
        const { data: salesPoints, pagination } = await this.salesPointModel.findWithPagination(page, limit, {
            order: [['createdAt', 'DESC']]
        });
        return { salesPoints, pagination };
    }
    async getSalesPointsWithSearch(page = 1, limit = 10, q) {
        const { data: salesPoints, pagination } = await this.salesPointModel.findWithPaginationAndSearch(page, limit, {
            order: [['createdAt', 'DESC']]
        }, q, ['name', 'phone']);
        return { salesPoints, pagination };
    }
    async getSalesPointReport(pointId, page = 1, limit = 10) {
        const salesPoint = await this.salesPointModel.findOne({
            where: { id: pointId },
            attributes: {
                include: [
                    [
                        (0, sequelize_2.literal)(`(
                                SELECT COALESCE(SUM(totalAmount - paidAmount), 0)
                                FROM point_billings
                                WHERE point_billings.pointId = SalesPoint.id AND point_billings.isPaid = false
                            )`),
                        'pointTotalAmount',
                    ],
                ],
            },
            raw: false,
        });
        if (!salesPoint) {
            throw new common_1.NotFoundException('sales point not found');
        }
        const { data: pointBillings, pagination } = await this.PointBillingModel.findWithPagination(page, limit, {
            where: { pointId },
            include: [{ model: card_model_1.Card }],
            order: [['date', 'DESC']]
        });
        salesPoint.dataValues.pointBillings = pointBillings;
        return {
            salesPoint,
            pagination
        };
    }
    async createSalesPoint(createSalesPointDto) {
        const count = await this.salesPointModel.count({ where: { name: createSalesPointDto.name } });
        if (count) {
            throw new common_1.BadRequestException([`هذه النقطة موجودة بالفعل: ${createSalesPointDto.name}`]);
        }
        return this.salesPointModel.create({ ...createSalesPointDto });
    }
};
exports.SalesPointService = SalesPointService;
exports.SalesPointService = SalesPointService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(sales_point_model_1.SalesPoint)),
    __param(1, (0, sequelize_1.InjectModel)(point_billing_model_1.PointBilling)),
    __metadata("design:paramtypes", [Object, Object])
], SalesPointService);
//# sourceMappingURL=sales-point.service.js.map