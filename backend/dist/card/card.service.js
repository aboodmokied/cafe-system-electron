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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CardService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const card_model_1 = require("./card.model");
const supplier_billing_service_1 = require("../supplier-billing/supplier-billing.service");
const expenses_service_1 = require("../expenses/expenses.service");
const point_billing_service_1 = require("../point-billing/point-billing.service");
const revenue_service_1 = require("../revenue/revenue.service");
let CardService = class CardService {
    constructor(cardModel, supplierBillingService, pointBillingService, revenueService, expensesService) {
        this.cardModel = cardModel;
        this.supplierBillingService = supplierBillingService;
        this.pointBillingService = pointBillingService;
        this.revenueService = revenueService;
        this.expensesService = expensesService;
    }
    getCards() {
        return this.cardModel.findAll();
    }
    async createCard(createCardDto) {
        const { label } = createCardDto;
        const count = await this.cardModel.count({ where: { label } });
        if (count) {
            throw new common_1.BadRequestException([`هذا النوع من البطاقات موجود مسبقاً: ${label}`]);
        }
        return this.cardModel.create({ ...createCardDto });
    }
    async giveMeCard(cardId) {
        const card = await this.cardModel.findByPk(cardId);
        if (card) {
            if (card.qty > 0) {
                await card.update({ qty: --card.qty });
                return card;
            }
            else {
                throw new common_1.BadRequestException(['لا يوجد بطاقات في المخزون']);
            }
        }
        return null;
    }
    async returnCard(cardId) {
        const card = await this.cardModel.findByPk(cardId);
        if (card) {
            await card.update({ qty: ++card.qty });
            return card;
        }
        return null;
    }
    async addToStock(addToStockDto) {
        const card = await this.cardModel.findByPk(addToStockDto.cardId);
        if (!card) {
            throw new common_1.NotFoundException('Card Not Found');
        }
        const { cardId, paidPrice, qty, supplierId, totalPrice } = addToStockDto;
        const billing = await this.supplierBillingService.createSupplierBilling({
            cardId,
            cardsCount: qty,
            supplierId,
            totalAmount: totalPrice,
            paidAmount: paidPrice ?? 0,
            isPaid: totalPrice == paidPrice
        });
        if (paidPrice > 0) {
            await this.expensesService.addSupplierExpenses({
                type: 'SUPPLIER',
                amount: paidPrice,
                date: new Date(),
                supplierBillingId: billing.id,
                supplierId: billing.supplierId
            });
        }
        const updatedCard = await card.update({ qty: card.qty + addToStockDto.qty });
        return updatedCard;
    }
    async removeFromStock(removeFromStockDto) {
        const card = await this.cardModel.findByPk(removeFromStockDto.cardId);
        if (!card) {
            throw new common_1.NotFoundException('Card Not Found');
        }
        const { cardId, paidPrice, qty, pointId, totalPrice } = removeFromStockDto;
        if (qty > card.qty) {
            throw new common_1.BadRequestException(['عدد البطاقات في المخزون غير كافي']);
        }
        const billing = await this.pointBillingService.createPointBilling({
            cardId,
            cardsCount: qty,
            pointId,
            totalAmount: totalPrice,
            paidAmount: paidPrice ?? 0,
            isPaid: totalPrice == paidPrice
        });
        if (paidPrice > 0) {
            await this.revenueService.addPointRevenue({
                type: 'POINT',
                amount: paidPrice,
                date: new Date(),
                pointBillingId: billing.id,
                pointId: billing.pointId
            });
        }
        const updatedCard = await card.update({ qty: card.qty - removeFromStockDto.qty });
        return updatedCard;
    }
};
exports.CardService = CardService;
exports.CardService = CardService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(card_model_1.Card)),
    __metadata("design:paramtypes", [Object, supplier_billing_service_1.SupplierBillingService,
        point_billing_service_1.PointBillingService,
        revenue_service_1.RevenueService,
        expenses_service_1.ExpensesService])
], CardService);
//# sourceMappingURL=card.service.js.map