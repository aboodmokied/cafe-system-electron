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
exports.SupplierController = void 0;
const common_1 = require("@nestjs/common");
const supplier_service_1 = require("./supplier.service");
const supplier_dto_1 = require("./supplier.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let SupplierController = class SupplierController {
    constructor(supplierService) {
        this.supplierService = supplierService;
    }
    async getSuppliers(res, page, limit, q) {
        const pageNumber = parseInt(page || "1");
        const limitNumber = parseInt(limit || "10");
        if (q && q.length) {
            const { suppliers, pagination } = await this.supplierService.getSuppliersWithSearch(pageNumber, limitNumber, q);
            return res.send({ suppliers, pagination });
        }
        else {
            const { suppliers, pagination } = await this.supplierService.getSuppliers(pageNumber, limitNumber);
            return res.send({ suppliers, pagination });
        }
    }
    async getSubscriperReport(res, id, page, limit) {
        const pageNumber = parseInt(page || "1");
        const limitNumber = parseInt(limit || "10");
        const { supplier, pagination } = await this.supplierService.getSupplierReport(id, pageNumber, limitNumber);
        return res.send({ supplier, pagination });
    }
    async addSuppliers(res, createSupplierDto) {
        const supplier = await this.supplierService.createSupplier(createSupplierDto);
        return res.status(201).send({ supplier });
    }
};
exports.SupplierController = SupplierController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __param(3, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", Promise)
], SupplierController.prototype, "getSuppliers", null);
__decorate([
    (0, common_1.Get)(':id/report'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, String, String]),
    __metadata("design:returntype", Promise)
], SupplierController.prototype, "getSubscriperReport", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, supplier_dto_1.CreateSupplierDto]),
    __metadata("design:returntype", Promise)
], SupplierController.prototype, "addSuppliers", null);
exports.SupplierController = SupplierController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('supplier'),
    __metadata("design:paramtypes", [supplier_service_1.SupplierService])
], SupplierController);
//# sourceMappingURL=supplier.controller.js.map