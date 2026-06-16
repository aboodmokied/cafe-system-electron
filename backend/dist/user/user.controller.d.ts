import { UserService } from './user.service';
import { Request } from 'express';
export declare class UserController {
    private userService;
    constructor(userService: UserService);
    login(req: Request): Promise<import("./user.model").User>;
}
