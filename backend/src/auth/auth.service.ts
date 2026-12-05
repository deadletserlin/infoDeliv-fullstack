import {
    ConflictException,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  import { JwtService } from '@nestjs/jwt';
  import { PrismaService } from '../prisma/prisma.service';
  import { RegisterDto } from './dto/register.dto';
  import { LoginDto } from './dto/login.dto';
  import * as bcrypt from 'bcrypt';
  
  @Injectable()
  export class AuthService {
    constructor(
      private readonly prisma: PrismaService,
      private readonly jwtService: JwtService,
    ) {}
  
    async register(registerDto: RegisterDto) {
      const existingUser = await this.prisma.user.findUnique({
        where: { email: registerDto.email },
      });
  
      if (existingUser) {
        throw new ConflictException('Email sudah terdaftar');
      }
  
      const hashedPassword = await bcrypt.hash(registerDto.password, 10);
  
      const user = await this.prisma.user.create({
        data: {
          nama: registerDto.nama,
          email: registerDto.email,
          password: hashedPassword,
        },
      });
  
      return {
        message: 'Registrasi berhasil',
        user: {
          id: user.id,
          nama: user.nama,
          email: user.email,
        },
      };
    }
  
    async login(loginDto: LoginDto) {
      const user = await this.prisma.user.findUnique({
        where: { email: loginDto.email },
      });
  
      if (!user) {
        throw new UnauthorizedException('Email atau password salah');
      }
  
      const passwordValid = await bcrypt.compare(
        loginDto.password,
        user.password,
      );
  
      if (!passwordValid) {
        throw new UnauthorizedException('Email atau password salah');
      }
  
      const payload = {
        sub: user.id,
        email: user.email,
      };
  
      const accessToken = await this.jwtService.signAsync(payload);
  
      return {
        message: 'Login berhasil',
        accessToken,
      };
    }
  }