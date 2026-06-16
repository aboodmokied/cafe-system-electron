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
exports.CardImport = void 0;
const sequelize_typescript_1 = require("sequelize-typescript");
const card_model_1 = require("../card/card.model");
const supplier_model_1 = require("../supplier/supplier.model");
let CardImport = class CardImport extends sequelize_typescript_1.Model {
};
exports.CardImport = CardImport;
__decorate([
    (0, sequelize_typescript_1.Column)({ primaryKey: true, autoIncrement: true, type: sequelize_typescript_1.DataType.INTEGER }),
    __metadata("design:type", Number)
], CardImport.prototype, "id", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => card_model_1.Card),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.INTEGER),
    __metadata("design:type", Number)
], CardImport.prototype, "cardId", void 0);
__decorate([
    (0, sequelize_typescript_1.ForeignKey)(() => supplier_model_1.Supplier),
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.INTEGER),
    __metadata("design:type", Number)
], CardImport.prototype, "supplierId", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.INTEGER),
    __metadata("design:type", Number)
], CardImport.prototype, "qty", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.DOUBLE),
    __metadata("design:type", Number)
], CardImport.prototype, "totalPrice", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)(sequelize_typescript_1.DataType.DOUBLE),
    __metadata("design:type", Number)
], CardImport.prototype, "paidPrice", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => card_model_1.Card),
    __metadata("design:type", card_model_1.Card)
], CardImport.prototype, "card", void 0);
__decorate([
    (0, sequelize_typescript_1.BelongsTo)(() => supplier_model_1.Supplier),
    __metadata("design:type", supplier_model_1.Supplier)
], CardImport.prototype, "supplier", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.INTEGER,
        allowNull: false
    }),
    __metadata("design:type", Number)
], CardImport.prototype, "qtyBeforeImport", void 0);
__decorate([
    (0, sequelize_typescript_1.Column)({
        type: sequelize_typescript_1.DataType.VIRTUAL,
        get() {
            const before = this._qtyBeforeImport ?? 0;
            return before + this.qty;
        },
    }),
    __metadata("design:type", Number)
], CardImport.prototype, "qtyAfterImport", void 0);
exports.CardImport = CardImport = __decorate([
    (0, sequelize_typescript_1.Table)({
        tableName: 'card_imports',
        timestamps: true,
        createdAt: 'importedAt',
        updatedAt: false,
    })
], CardImport);
//# sourceMappingURL=card-import.model.js.map