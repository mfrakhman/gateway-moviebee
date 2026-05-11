import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import * as jwt from 'jsonwebtoken'
import type { Request, Response, NextFunction } from 'express'

@Injectable()
export class JwtMiddleware implements NestMiddleware {
  constructor(private config: ConfigService) {}

  use(req: Request, _res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization']
    if (!authHeader) throw new UnauthorizedException('Authorization header missing')

    const token = authHeader.split(' ')[1]
    if (!token) throw new UnauthorizedException('Token missing')

    try {
      const payload = jwt.verify(
        token,
        this.config.getOrThrow<string>('JWT_SECRET'),
      ) as Record<string, any>

      // Forward verified identity downstream so services know who made the request
      req.headers['x-user-id'] = payload.sub
      req.headers['x-user-email'] = payload.email
      next()
    } catch {
      throw new UnauthorizedException('Invalid or expired token')
    }
  }
}
