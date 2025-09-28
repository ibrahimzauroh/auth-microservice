import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configs from '../../../config/apps.config';
import { AuthModule } from './auth/auth.module';
import { HealthModule } from 'common/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [configs],
    }),
    AuthModule,
    HealthModule
  ],
})
export class AppModule {}
