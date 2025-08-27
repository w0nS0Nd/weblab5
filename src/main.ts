import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

  const KC_URL = process.env.KC_AUTH_SERVER_URL || 'http://localhost:8080';
  const REALM = process.env.KC_REALM || 'Demo-Realm';
  const CLIENT_ID = process.env.KC_CLIENT_ID || 'products-app';
  const SWAGGER_PATH = process.env.SWAGGER_PATH || 'docs';

  const config = new DocumentBuilder()
    .setTitle('Products API')
    .setDescription('Keycloak-protected Products API (viewer/writer roles)')
    .setVersion('1.0.0')
    .addOAuth2({
      type: 'oauth2',
      flows: {
        authorizationCode: {
          authorizationUrl: `${KC_URL}/realms/${REALM}/protocol/openid-connect/auth`,
          tokenUrl: `${KC_URL}/realms/${REALM}/protocol/openid-connect/token`,
          scopes: { openid: 'OpenID', profile: 'Profile', email: 'Email' },
        },
        clientCredentials: {
          tokenUrl: `${KC_URL}/realms/${REALM}/protocol/openid-connect/token`,
          scopes: {},
        },
      },
    })
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(SWAGGER_PATH, app, document, {
    swaggerOptions: {
      oauth2RedirectUrl:
        process.env.SWAGGER_REDIRECT_URL ||
        `http://localhost:${process.env.PORT ?? 3000}/${SWAGGER_PATH}/oauth2-redirect.html`,
      oauth: {
        clientId: CLIENT_ID,
        clientSecret: process.env.KC_SECRET,
        usePkceWithAuthorizationCodeGrant: true,
      },
    },
  });

  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3000);
  console.log(`API: http://localhost:${process.env.PORT ?? 3000}`);
  console.log(`Swagger: http://localhost:${process.env.PORT ?? 3000}/${SWAGGER_PATH}`);
}
bootstrap();
