"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPaginationOptions = void 0;
const getPaginationOptions = (page, limit) => {
    const offset = (page - 1) * limit;
    return {
        limit,
        offset
    };
};
exports.getPaginationOptions = getPaginationOptions;
//# sourceMappingURL=pagination-options.js.map