import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bodyParser: false });
  app.enableCors();
  await app.listen(process.env.PORT ?? 8000);
  console.log(`Gateway is running on port ${process.env.PORT ?? 8000}`);
}
bootstrap();
