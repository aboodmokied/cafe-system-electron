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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const sequelize_1 = require("@nestjs/sequelize");
const token_model_1 = require("./token.model");
const user_model_1 = require("../user/user.model");
const crypto_1 = require("crypto");
let AuthService = class AuthService {
    constructor(tokenModel, jwtService) {
        this.tokenModel = tokenModel;
        this.jwtService = jwtService;
    }
    async isValidTokenWithUser(token) {
        try {
            const signature = token?.split('.')[2];
            if (signature) {
                const tokenObj = await this.tokenModel.findOne({
                    where: { signature, revoked: false },
                    include: { model: user_model_1.User, attributes: ['id', 'name', 'email'] }
                });
                const { sub, email } = this.jwtService.decode(token);
                if (tokenObj && tokenObj.user) {
                    if (sub == tokenObj.user.id && email == tokenObj.user.email)
                        return tokenObj.user;
                }
            }
            return null;
        }
        catch (error) {
            return null;
        }
    }
    async generateJwtToken(user) {
        const payload = {
            sub: user.id,
            email: user.email,
            jti: (0, crypto_1.randomUUID)(),
        };
        const accessToken = this.jwtService.sign(payload);
        const signature = accessToken.split('.')[2];
        await this.tokenModel.create({
            signature,
            userId: user.id
        });
        const { id, name, email } = user;
        return { token: accessToken, user: { id, name, email } };
    }
    async logout(token) {
        const signature = token.split('.')[2];
        return this.tokenModel.update({ revoked: true }, { where: { signature } });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(token_model_1.Token)),
    __metadata("design:paramtypes", [Object, jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map