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
exports.PointRevenue = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const revenue_model_1 = require("./revenue.model");
const sales_point_model_1 = require("../sales-point/sales-point.model");
const point_billing_model_1 = require("../point-billing/point-billing.model");
let PointRevenue = class PointRevenue extends sequelize_typescript_1.Model {
};
exports.PointRevenue = PointRevenue;
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => revenue_model_1.Revenue),
    (0, sequelize_typescript_1.Column)({ primaryKey: true }),
    __metadata("design:type", Number)
], PointRevenue.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => sales_point_model_1.SalesPoint),
    sequelize_typescript_1.Column,
    __metadata("design:type", Number)
], PointRevenue.prototype, "pointId", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => point_billing_model_1.PointBilling),
    sequelize_typescript_1.Column,
    __metadata("design:type", Number)
], PointRevenue.prototype, "pointBillingId", void 0);
exports.PointRevenue = PointRevenue = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: 'point_revenues',
        timestamps: true,
    })
], PointRevenue);
//# sourceMappingURL=point-revenue.model.js.map