import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ConfigModule } from '@nestjs/config';
import { BoatModule } from './boats/boat.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env.local', // only for simplicity
      isGlobal: true,
    }),
    UsersModule,
    AuthModule,
    BoatModule,
  ],
})
export class AppModule {}
