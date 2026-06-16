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
exports.RevenueController = void 0;
const common_1 = require("@nestjs/common");
const revenue_service_1 = require("./revenue.service");
let RevenueController = class RevenueController {
    constructor(revenueService) {
        this.revenueService = revenueService;
    }
    async getRevenues(res, page, limit, startDate, endDate) {
        const now = new Date();
        const defaultStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const defaultEnd = new Date();
        const parsedStartDate = startDate ? new Date(startDate) : defaultStart;
        let parsedEndDate = endDate ? new Date(endDate) : defaultEnd;
        const pageNumber = parseInt(page || "1");
        const limitNumber = parseInt(limit || "10");
        const { revenues, totalAmount, pagination } = await this.revenueService.getRevenuesByDate({
            startDate: parsedStartDate,
            endDate: parsedEndDate,
            page: pageNumber,
            limit: limitNumber
        });
        return res.send({
            revenues,
            totalAmount,
            startDate: parsedStartDate.toISOString(),
            endDate: parsedEndDate.toISOString(),
            pagination
        });
    }
};
exports.RevenueController = RevenueController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __param(3, (0, common_1.Query)('startDate')),
    __param(4, (0, common_1.Query)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String]),
    __metadata("design:returntype", Promise)
], RevenueController.prototype, "getRevenues", null);
exports.RevenueController = RevenueController = __decorate([
    (0, common_1.Controller)('revenue'),
    __metadata("design:paramtypes", [revenue_service_1.RevenueService])
], RevenueController);
//# sourceMappingURL=revenue.controller.js.map