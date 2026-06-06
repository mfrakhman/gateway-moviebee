import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { JwtMiddleware } from './middleware/jwt.middleware'
import { AuthProxyMiddleware } from './middleware/auth-proxy.middleware'
import { MoviesProxyMiddleware } from './middleware/movies-proxy.middleware'
import { AppController } from './app.controller'
import { AppService } from './app.service'

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // Public — no auth required
    consumer
      .apply(AuthProxyMiddleware)
      .forRoutes({ path: 'api/auth/*path', method: RequestMethod.ALL })

    // Protected — JWT verified before forwarding
    consumer
      .apply(JwtMiddleware, MoviesProxyMiddleware)
      .forRoutes({ path: 'api/movies/*path', method: RequestMethod.ALL })
  }
}
