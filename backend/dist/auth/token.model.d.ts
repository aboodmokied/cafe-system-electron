import { Model } from 'sequelize-typescript';
import { User } from 'src/user/user.model';
export declare class Token extends Model {
    signature: string;
    revoked: boolean;
    userId: boolean;
    user: User;
}
