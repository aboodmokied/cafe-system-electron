"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomModel = void 0;
const sequelize_1 = require("sequelize");
const sequelize_typescript_1 = require("sequelize-typescript");
class CustomModel extends sequelize_typescript_1.Model {
    static async findWithPagination(page, limit, otherOptions = {}) {
        const offset = (page - 1) * limit;
        const data = await this.findAll({
            limit,
            offset,
            ...otherOptions
        });
        const { where } = otherOptions;
        const count = await this.count({
            where
        });
        const totalPages = Math.ceil(count / limit);
        return {
            data,
            pagination: {
                page,
                limit,
                totalPages,
            },
        };
    }
    static async findWithPaginationAndSearch(page, limit, otherOptions = {}, q, whiteList) {
        const offset = (page - 1) * limit;
        const searchOptions = {
            [sequelize_1.Op.or]: whiteList.map(column => ({
                [column]: { [sequelize_1.Op.like]: `%${q}%` }
            }))
        };
        const { where, ...options } = otherOptions;
        const whereOptions = {
            ...where,
            ...searchOptions
        };
        const data = await this.findAll({
            where: whereOptions,
            limit,
            offset,
            ...options,
        });
        const count = await this.count({
            where: whereOptions
        });
        const totalPages = Math.ceil(count / limit);
        return {
            data,
            pagination: {
                page,
                limit,
                totalPages,
            },
        };
    }
}
exports.CustomModel = CustomModel;
;
//# sourceMappingURL=custom-model.js.map