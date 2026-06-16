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
exports.SupplierBillingController = void 0;
const common_1 = require("@nestjs/common");
const supplier_billing_service_1 = require("./supplier-billing.service");
const supplier_billing_dto_1 = require("./supplier-billing.dto");
let SupplierBillingController = class SupplierBillingController {
    constructor(supplierBillingService) {
        this.supplierBillingService = supplierBillingService;
    }
    async getCollectionBillings(res, page, limit) {
        const pageNumber = parseInt(page) || 1;
        const limitNumber = parseInt(limit) || 10;
        const result = await this.supplierBillingService.getCollectionBillings(pageNumber, limitNumber);
        return res.send(result);
    }
    async billingPayment(res, billingPaymentDto) {
        const billing = await this.supplierBillingService.supplierBillingPayment(billingPaymentDto);
        return res.send({ billing });
    }
};
exports.SupplierBillingController = SupplierBillingController;
__decorate([
    (0, common_1.Get)('collection'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", Promise)
], SupplierBillingController.prototype, "getCollectionBillings", null);
__decorate([
    (0, common_1.Post)('payment'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, supplier_billing_dto_1.SupplierBillingPaymentDto]),
    __metadata("design:returntype", Promise)
], SupplierBillingController.prototype, "billingPayment", null);
exports.SupplierBillingController = SupplierBillingController = __decorate([
    (0, common_1.Controller)('supplier-billing'),
    __metadata("design:paramtypes", [supplier_billing_service_1.SupplierBillingService])
], SupplierBillingController);
//# sourceMappingURL=supplier-billing.controller.js.map