"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const sequelize_1 = require("@nestjs/sequelize");
const user_module_1 = require("./user/user.module");
const auth_module_1 = require("./auth/auth.module");
const session_module_1 = require("./session/session.module");
const order_module_1 = require("./order/order.module");
const card_module_1 = require("./card/card.module");
const supplier_module_1 = require("./supplier/supplier.module");
const card_import_module_1 = require("./card-import/card-import.module");
const subscriper_module_1 = require("./subscriper/subscriper.module");
const billing_module_1 = require("./billing/billing.module");
const revenue_module_1 = require("./revenue/revenue.module");
const supplier_billing_module_1 = require("./supplier-billing/supplier-billing.module");
const expenses_module_1 = require("./expenses/expenses.module");
const sales_point_module_1 = require("./sales-point/sales-point.module");
const point_billing_module_1 = require("./point-billing/point-billing.module");
const user_model_1 = require("./user/user.model");
const auto_user_seeder_1 = require("./seeders/auto-user.seeder");
const path_1 = require("path");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            sequelize_1.SequelizeModule.forRoot({
                dialect: 'sqlite',
                storage: process.env.DB_STORAGE || (0, path_1.join)(__dirname, '..', 'data', 'database.sqlite'),
                autoLoadModels: true,
                synchronize: true,
            }),
            user_module_1.UserModule,
            sequelize_1.SequelizeModule.forFeature([user_model_1.User]),
            auth_module_1.AuthModule,
            session_module_1.SessionModule,
            order_module_1.OrderModule,
            card_module_1.CardModule,
            supplier_module_1.SupplierModule,
            card_import_module_1.CardImportModule,
            subscriper_module_1.SubscriperModule,
            billing_module_1.BillingModule,
            revenue_module_1.RevenueModule,
            supplier_billing_module_1.SupplierBillingModule,
            expenses_module_1.ExpensesModule,
            sales_point_module_1.SalesPointModule,
            point_billing_module_1.PointBillingModule,
        ],
        providers: [auto_user_seeder_1.AutoUserSeeder]
    })
], AppModule);
//# sourceMappingURL=app.module.js.map