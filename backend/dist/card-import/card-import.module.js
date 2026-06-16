"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CardImportModule = void 0;
const common_1 = require("@nestjs/common");
const card_import_service_1 = require("./card-import.service");
const card_import_controller_1 = require("./card-import.controller");
const auth_module_1 = require("../auth/auth.module");
const sequelize_1 = require("@nestjs/sequelize");
const card_import_model_1 = require("./card-import.model");
let CardImportModule = class CardImportModule {
};
exports.CardImportModule = CardImportModule;
exports.CardImportModule = CardImportModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, sequelize_1.SequelizeModule.forFeature([card_import_model_1.CardImport])],
        providers: [card_import_service_1.CardImportService],
        controllers: [card_import_controller_1.CardImportController],
        exports: [card_import_service_1.CardImportService]
    })
], CardImportModule);
//# sourceMappingURL=card-import.module.js.map