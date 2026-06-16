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
exports.SalesPoint = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const custom_model_1 = require("../custom-model/custom-model");
const point_billing_model_1 = require("../point-billing/point-billing.model");
let SalesPoint = class SalesPoint extends custom_model_1.CustomModel {
    getBillingsCount() {
        return point_billing_model_1.PointBilling.count({ where: { pointId: this.id } });
    }
};
exports.SalesPoint = SalesPoint;
__decorate([
    (0, sequelize_typescript_1.Column)({ primaryKey: true, autoIncrement: true, type: sequelize_typescript_1.DataType.INTEGER }),
    __metadata("design:type", Number)
], SalesPoint.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.STRING,
        allowNull: false,
        unique: true
    }),
    __metadata("design:type", String)
], SalesPoint.prototype, "name", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.STRING,
        allowNull: false,
    }),
    __metadata("design:type", String)
], SalesPoint.prototype, "phone", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => point_billing_model_1.PointBilling),
    __metadata("design:type", Array)
], SalesPoint.prototype, "pointBillings", void 0);
exports.SalesPoint = SalesPoint = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: 'sales_points'
    })
], SalesPoint);
//# sourceMappingURL=sales-point.model.js.map