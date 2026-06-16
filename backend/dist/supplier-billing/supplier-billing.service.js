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
exports.SupplierBillingService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const supplier_billing_model_1 = require("./supplier-billing.model");
const expenses_service_1 = require("../expenses/expenses.service");
const supplier_model_1 = require("../supplier/supplier.model");
const sequelize_2 = require("sequelize");
const card_model_1 = require("../card/card.model");
let SupplierBillingService = class SupplierBillingService {
    constructor(supplierBillingModel, expensesService) {
        this.supplierBillingModel = supplierBillingModel;
        this.expensesService = expensesService;
    }
    async createSupplierBilling(createSupplierBiliingDto) {
        const supplierBilling = await this.supplierBillingModel.create({ ...createSupplierBiliingDto });
        return supplierBilling;
    }
    async supplierBillingPayment(billingPaymentDto) {
        const { supplierBillingId, amount } = billingPaymentDto;
        const billing = await this.supplierBillingModel.findByPk(supplierBillingId);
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
        await this.expensesService.addSupplierExpenses({
            type: 'SUPPLIER',
            amount,
            date: new Date(),
            supplierBillingId,
            supplierId: billing.supplierId
        });
        return billing;
    }
    async getCollectionBillings(page = 1, limit = 10) {
        const { data: billings, pagination } = await this.supplierBillingModel.findWithPagination(page, limit, {
            where: {
                isPaid: false,
            },
            include: [
                {
                    model: supplier_model_1.Supplier,
                    attributes: ['name'],
                },
                {
                    model: card_model_1.Card,
                },
            ],
            order: [['date', 'DESC']],
        });
        const totalAmountResult = await this.supplierBillingModel.findOne({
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
exports.SupplierBillingService = SupplierBillingService;
exports.SupplierBillingService = SupplierBillingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(supplier_billing_model_1.SupplierBilling)),
    __metadata("design:paramtypes", [Object, expenses_service_1.ExpensesService])
], SupplierBillingService);
//# sourceMappingURL=supplier-billing.service.js.map