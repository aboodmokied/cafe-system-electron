import { SessionService } from './session.service';
import { CloseSessionDto, CreateSessionDto } from './session.dto';
import { Response } from 'express';
export declare class SessionController {
    private sessionService;
    constructor(sessionService: SessionService);
    getSessions(res: Response, page: string, limit: string, status: string): Promise<Response<any, Record<string, any>>>;
    startSession(res: Response, createSessionDto: CreateSessionDto): Promise<Response<any, Record<string, any>>>;
    closeSession(res: Response, closeSessionDto: CloseSessionDto): Promise<Response<any, Record<string, any>>>;
}
