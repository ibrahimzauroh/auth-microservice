import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { LoginUserDto } from 'common/dto/login-user.dto';
import { RegisterUserDto } from 'common/dto/register-user.dto';
import { lastValueFrom } from 'rxjs';


@Injectable()
export class NetworkingService {
  constructor(@Inject('AUTH_SERVICE') private client: ClientProxy) {}

  async registerUser(dto: RegisterUserDto) {
    return lastValueFrom(this.client.send('register_user', dto));
  }

  async getUsers() {
    return lastValueFrom(this.client.send('get_users', {}));
  }

  async loginUser(dto: LoginUserDto) {
    return lastValueFrom(this.client.send('login_user', dto));
  }

}
