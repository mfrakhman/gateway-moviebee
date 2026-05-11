import { Injectable, NestMiddleware } from '@nestjs/common'
import { createProxyMiddleware } from 'http-proxy-middleware'
import type { Request, Response, NextFunction } from 'express'

@Injectable()
export class MoviesProxyMiddleware implements NestMiddleware {
  private proxy = createProxyMiddleware({
    target: process.env.MOVIE_SERVICE_URL ?? 'http://movie-moviebee:3000',
    changeOrigin: true,
    onError: (_err, _req, res) => {
      (res as Response).status(502).json({ message: 'Movie service unavailable' })
    },
  })

  use(req: Request, res: Response, next: NextFunction) {
    this.proxy(req, res, next)
  }
}
