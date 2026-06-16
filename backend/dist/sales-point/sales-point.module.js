"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesPointModule = void 0;
const common_1 = require("@nestjs/common");
const sales_point_service_1 = require("./sales-point.service");
const sales_point_controller_1 = require("./sales-point.controller");
const sequelize_1 = require("@nestjs/sequelize");
const sales_point_model_1 = require("./sales-point.model");
const point_billing_model_1 = require("../point-billing/point-billing.model");
let SalesPointModule = class SalesPointModule {
};
exports.SalesPointModule = SalesPointModule;
exports.SalesPointModule = SalesPointModule = __decorate([
    (0, common_1.Module)({
        imports: [sequelize_1.SequelizeModule.forFeature([sales_point_model_1.SalesPoint, point_billing_model_1.PointBilling])],
        providers: [sales_point_service_1.SalesPointService],
        controllers: [sales_point_controller_1.SalesPointController]
    })
], SalesPointModule);
//# sourceMappingURL=sales-point.module.js.map