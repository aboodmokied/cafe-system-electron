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
exports.ExistsInDbConstraint = void 0;
exports.ExistsInDb = ExistsInDb;
const class_validator_1 = require("class-validator");
const common_1 = require("@nestjs/common");
const sequelize_typescript_1 = require("sequelize-typescript");
let ExistsInDbConstraint = class ExistsInDbConstraint {
    constructor(sequelize) {
        this.sequelize = sequelize;
    }
    async validate(value, args) {
        const [modelClass, column = 'id'] = args.constraints;
        const result = await modelClass.findOne({ where: { [column]: value } });
        return !!result;
    }
    defaultMessage(args) {
        const [modelClass, column = 'id'] = args.constraints;
        return `${column} does not exist`;
    }
};
exports.ExistsInDbConstraint = ExistsInDbConstraint;
exports.ExistsInDbConstraint = ExistsInDbConstraint = __decorate([
    (0, class_validator_1.ValidatorConstraint)({ async: true }),
    (0, common_1.Injectable)({ scope: common_1.Scope.REQUEST }),
    __param(0, (0, common_1.Inject)(sequelize_typescript_1.Sequelize)),
    __metadata("design:paramtypes", [sequelize_typescript_1.Sequelize])
], ExistsInDbConstraint);
function ExistsInDb(modelClass, column, validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            target: object.constructor,
            propertyName,
            options: validationOptions,
            constraints: [modelClass, column],
            validator: ExistsInDbConstraint,
        });
    };
}
//# sourceMappingURL=exists-in-db.validator.js.map