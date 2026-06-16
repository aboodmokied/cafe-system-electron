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
exports.Order = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const card_order_model_1 = require("./card-order.model");
const charging_order_model_1 = require("./charging-order.model");
const other_order_model_1 = require("./other-order.model");
const session_model_1 = require("../session/session.model");
let Order = class Order extends sequelize_typescript_1.Model {
};
exports.Order = Order;
__decorate([
    (0, sequelize_typescript_1.Column)({ primaryKey: true, autoIncrement: true }),
    __metadata("design:type", Number)
], Order.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => session_model_1.Session),
    sequelize_typescript_1.Column,
    __metadata("design:type", Number)
], Order.prototype, "sessionId", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.STRING),
    __metadata("design:type", String)
], Order.prototype, "type", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({ type: sequelize_typescript_1.DataType.DOUBLE, defaultValue: 0.0 }),
    __metadata("design:type", Number)
], Order.prototype, "price", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => session_model_1.Session),
    __metadata("design:type", Promise)
], Order.prototype, "session", void 0);
__decorate([
    (0, sequelize_typescript_1.HasOne)(() => card_order_model_1.CardOrder),
    __metadata("design:type", card_order_model_1.CardOrder)
], Order.prototype, "cardOrder", void 0);
__decorate([
    (0, sequelize_typescript_1.HasOne)(() => charging_order_model_1.ChargingOrder),
    __metadata("design:type", charging_order_model_1.ChargingOrder)
], Order.prototype, "chargingOrder", void 0);
__decorate([
    (0, sequelize_typescript_1.HasOne)(() => other_order_model_1.OtherOrder),
    __metadata("design:type", other_order_model_1.OtherOrder)
], Order.prototype, "otherOrder", void 0);
exports.Order = Order = __decorate([
    sequelize_typescript_1.Table
], Order);
//# sourceMappingURL=order.model.js.map