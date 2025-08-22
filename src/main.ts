import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // quita campos que no existan en DTO
      forbidNonWhitelisted: true, // lanza error si mandan algo raro
      transform: true, // convierte tipos (ej: string a number)
    }),
  );

  await app.listen(3000);
}
bootstrap();
