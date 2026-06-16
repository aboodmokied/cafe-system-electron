import { User } from './user.model';
export declare class UserService {
    private userModel;
    constructor(userModel: typeof User);
    validateUser(email: string, password: string): Promise<User | null>;
    registerUser({ name, email, password }: {
        name: string;
        email: string;
        password: string;
    }): Promise<User>;
}
