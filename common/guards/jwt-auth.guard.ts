import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest()

    const authHeader = request.headers?.authorization
    if (!authHeader) throw new UnauthorizedException('Missing authorization header')

    const [, token] = authHeader.split(' ')
    if (!token) throw new UnauthorizedException('Missing bearer token')

    try {
      const payload = this.jwt.verify(token);
      request.user = payload
      return true
    } catch (err) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
