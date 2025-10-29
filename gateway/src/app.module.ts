import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import {ClientsModule, Transport} from '@nestjs/microservices'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    })
,
    ClientsModule.register([
      {
        name: 'NATS_SERVICE',
        transport: Transport.NATS,
      options: {
      servers: [`nats://${process.env.NATS_DNS}:${process.env.NATS_PORT}`],
        }
      },
    ]),],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
