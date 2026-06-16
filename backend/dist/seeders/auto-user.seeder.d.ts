import { OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { User } from '../user/user.model';
export declare class AutoUserSeeder implements OnApplicationBootstrap {
    private readonly config;
    private readonly userModel;
    constructor(config: ConfigService, userModel: typeof User);
    onApplicationBootstrap(): Promise<void>;
}
