import { Controller, Get, Post, UnauthorizedException } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { LoginUserDto } from 'common/dto/login-user.dto';
import { RegisterUserDto } from 'common/dto/register-user.dto';
import { AuthenticationService } from './authentication.service';

@Controller('Auth')
export class AuthenticationController {
  constructor(private readonly auth: AuthenticationService) {}

  @MessagePattern('register_user')
  async register(@Payload() dto: RegisterUserDto) {
    return this.auth.register(dto);
  }

  @MessagePattern('get_users')
  async getUsers() {
    return this.auth.listUsers();
  }

  @MessagePattern('login_user')
  async login(@Payload() dto: LoginUserDto) {
    return this.auth.login(dto);
  }
}

