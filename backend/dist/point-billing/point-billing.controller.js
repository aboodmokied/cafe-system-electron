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
exports.PointBillingController = void 0;
const common_1 = require("@nestjs/common");
const point_billing_service_1 = require("./point-billing.service");
const point_billing_dto_1 = require("./point-billing.dto");
let PointBillingController = class PointBillingController {
    constructor(pointBillingService) {
        this.pointBillingService = pointBillingService;
    }
    async getCollectionBillings(res, page, limit) {
        const pageNumber = parseInt(page) || 1;
        const limitNumber = parseInt(limit) || 10;
        console.log({
            pageNumber,
            limitNumber
        });
        const result = await this.pointBillingService.getCollectionBillings(pageNumber, limitNumber);
        return res.send(result);
    }
    async billingPayment(res, billingPaymentDto) {
        const billing = await this.pointBillingService.pointBillingPayment(billingPaymentDto);
        return res.send({ billing });
    }
};
exports.PointBillingController = PointBillingController;
__decorate([
    (0, common_1.Get)('collection'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], PointBillingController.prototype, "getCollectionBillings", null);
__decorate([
    (0, common_1.Post)('payment'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, point_billing_dto_1.PointBillingPaymentDto]),
    __metadata("design:returntype", Promise)
], PointBillingController.prototype, "billingPayment", null);
exports.PointBillingController = PointBillingController = __decorate([
    (0, common_1.Controller)('point-billing'),
    __metadata("design:paramtypes", [point_billing_service_1.PointBillingService])
], PointBillingController);
//# sourceMappingURL=point-billing.controller.js.map