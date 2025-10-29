import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class AppService {
 

  constructor (
    @Inject('NATS_SERVICE') private clientNats: ClientProxy
  ) {}

  async getHello(): Promise<string> {
    const resultFromMS = await lastValueFrom(this.clientNats.send('hello', {}))
    return resultFromMS ;
  }
}
