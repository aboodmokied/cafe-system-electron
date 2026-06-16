"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupplierBillingModule = void 0;
const common_1 = require("@nestjs/common");
const supplier_billing_service_1 = require("./supplier-billing.service");
const supplier_billing_controller_1 = require("./supplier-billing.controller");
const sequelize_1 = require("@nestjs/sequelize");
const supplier_billing_model_1 = require("./supplier-billing.model");
const expenses_module_1 = require("../expenses/expenses.module");
let SupplierBillingModule = class SupplierBillingModule {
};
exports.SupplierBillingModule = SupplierBillingModule;
exports.SupplierBillingModule = SupplierBillingModule = __decorate([
    (0, common_1.Module)({
        imports: [sequelize_1.SequelizeModule.forFeature([supplier_billing_model_1.SupplierBilling]), expenses_module_1.ExpensesModule],
        providers: [supplier_billing_service_1.SupplierBillingService],
        controllers: [supplier_billing_controller_1.SupplierBillingController],
        exports: [supplier_billing_service_1.SupplierBillingService]
    })
], SupplierBillingModule);
//# sourceMappingURL=supplier-billing.module.js.map