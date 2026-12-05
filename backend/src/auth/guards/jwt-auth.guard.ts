import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  import { JwtService } from '@nestjs/jwt';
  
  @Injectable()
  export class JwtAuthGuard implements CanActivate {
    constructor(private readonly jwtService: JwtService) {}
  
    async canActivate(context: ExecutionContext): Promise<boolean> {
      const request = context.switchToHttp().getRequest();
      const authorization = request.headers.authorization;
  
      if (!authorization || !authorization.startsWith('Bearer ')) {
        throw new UnauthorizedException('Token tidak ditemukan');
      }
  
      const token = authorization.split(' ')[1];
  
      try {
        request.user = await this.jwtService.verifyAsync(token);
        return true;
      } catch {
        throw new UnauthorizedException('Token tidak valid atau kedaluwarsa');
      }
    }
  }