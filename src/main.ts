import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'; // Додано імпорт

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Дозволяє запити з фронтенду (уникає помилок CORS)
  app.enableCors(); 

  app.useGlobalPipes(new ValidationPipe());

  // Налаштування Swagger
  const config = new DocumentBuilder()
    .setTitle('Categories and Products API')
    .setDescription('API to manage categories and products')
    .setVersion('1.0.0')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // Документація буде доступна за /api

  await app.listen(8001, '0.0.0.0');
}
bootstrap();