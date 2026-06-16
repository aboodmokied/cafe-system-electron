"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderModule = void 0;
const common_1 = require("@nestjs/common");
const order_service_1 = require("./order.service");
const order_controller_1 = require("./order.controller");
const sequelize_1 = require("@nestjs/sequelize");
const order_model_1 = require("./order.model");
const card_order_model_1 = require("./card-order.model");
const charging_order_model_1 = require("./charging-order.model");
const other_order_model_1 = require("./other-order.model");
const auth_module_1 = require("../auth/auth.module");
const card_module_1 = require("../card/card.module");
const billing_module_1 = require("../billing/billing.module");
const session_module_1 = require("../session/session.module");
let OrderModule = class OrderModule {
};
exports.OrderModule = OrderModule;
exports.OrderModule = OrderModule = __decorate([
    (0, common_1.Module)({
        imports: [
            auth_module_1.AuthModule,
            card_module_1.CardModule,
            billing_module_1.BillingModule,
            session_module_1.SessionModule,
            sequelize_1.SequelizeModule.forFeature([order_model_1.Order, card_order_model_1.CardOrder, charging_order_model_1.ChargingOrder, other_order_model_1.OtherOrder]),
        ],
        providers: [order_service_1.OrderService],
        controllers: [order_controller_1.OrderController],
        exports: [order_service_1.OrderService],
    })
], OrderModule);
//# sourceMappingURL=order.module.js.map