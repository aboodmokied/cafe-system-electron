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
exports.CardController = void 0;
const common_1 = require("@nestjs/common");
const card_service_1 = require("./card.service");
const card_dto_1 = require("./card.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let CardController = class CardController {
    constructor(cardService) {
        this.cardService = cardService;
    }
    async getCards(res) {
        const cards = await this.cardService.getCards();
        return res.send({ cards });
    }
    async addCard(res, createCardDto) {
        const card = await this.cardService.createCard(createCardDto);
        return res.status(201).send({ card });
    }
    async addToStock(res, addToStockDto) {
        const card = await this.cardService.addToStock(addToStockDto);
        return res.send({ card });
    }
    async removeFromStock(res, removeFromStockDto) {
        const card = await this.cardService.removeFromStock(removeFromStockDto);
        return res.send({ card });
    }
};
exports.CardController = CardController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CardController.prototype, "getCards", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, card_dto_1.CreateCardDto]),
    __metadata("design:returntype", Promise)
], CardController.prototype, "addCard", null);
__decorate([
    (0, common_1.Patch)('add'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, card_dto_1.AddToStockDto]),
    __metadata("design:returntype", Promise)
], CardController.prototype, "addToStock", null);
__decorate([
    (0, common_1.Patch)('remove'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, card_dto_1.RemoveFromStockDto]),
    __metadata("design:returntype", Promise)
], CardController.prototype, "removeFromStock", null);
exports.CardController = CardController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('card'),
    __metadata("design:paramtypes", [card_service_1.CardService])
], CardController);
//# sourceMappingURL=card.controller.js.map