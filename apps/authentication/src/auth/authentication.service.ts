import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt';

import { UsersRepository } from '../users/users.repository';
import { LoginUserDto } from 'common/dto/login-user.dto';
import { RegisterUserDto } from 'common/dto/register-user.dto';

@Injectable()
export class AuthenticationService {
  constructor( 
    private usersRepo: UsersRepository, 
    private jwt: JwtService,
  ) {}
  
  async register(dto: RegisterUserDto) {
    // check if user exists
    const exists = await this.usersRepo.findByEmail(dto.email);
    if (exists) throw new UnauthorizedException('Email already in use')
  
    // user doesn't exists, now let's confirm the password
    const password = await bcrypt.hash(dto.password, 10)
    const user = await this.usersRepo.create({ name: dto.name, email: dto.email, password })
    return { 
      id: user._id, 
      name: user.name, 
      email: user.email 
    }
  }

  async listUsers() {
    // let's get users
    const users = await this.usersRepo.findAll();
    return users.map(u => ({ id: u._id, name: u.name, email: u.email }))
  }

  async login(dto: LoginUserDto) {
    // check if user exists
    const user = await this.usersRepo.findByEmail(dto.email)
    if (!user) throw new UnauthorizedException('Invalid credentials')
    // user exists, now let's confirm the password
    const valid = await bcrypt.compare(dto.password, user.password)
    if (!valid) throw new UnauthorizedException('Invalid credentials')

    // password is confirmed, let's generate token
    const payload = { sub: user._id, email: user.email }
    const token = await this.jwt.signAsync(payload)
    // all good, now let's return
    return {
      access_token: token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email 
      }
    }
  }

}
