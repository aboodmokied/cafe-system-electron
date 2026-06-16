"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CardModule = void 0;
const common_1 = require("@nestjs/common");
const card_service_1 = require("./card.service");
const card_controller_1 = require("./card.controller");
const sequelize_1 = require("@nestjs/sequelize");
const card_model_1 = require("./card.model");
const auth_module_1 = require("../auth/auth.module");
const card_import_module_1 = require("../card-import/card-import.module");
const supplier_billing_module_1 = require("../supplier-billing/supplier-billing.module");
const expenses_module_1 = require("../expenses/expenses.module");
const point_billing_module_1 = require("../point-billing/point-billing.module");
const revenue_module_1 = require("../revenue/revenue.module");
let CardModule = class CardModule {
};
exports.CardModule = CardModule;
exports.CardModule = CardModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, sequelize_1.SequelizeModule.forFeature([card_model_1.Card]), card_import_module_1.CardImportModule, supplier_billing_module_1.SupplierBillingModule, point_billing_module_1.PointBillingModule, revenue_module_1.RevenueModule, expenses_module_1.ExpensesModule],
        providers: [card_service_1.CardService],
        controllers: [card_controller_1.CardController],
        exports: [card_service_1.CardService]
    })
], CardModule);
//# sourceMappingURL=card.module.js.map