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
exports.SalesPointController = void 0;
const common_1 = require("@nestjs/common");
const sales_point_service_1 = require("./sales-point.service");
const sales_point_dto_1 = require("./sales-point.dto");
let SalesPointController = class SalesPointController {
    constructor(salesPointService) {
        this.salesPointService = salesPointService;
    }
    async getSalesPoints(res, page, limit, q) {
        const pageNumber = parseInt(page || "1");
        const limitNumber = parseInt(limit || "10");
        if (q && q.length) {
            const { salesPoints, pagination } = await this.salesPointService.getSalesPointsWithSearch(pageNumber, limitNumber, q);
            return res.send({ salesPoints, pagination });
        }
        else {
            const { salesPoints, pagination } = await this.salesPointService.getSalesPoints(pageNumber, limitNumber);
            return res.send({ salesPoints, pagination });
        }
    }
    async getSalesPointReport(res, id, page, limit) {
        const pageNumber = parseInt(page || "1");
        const limitNumber = parseInt(limit || "10");
        const { salesPoint, pagination } = await this.salesPointService.getSalesPointReport(id, pageNumber, limitNumber);
        return res.send({ salesPoint, pagination });
    }
    async addSalesPoint(res, createSalesPointDto) {
        const salesPoint = await this.salesPointService.createSalesPoint(createSalesPointDto);
        return res.status(201).send({ salesPoint });
    }
};
exports.SalesPointController = SalesPointController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __param(3, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String]),
    __metadata("design:returntype", Promise)
], SalesPointController.prototype, "getSalesPoints", null);
__decorate([
    (0, common_1.Get)(':id/report'),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Number, String, String]),
    __metadata("design:returntype", Promise)
], SalesPointController.prototype, "getSalesPointReport", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, sales_point_dto_1.CreateSalesPointDto]),
    __metadata("design:returntype", Promise)
], SalesPointController.prototype, "addSalesPoint", null);
exports.SalesPointController = SalesPointController = __decorate([
    (0, common_1.Controller)('sales-point'),
    __metadata("design:paramtypes", [sales_point_service_1.SalesPointService])
], SalesPointController);
//# sourceMappingURL=sales-point.controller.js.map