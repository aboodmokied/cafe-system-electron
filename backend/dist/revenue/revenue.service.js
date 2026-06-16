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
exports.RevenueService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const revenue_model_1 = require("./revenue.model");
const subscriper_revenue_model_1 = require("./subscriper-revenue.model");
const guest_revenue_model_1 = require("./guest-revenue.model");
const sequelize_2 = require("sequelize");
const sequelize_3 = require("sequelize");
const point_revenue_model_1 = require("./point-revenue.model");
let RevenueService = class RevenueService {
    constructor(revenueModel, subscriperRevenueModel, pointRevenueModel, guestRevenueModel) {
        this.revenueModel = revenueModel;
        this.subscriperRevenueModel = subscriperRevenueModel;
        this.pointRevenueModel = pointRevenueModel;
        this.guestRevenueModel = guestRevenueModel;
    }
    async addSubscriperRevenue(addRevenueDto) {
        const { amount, billingId, subscriperId, type, date } = addRevenueDto;
        const revenue = await this.revenueModel.create({
            type,
            amount,
            date,
            userId: subscriperId
        });
        const subscriperRevenue = await this.subscriperRevenueModel.create({
            id: revenue.id,
            subscriperId,
            billingId
        });
        revenue.subscriperRevenue = subscriperRevenue;
        return revenue;
    }
    ;
    async addPointRevenue(addRevenueDto) {
        const { amount, pointBillingId, pointId, type, date } = addRevenueDto;
        const revenue = await this.revenueModel.create({
            type,
            amount,
            date,
            userId: pointId
        });
        const pointRevenue = await this.pointRevenueModel.create({
            id: revenue.id,
            pointId,
            pointBillingId
        });
        revenue.pointRevenue = pointRevenue;
        return revenue;
    }
    ;
    async addGuestRevenue(addRevenueDto) {
        const { amount, type, date, sessionId, username } = addRevenueDto;
        const revenue = await this.revenueModel.create({
            type,
            amount,
            date
        });
        const guestRevenue = await this.guestRevenueModel.create({
            id: revenue.id,
            sessionId,
            username
        });
        revenue.guestRevenue = guestRevenue;
        return revenue;
    }
    ;
    async getRevenuesByDate(options) {
        const { startDate, endDate } = options;
        const limit = options.limit || 10;
        const page = options.page || 1;
        const whereClause = {};
        if (startDate && endDate) {
            whereClause.date = {
                [sequelize_2.Op.between]: [startDate, endDate],
            };
        }
        else if (startDate) {
            whereClause.date = {
                [sequelize_2.Op.gte]: startDate,
            };
        }
        else if (endDate) {
            whereClause.date = {
                [sequelize_2.Op.lte]: endDate,
            };
        }
        const { data: revenues, pagination } = await this.revenueModel.findWithPagination(page, limit, {
            where: whereClause,
            include: [
                { model: guest_revenue_model_1.GuestRevenue, required: false },
                { model: subscriper_revenue_model_1.SubscriperRevenue, required: false },
                { model: point_revenue_model_1.PointRevenue, required: false },
            ],
            order: [['date', 'DESC']],
        });
        const totalAmountResult = await this.revenueModel.findOne({
            attributes: [[sequelize_3.default.fn("SUM", sequelize_3.default.col("amount")), "totalAmount"]],
            where: whereClause,
            raw: true,
        });
        const totalAmount = Number(totalAmountResult?.totalAmount || 0);
        return {
            revenues,
            totalAmount,
            pagination
        };
    }
    async getRevenuesByUser(userId, page = 1, limit = 10) {
        const { data: revenues, pagination } = await this.revenueModel.findWithPagination(page, limit, {
            where: { userId },
            include: [
                { model: subscriper_revenue_model_1.SubscriperRevenue, required: false },
                { model: guest_revenue_model_1.GuestRevenue, required: false },
                { model: point_revenue_model_1.PointRevenue, required: false },
            ],
            order: [['date', 'DESC']],
        });
        return { revenues, pagination };
    }
};
exports.RevenueService = RevenueService;
exports.RevenueService = RevenueService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(revenue_model_1.Revenue)),
    __param(1, (0, sequelize_1.InjectModel)(subscriper_revenue_model_1.SubscriperRevenue)),
    __param(2, (0, sequelize_1.InjectModel)(point_revenue_model_1.PointRevenue)),
    __param(3, (0, sequelize_1.InjectModel)(guest_revenue_model_1.GuestRevenue)),
    __metadata("design:paramtypes", [Object, Object, Object, Object])
], RevenueService);
//# sourceMappingURL=revenue.service.js.map