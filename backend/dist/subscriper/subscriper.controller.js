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
exports.SubscriperController = void 0;
const common_1 = require("@nestjs/common");
const subscriper_service_1 = require("./subscriper.service");
const subscriper_dto_1 = require("./subscriper.dto");
let SubscriperController = class SubscriperController {
    constructor(subscriperService) {
        this.subscriperService = subscriperService;
    }
    async getSubscripers(res, page, limit, q) {
        const pageNumber = parseInt(page || "1");
        const limitNumber = parseInt(limit || "10");
        if (q && q.length) {
            const { subscripers, pagination } = await this.subscriperService.allSubscripersWithSearch(pageNumber, limitNumber, q);
            return res.send({ subscripers, pagination });
        }
        else {
            const { subscripers, pagination } = await this.subscriperService.allSubscripers(pageNumber, limitNumber);
            return res.send({ subscripers, pagination });
        }
    }
    async getSubscriperReport(res, id, page, limit) {
        const pageNumber = parseInt(page || "1");
        const limitNumber = parseInt(limit || "10");
        const { subscriper, pagination } = await this.subscriperService.getSubscriperReport(id, pageNumber, limitNumber);
        return res.send({ subscriper, pagination });
    }
    async getSubscriper(res, { username }) {
        const subscriper = await this.subscriperService.getSubscriperByUsername(username);
        if (!subscriper) {
            throw new common_1.BadRequestException(['المشترك غير موجود']);
        }
        return res.send({ subscriper });
    }
    async createSubscriper(res, createSubscriperDto) {
        const subscriber = await this.subscriperService.addSubscriper(createSubscriperDto);
        return res.status(201).send({ subscriber });
    }
};
exports.SubscriperController = SubscriperController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __param(3, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", Promise)
], SubscriperController.prototype, "getSubscripers", null);
__decorate([
    (0, common_1.Get)(':id/report'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, String, String]),
    __metadata("design:returntype", Promise)
], SubscriperController.prototype, "getSubscriperReport", null);
__decorate([
    (0, common_1.Get)(':username'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], SubscriperController.prototype, "getSubscriper", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, subscriper_dto_1.CreateSubscriperDto]),
    __metadata("design:returntype", Promise)
], SubscriperController.prototype, "createSubscriper", null);
exports.SubscriperController = SubscriperController = __decorate([
    (0, common_1.Controller)('subscriper'),
    __metadata("design:paramtypes", [subscriper_service_1.SubscriperService])
], SubscriperController);
//# sourceMappingURL=subscriper.controller.js.map