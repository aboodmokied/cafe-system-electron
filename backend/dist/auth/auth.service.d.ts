import { JwtService } from '@nestjs/jwt';
import { Token } from './token.model';
import { User } from 'src/user/user.model';
export declare class AuthService {
    private tokenModel;
    private jwtService;
    constructor(tokenModel: typeof Token, jwtService: JwtService);
    isValidTokenWithUser(token: string): Promise<User | null>;
    generateJwtToken(user: User): Promise<{
        token: string;
        user: {
            id: any;
            name: string;
            email: string;
        };
    }>;
    logout(token: string): Promise<[affectedCount: number]>;
}
