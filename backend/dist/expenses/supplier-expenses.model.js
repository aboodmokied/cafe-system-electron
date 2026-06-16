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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupplierExpenses = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const expenses_model_1 = require("./expenses.model");
const supplier_model_1 = require("../supplier/supplier.model");
const supplier_billing_model_1 = require("../supplier-billing/supplier-billing.model");
let SupplierExpenses = class SupplierExpenses extends sequelize_typescript_1.Model {
};
exports.SupplierExpenses = SupplierExpenses;
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => expenses_model_1.Expenses),
    (0, sequelize_typescript_1.Column)({ primaryKey: true }),
    __metadata("design:type", Number)
], SupplierExpenses.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => supplier_model_1.Supplier),
    sequelize_typescript_1.Column,
    __metadata("design:type", Number)
], SupplierExpenses.prototype, "supplierId", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => supplier_billing_model_1.SupplierBilling),
    sequelize_typescript_1.Column,
    __metadata("design:type", Number)
], SupplierExpenses.prototype, "supplierBillingId", void 0);
exports.SupplierExpenses = SupplierExpenses = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: 'supplier_expenses',
        timestamps: true,
    })
], SupplierExpenses);
//# sourceMappingURL=supplier-expenses.model.js.map