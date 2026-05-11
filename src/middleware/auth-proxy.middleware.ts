import { Injectable, NestMiddleware } from '@nestjs/common'
import { createProxyMiddleware } from 'http-proxy-middleware'
import type { Request, Response, NextFunction } from 'express'

@Injectable()
export class AuthProxyMiddleware implements NestMiddleware {
  private proxy = createProxyMiddleware({
    target: process.env.AUTH_SERVICE_URL ?? 'http://auth-moviebee:3000',
    changeOrigin: true,
    onError: (_err, _req, res) => {
      (res as Response).status(502).json({ message: 'Auth service unavailable' })
    },
  })

  use(req: Request, res: Response, next: NextFunction) {
    this.proxy(req, res, next)
  }
}
