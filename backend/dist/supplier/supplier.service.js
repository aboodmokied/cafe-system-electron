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
exports.SupplierService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const supplier_model_1 = require("./supplier.model");
const supplier_billing_model_1 = require("../supplier-billing/supplier-billing.model");
const card_model_1 = require("../card/card.model");
const sequelize_2 = require("sequelize");
let SupplierService = class SupplierService {
    constructor(supplierModel, supplierBillingModel) {
        this.supplierModel = supplierModel;
        this.supplierBillingModel = supplierBillingModel;
    }
    async getSuppliers(page = 1, limit = 10) {
        const { data: suppliers, pagination } = await this.supplierModel.findWithPagination(page, limit, {
            order: [['createdAt', 'DESC']]
        });
        return { suppliers, pagination };
    }
    async getSuppliersWithSearch(page = 1, limit = 10, q) {
        const { data: suppliers, pagination } = await this.supplierModel.findWithPaginationAndSearch(page, limit, {
            order: [['createdAt', 'DESC']]
        }, q, ['name', 'phone']);
        return { suppliers, pagination };
    }
    async getSupplierReport(supplierId, page = 1, limit = 10) {
        const supplier = await this.supplierModel.findOne({
            where: { id: supplierId },
            attributes: {
                include: [
                    [
                        (0, sequelize_2.literal)(`(
                        SELECT COALESCE(SUM(totalAmount - paidAmount), 0)
                        FROM supplier_billings
                        WHERE supplier_billings.supplierId = Supplier.id AND supplier_billings.isPaid = false
                    )`),
                        'supplierTotalAmount',
                    ],
                ],
            },
            raw: false,
        });
        if (!supplier) {
            throw new common_1.NotFoundException('supplier not found');
        }
        const { data: supplierBillings, pagination } = await this.supplierBillingModel.findWithPagination(page, limit, {
            where: { supplierId },
            include: [{ model: card_model_1.Card }],
            order: [['date', 'DESC']]
        });
        supplier.dataValues.supplierBillings = supplierBillings;
        return {
            supplier,
            pagination
        };
    }
    async createSupplier(createSupplierDto) {
        const count = await this.supplierModel.count({ where: { name: createSupplierDto.name } });
        if (count) {
            throw new common_1.BadRequestException([`هذه الشركة موجودة بالفعل: ${createSupplierDto.name}`]);
        }
        return this.supplierModel.create({ ...createSupplierDto });
    }
};
exports.SupplierService = SupplierService;
exports.SupplierService = SupplierService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(supplier_model_1.Supplier)),
    __param(1, (0, sequelize_1.InjectModel)(supplier_billing_model_1.SupplierBilling)),
    __metadata("design:paramtypes", [Object, Object])
], SupplierService);
//# sourceMappingURL=supplier.service.js.map