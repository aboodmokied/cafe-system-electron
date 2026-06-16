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
exports.AutoUserSeeder = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const sequelize_1 = require("@nestjs/sequelize");
const user_model_1 = require("../user/user.model");
const bcrypt = require("bcryptjs");
let AutoUserSeeder = class AutoUserSeeder {
    constructor(config, userModel) {
        this.config = config;
        this.userModel = userModel;
    }
    async onApplicationBootstrap() {
        const email = this.config.get('SEED_ADMIN_EMAIL') || 'abood@gmail.com';
        const password = this.config.get('SEED_ADMIN_PASSWORD') || '123456789';
        const name = this.config.get('SEED_ADMIN_NAME') || 'abood';
        if (!email || !password || !name) {
            console.log('⏩ معلومات المستخدم من .env غير مكتملة. تم تخطي seeding.');
            return;
        }
        const existingUser = await this.userModel.findOne({ where: { email } });
        if (existingUser) {
            console.log('✅ المستخدم موجود مسبقًا. تم تخطي seeding.');
            return;
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await this.userModel.create({
            name,
            email,
            password: hashedPassword,
            role: 'ADMIN',
        });
        console.log('🌱 تم إنشاء مستخدم المدير بنجاح عند بدء التطبيق.');
    }
};
exports.AutoUserSeeder = AutoUserSeeder;
exports.AutoUserSeeder = AutoUserSeeder = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, sequelize_1.InjectModel)(user_model_1.User)),
    __metadata("design:paramtypes", [config_1.ConfigService, Object])
], AutoUserSeeder);
//# sourceMappingURL=auto-user.seeder.js.map