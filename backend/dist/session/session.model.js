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
exports.Session = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const billing_model_1 = require("../billing/billing.model");
const custom_model_1 = require("../custom-model/custom-model");
const order_model_1 = require("../order/order.model");
const subscriper_model_1 = require("../subscriper/subscriper.model");
let Session = class Session extends custom_model_1.CustomModel {
};
exports.Session = Session;
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.STRING,
        allowNull: false,
    }),
    __metadata("design:type", String)
], Session.prototype, "username", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.DATE,
        defaultValue: Date.now
    }),
    __metadata("design:type", Date)
], Session.prototype, "startAt", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.DATE,
        defaultValue: null
    }),
    __metadata("design:type", Date)
], Session.prototype, "endAt", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.BOOLEAN,
        defaultValue: true
    }),
    __metadata("design:type", Boolean)
], Session.prototype, "isActive", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.STRING,
        allowNull: false
    }),
    __metadata("design:type", String)
], Session.prototype, "clientType", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => subscriper_model_1.Subscriper),
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.INTEGER, allowNull: true }),
    __metadata("design:type", Number)
], Session.prototype, "subscriperId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => subscriper_model_1.Subscriper),
    __metadata("design:type", subscriper_model_1.Subscriper)
], Session.prototype, "subscriper", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => billing_model_1.Billing),
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.INTEGER, allowNull: true }),
    __metadata("design:type", Number)
], Session.prototype, "billingId", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => billing_model_1.Billing),
    __metadata("design:type", billing_model_1.Billing)
], Session.prototype, "billing", void 0);
__decorate([
    (0, sequelize_typescript_1.HasMany)(() => order_model_1.Order),
    __metadata("design:type", Array)
], Session.prototype, "orders", void 0);
exports.Session = Session = __decorate([
    (0, sequelize_typescript_1.Table)({ tableName: 'sessions' })
], Session);
//# sourceMappingURL=session.model.js.map