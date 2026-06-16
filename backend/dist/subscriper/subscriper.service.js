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
exports.SubscriperService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const subscriper_model_1 = require("./subscriper.model");
const billing_model_1 = require("../billing/billing.model");
const session_model_1 = require("../session/session.model");
const sequelize_2 = require("sequelize");
let SubscriperService = class SubscriperService {
    constructor(subscriperModel, billingModel) {
        this.subscriperModel = subscriperModel;
        this.billingModel = billingModel;
    }
    async allSubscripers(page = 1, limit = 10) {
        const { data: subscripers, pagination } = await this.subscriperModel.findWithPagination(page, limit, {
            order: [['createdAt', 'DESC']]
        });
        return { subscripers, pagination };
    }
    async allSubscripersWithSearch(page = 1, limit = 10, q) {
        const { data: subscripers, pagination } = await this.subscriperModel.findWithPaginationAndSearch(page, limit, {
            order: [['createdAt', 'DESC']]
        }, q, ['username', 'phone', 'email']);
        return { subscripers, pagination };
    }
    async getSubscriperById(subscriperId) {
        return this.subscriperModel.findByPk(subscriperId);
    }
    async getSubscriperByUsername(username) {
        return this.subscriperModel.findOne({ where: { username } });
    }
    async addSubscriper(createSubscriperDto) {
        const { username, email } = createSubscriperDto;
        const countByName = await this.subscriperModel.count({ where: { username } });
        if (countByName) {
            throw new common_1.BadRequestException([`المشترك موجود بالفعل: ${username}`]);
        }
        const findByEmail = await this.subscriperModel.findOne({ where: { email } });
        if (findByEmail) {
            throw new common_1.BadRequestException([`الايميل مستخدم مسبقاً للمشترك: ${findByEmail.username}`]);
        }
        return this.subscriperModel.create({ ...createSubscriperDto });
    }
    async getSubscriperReport(subscriperId, page = 1, limit = 10) {
        const subscriper = await this.subscriperModel.findOne({
            where: { id: subscriperId },
            attributes: {
                include: [
                    [
                        (0, sequelize_2.literal)(`(
                SELECT COALESCE(SUM(totalAmount - paidAmount), 0)
                FROM billings
                WHERE billings.subscriperId = Subscriper.id AND billings.isPaid = false
            )`),
                        'subscriperTotalAmount',
                    ],
                ],
            },
            raw: false,
        });
        if (!subscriper) {
            throw new common_1.NotFoundException('subscriper not found');
        }
        const { data: billings, pagination } = await this.billingModel.findWithPagination(page, limit, {
            where: { subscriperId },
            include: [{ model: session_model_1.Session }],
            order: [['startDate', 'DESC']]
        });
        subscriper.dataValues.billings = billings;
        return {
            subscriper,
            pagination
        };
    }
};
exports.SubscriperService = SubscriperService;
exports.SubscriperService = SubscriperService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(subscriper_model_1.Subscriper)),
    __param(1, (0, sequelize_1.InjectModel)(billing_model_1.Billing)),
    __metadata("design:paramtypes", [Object, Object])
], SubscriperService);
//# sourceMappingURL=subscriper.service.js.map