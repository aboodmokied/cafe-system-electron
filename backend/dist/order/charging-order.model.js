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
exports.ChargingOrder = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const order_model_1 = require("./order.model");
let ChargingOrder = class ChargingOrder extends sequelize_typescript_1.Model {
};
exports.ChargingOrder = ChargingOrder;
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => order_model_1.Order),
    (0, sequelize_typescript_1.Column)({ primaryKey: true }),
    __metadata("design:type", Number)
], ChargingOrder.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.DATE,
        defaultValue: Date.now,
        allowNull: false,
    }),
    __metadata("design:type", Date)
], ChargingOrder.prototype, "startAt", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.DATE,
        defaultValue: null,
        allowNull: true,
    }),
    __metadata("design:type", Date)
], ChargingOrder.prototype, "endAt", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.VIRTUAL,
        get() {
            if (this.startAt && this.endAt) {
                const durationMs = new Date(this.endAt).getTime() - new Date(this.startAt).getTime();
                return Math.floor(durationMs / 60000);
            }
            return null;
        }
    }),
    __metadata("design:type", Number)
], ChargingOrder.prototype, "durationMinutes", void 0);
exports.ChargingOrder = ChargingOrder = __decorate([
    sequelize_typescript_1.Table
], ChargingOrder);
//# sourceMappingURL=charging-order.model.js.map