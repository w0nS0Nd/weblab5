import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  KeycloakConnectModule,
  AuthGuard,
  ResourceGuard,
  RoleGuard,
} from 'nest-keycloak-connect';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    KeycloakConnectModule.registerAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        authServerUrl: cfg.get<string>('KC_AUTH_SERVER_URL') || 'http://localhost:8080',
        realm: cfg.get<string>('KC_REALM') || 'Demo-Realm',
        clientId: cfg.get<string>('KC_CLIENT_ID') || 'products-app',
        secret: cfg.get<string>('KC_SECRET') || 'CHANGE_ME',
      }),
    }),
    ProductsModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_GUARD, useClass: ResourceGuard },
    { provide: APP_GUARD, useClass: RoleGuard },
  ],
})
export class AppModule {}
