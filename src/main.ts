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
    .setDescription('API to manage categories and products with Keycloak Auth')
    .setVersion('1.0.0')
    // Додаємо опис OAuth2 схеми
    .addOAuth2(
      {
        type: 'oauth2',
        description: 'Keycloak Authorization Flows',
        flows: {
          // 1. Authorization Code Flow
          authorizationCode: {
            authorizationUrl: 'http://localhost:8081/realms/Alexandra/protocol/openid-connect/auth',
            tokenUrl: 'http://localhost:8081/realms/Alexandra/protocol/openid-connect/token',
            scopes: { openid: 'Access to openid' },
          },
          // 2. Client Credentials Flow
          clientCredentials: {
            tokenUrl: 'http://localhost:8081/realms/Alexandra/protocol/openid-connect/token',
            scopes: { openid: 'Access to openid' },
          },
          // 3. Password Flow (Resource Owner Password Credentials)
          password: {
            tokenUrl: 'http://localhost:8081/realms/Alexandra/protocol/openid-connect/token',
            scopes: { openid: 'Access to openid' },
          },
          // 4. Implicit Flow
          implicit: {
            authorizationUrl: 'http://localhost:8081/realms/Alexandra/protocol/openid-connect/auth',
            scopes: { openid: 'Access to openid' },
          },
        },
      },
      'keycloak-auth', // Це ім'я ми будемо використовувати в контролерах
    )
    .build();
  
  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document, {
  swaggerOptions: {
    oauth2RedirectUrl: 'http://localhost:8001/api/oauth2-redirect.html',
    persistAuthorization: true,
  },
});


  await app.listen(8001, '0.0.0.0');
}
bootstrap();