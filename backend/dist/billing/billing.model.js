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
exports.Billing = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const custom_model_1 = require("../custom-model/custom-model");
const session_model_1 = require("../session/session.model");
const subscriper_model_1 = require("../subscriper/subscriper.model");
let Billing = class Billing extends custom_model_1.CustomModel {
};
exports.Billing = Billing;
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => subscriper_model_1.Subscriper),
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.INTEGER }),
    __metadata("design:type", Number)
], Billing.prototype, "subscriperId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => subscriper_model_1.Subscriper),
    __metadata("design:type", subscriper_model_1.Subscriper)
], Billing.prototype, "subscriper", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.DATE, allowNull: false }),
    __metadata("design:type", Date)
], Billing.prototype, "startDate", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.DATE, allowNull: false }),
    __metadata("design:type", Date)
], Billing.prototype, "endDate", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.STRING, allowNull: false }),
    __metadata("design:type", String)
], Billing.prototype, "type", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.DOUBLE, defaultValue: 0.0 }),
    __metadata("design:type", Number)
], Billing.prototype, "totalAmount", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.DOUBLE, defaultValue: 0.0 }),
    __metadata("design:type", Number)
], Billing.prototype, "paidAmount", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.BOOLEAN, defaultValue: false }),
    __metadata("design:type", Boolean)
], Billing.prototype, "isPaid", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => session_model_1.Session),
    __metadata("design:type", Array)
], Billing.prototype, "sessions", void 0);
exports.Billing = Billing = __decorate([
    (0, sequelize_typescript_1.Table)({ tableName: 'billings' })
], Billing);
//# sourceMappingURL=billing.model.js.map