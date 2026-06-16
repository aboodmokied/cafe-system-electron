"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RevenueModule = void 0;
const common_1 = require("@nestjs/common");
const revenue_controller_1 = require("./revenue.controller");
const revenue_service_1 = require("./revenue.service");
const sequelize_1 = require("@nestjs/sequelize");
const revenue_model_1 = require("./revenue.model");
const subscriper_revenue_model_1 = require("./subscriper-revenue.model");
const guest_revenue_model_1 = require("./guest-revenue.model");
const point_revenue_model_1 = require("./point-revenue.model");
let RevenueModule = class RevenueModule {
};
exports.RevenueModule = RevenueModule;
exports.RevenueModule = RevenueModule = __decorate([
    (0, common_1.Module)({
        imports: [sequelize_1.SequelizeModule.forFeature([revenue_model_1.Revenue, subscriper_revenue_model_1.SubscriperRevenue, guest_revenue_model_1.GuestRevenue, point_revenue_model_1.PointRevenue])],
        controllers: [revenue_controller_1.RevenueController],
        providers: [revenue_service_1.RevenueService],
        exports: [revenue_service_1.RevenueService]
    })
], RevenueModule);
//# sourceMappingURL=revenue.module.js.map