import { Request, Response } from 'express';
import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(req: Request): Promise<{
        token: string;
        user: {
            id: any;
            name: string;
            email: string;
        };
    }>;
    logout(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    me(req: Request): {
        user: Express.User | undefined;
    };
}
