import { NestFactory } from '@nestjs/core';
import { AuthenticationModule } from './auth/authentication.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AuthenticationModule,
    {
      transport: Transport.TCP,
      options: {
        host: process.env.AUTH_HOST ,
        port: Number(process.env.AUTH_PORT),
      },
    },
  );


  await app.listen();
  console.log(`Auth: I am alive on ${process.env.AUTH_PORT}`)
}
bootstrap();
