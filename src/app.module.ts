import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { HealthModule } from './health/health.module.js';
import { ConfigModule } from '@nestjs/config';
import { ValidateEnv } from './config/env.schema.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: false,
      validate: ValidateEnv,
    }),
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'lock-store',
    }),
    HealthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
