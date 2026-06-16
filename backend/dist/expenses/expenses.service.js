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
exports.ExpensesService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const expenses_model_1 = require("./expenses.model");
const supplier_expenses_model_1 = require("./supplier-expenses.model");
const sequelize_2 = require("sequelize");
const sequelize_3 = require("sequelize");
let ExpensesService = class ExpensesService {
    constructor(expensesModel, supplierExpensesModel) {
        this.expensesModel = expensesModel;
        this.supplierExpensesModel = supplierExpensesModel;
    }
    async addSupplierExpenses(addExpenses) {
        const { amount, supplierBillingId, supplierId, type, date } = addExpenses;
        const expenses = await this.expensesModel.create({
            type,
            amount,
            date,
            userId: supplierId
        });
        const supplierExpenses = await this.supplierExpensesModel.create({
            id: expenses.id,
            supplierId,
            supplierBillingId
        });
        expenses.supplierExpenses = supplierExpenses;
        return expenses;
    }
    ;
    async getExpensesByDate(options) {
        const { startDate, endDate } = options;
        const limit = options.limit || 10;
        const page = options.page || 1;
        const whereClause = {};
        if (startDate && endDate) {
            whereClause.date = {
                [sequelize_2.Op.between]: [startDate, endDate],
            };
        }
        else if (startDate) {
            whereClause.date = {
                [sequelize_2.Op.gte]: startDate,
            };
        }
        else if (endDate) {
            whereClause.date = {
                [sequelize_2.Op.lte]: endDate,
            };
        }
        const { data: expenses, pagination } = await this.expensesModel.findWithPagination(page, limit, {
            where: whereClause,
            include: [
                { model: supplier_expenses_model_1.SupplierExpenses, required: false },
            ],
            order: [['date', 'DESC']],
        });
        const totalAmountResult = await this.expensesModel.findOne({
            attributes: [[sequelize_3.default.fn("SUM", sequelize_3.default.col("amount")), "totalAmount"]],
            where: whereClause,
            raw: true,
        });
        const totalAmount = Number(totalAmountResult?.totalAmount || 0);
        return {
            expenses,
            totalAmount,
            pagination
        };
    }
};
exports.ExpensesService = ExpensesService;
exports.ExpensesService = ExpensesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(expenses_model_1.Expenses)),
    __param(1, (0, sequelize_1.InjectModel)(supplier_expenses_model_1.SupplierExpenses)),
    __metadata("design:paramtypes", [Object, Object])
], ExpensesService);
//# sourceMappingURL=expenses.service.js.map