"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PointBillingModule = void 0;
const common_1 = require("@nestjs/common");
const point_billing_service_1 = require("./point-billing.service");
const point_billing_controller_1 = require("./point-billing.controller");
const revenue_module_1 = require("../revenue/revenue.module");
const sequelize_1 = require("@nestjs/sequelize");
const point_billing_model_1 = require("./point-billing.model");
let PointBillingModule = class PointBillingModule {
};
exports.PointBillingModule = PointBillingModule;
exports.PointBillingModule = PointBillingModule = __decorate([
    (0, common_1.Module)({
        imports: [sequelize_1.SequelizeModule.forFeature([point_billing_model_1.PointBilling]), revenue_module_1.RevenueModule],
        providers: [point_billing_service_1.PointBillingService],
        controllers: [point_billing_controller_1.PointBillingController],
        exports: [point_billing_service_1.PointBillingService]
    })
], PointBillingModule);
//# sourceMappingURL=point-billing.module.js.map