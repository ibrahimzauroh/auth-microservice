import {
  Body,
  Controller,
  Get,
  Post,
  HttpException,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { NetworkingService } from './networking.service';

import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';

import { JwtAuthGuard } from 'common/guards/jwt-auth.guard';
import { LoginUserDto } from 'common/dto/login-user.dto';
import { RegisterUserDto } from 'common/dto/register-user.dto';

@ApiTags('Apis')
@Controller('Auth')
export class AuthController {
  constructor(private networking: NetworkingService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User registered successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async register(@Body() dto: RegisterUserDto) {
    try {
      return await this.networking.registerUser(dto)
    } catch (err) {
      throw new HttpException(
        err.message || 'Registration failed',
        HttpStatus.BAD_REQUEST,
      )
    }
  }

  @Get('users')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Fetch all registered users' })
  @ApiResponse({ status: 200, description: 'List of users retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized - Missing or invalid token' })
  async getUsers() {
    try {
      return await this.networking.getUsers()
    } catch (err) {
      throw new HttpException(
        err.message || 'Could not fetch users, please try again',
        HttpStatus.INTERNAL_SERVER_ERROR,
      )
    }
  }

  @Post('login')
  @ApiOperation({ summary: 'Logs in a user and returns access token' })
  @ApiResponse({ status: 200, description: 'User logged in successfully' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() dto: LoginUserDto) {
    try {
      return await this.networking.loginUser(dto)
    } catch (err) {
      throw new HttpException(
        err?.message || 'Login failed, please check your details and try again',
        HttpStatus.UNAUTHORIZED,
      )
    }
  }

}
