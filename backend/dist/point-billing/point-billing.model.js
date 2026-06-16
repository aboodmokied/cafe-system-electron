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
exports.PointBilling = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const card_model_1 = require("../card/card.model");
const custom_model_1 = require("../custom-model/custom-model");
const sales_point_model_1 = require("../sales-point/sales-point.model");
let PointBilling = class PointBilling extends custom_model_1.CustomModel {
};
exports.PointBilling = PointBilling;
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => sales_point_model_1.SalesPoint),
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.INTEGER }),
    __metadata("design:type", Number)
], PointBilling.prototype, "pointId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => sales_point_model_1.SalesPoint),
    __metadata("design:type", sales_point_model_1.SalesPoint)
], PointBilling.prototype, "salesPoint", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.DOUBLE, defaultValue: 0.0 }),
    __metadata("design:type", Number)
], PointBilling.prototype, "totalAmount", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.DOUBLE, defaultValue: 0.0 }),
    __metadata("design:type", Number)
], PointBilling.prototype, "paidAmount", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.BOOLEAN, defaultValue: false }),
    __metadata("design:type", Boolean)
], PointBilling.prototype, "isPaid", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.INTEGER, allowNull: false }),
    __metadata("design:type", Number)
], PointBilling.prototype, "cardsCount", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => card_model_1.Card),
    sequelize_typescript_1.Column,
    __metadata("design:type", Number)
], PointBilling.prototype, "cardId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => card_model_1.Card),
    __metadata("design:type", card_model_1.Card)
], PointBilling.prototype, "card", void 0);
exports.PointBilling = PointBilling = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: 'point_billings',
        timestamps: true,
        createdAt: 'date',
    })
], PointBilling);
//# sourceMappingURL=point-billing.model.js.map