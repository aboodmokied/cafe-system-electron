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
exports.Revenue = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const subscriper_revenue_model_1 = require("./subscriper-revenue.model");
const guest_revenue_model_1 = require("./guest-revenue.model");
const point_revenue_model_1 = require("./point-revenue.model");
const custom_model_1 = require("../custom-model/custom-model");
let Revenue = class Revenue extends custom_model_1.CustomModel {
};
exports.Revenue = Revenue;
__decorate([
    (0, sequelize_typescript_1.Column)({ primaryKey: true, autoIncrement: true }),
    __metadata("design:type", Number)
], Revenue.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.STRING,
        allowNull: false
    }),
    __metadata("design:type", String)
], Revenue.prototype, "type", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.INTEGER, allowNull: true }),
    __metadata("design:type", Number)
], Revenue.prototype, "userId", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.DOUBLE, allowNull: false }),
    __metadata("design:type", Number)
], Revenue.prototype, "amount", void 0);
__decorate([
    (0, sequelize_typescript_1.HasOne)(() => subscriper_revenue_model_1.SubscriperRevenue),
    __metadata("design:type", subscriper_revenue_model_1.SubscriperRevenue)
], Revenue.prototype, "subscriperRevenue", void 0);
__decorate([
    (0, sequelize_typescript_1.HasOne)(() => guest_revenue_model_1.GuestRevenue),
    __metadata("design:type", guest_revenue_model_1.GuestRevenue)
], Revenue.prototype, "guestRevenue", void 0);
__decorate([
    (0, sequelize_typescript_1.HasOne)(() => point_revenue_model_1.PointRevenue),
    __metadata("design:type", point_revenue_model_1.PointRevenue)
], Revenue.prototype, "pointRevenue", void 0);
exports.Revenue = Revenue = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: 'revenues',
        timestamps: true,
        createdAt: 'date',
    })
], Revenue);
//# sourceMappingURL=revenue.model.js.map