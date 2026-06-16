"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriperModule = void 0;
const common_1 = require("@nestjs/common");
const subscriper_service_1 = require("./subscriper.service");
const subscriper_controller_1 = require("./subscriper.controller");
const auth_module_1 = require("../auth/auth.module");
const sequelize_1 = require("@nestjs/sequelize");
const subscriper_model_1 = require("./subscriper.model");
const billing_model_1 = require("../billing/billing.model");
let SubscriperModule = class SubscriperModule {
};
exports.SubscriperModule = SubscriperModule;
exports.SubscriperModule = SubscriperModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, sequelize_1.SequelizeModule.forFeature([subscriper_model_1.Subscriper, billing_model_1.Billing])],
        providers: [subscriper_service_1.SubscriperService],
        controllers: [subscriper_controller_1.SubscriperController],
        exports: [subscriper_service_1.SubscriperService]
    })
], SubscriperModule);
//# sourceMappingURL=subscriper.module.js.map