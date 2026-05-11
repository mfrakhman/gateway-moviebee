import { NestMiddleware } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request, Response, NextFunction } from 'express';
export declare class JwtMiddleware implements NestMiddleware {
    private config;
    constructor(config: ConfigService);
    use(req: Request, _res: Response, next: NextFunction): void;
}
