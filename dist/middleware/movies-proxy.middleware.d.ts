import { NestMiddleware } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';
export declare class MoviesProxyMiddleware implements NestMiddleware {
    private proxy;
    use(req: Request, res: Response, next: NextFunction): void;
}
