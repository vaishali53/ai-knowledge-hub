import {
    Injectable,
    ConflictException,
    UnauthorizedException,
  } from '@nestjs/common';
  
  import * as bcrypt from 'bcrypt';
  
  import { JwtService } from '@nestjs/jwt';
  
  import { SignupDto } from '../dto/signup.dto';
  import { LoginDto } from '../dto/login.dto';
  
  import { UsersService } from '../../users/services/users.service';
  
  @Injectable()
  export class AuthService {
    constructor(
      private readonly usersService: UsersService,
      private readonly jwtService: JwtService,
    ) {}
  
    async signup(dto: SignupDto) {
      const existingUser =
        await this.usersService.findByEmail(
          dto.email,
        );
  
      if (existingUser) {
        throw new ConflictException(
          'Email already exists',
        );
      }
  
      const passwordHash =
        await bcrypt.hash(dto.password, 10);
  
      const user =
        await this.usersService.create({
          name: dto.name,
          email: dto.email,
          passwordHash,
        });
  
      return this.issueTokens(user);
    }
  
    async login(dto: LoginDto) {
      const user =
        await this.usersService.findByEmail(
          dto.email,
        );
  
      if (!user) {
        throw new UnauthorizedException();
      }
  
      const isValid =
        await bcrypt.compare(
          dto.password,
          user.passwordHash,
        );
  
      if (!isValid) {
        throw new UnauthorizedException(
          'Invalid credentials',
        );
      }
  
      return this.issueTokens(user);
    }
  
    async logout(userId: string) {
      await this.usersService.updateRefreshToken(
        userId,
        null,
      );
  
      return {
        message: 'Logged out',
      };
    }
  
    private async issueTokens(user: any) {
      const payload = {
        sub: user.id,
        email: user.email,
      };
  
      const accessToken =
        await this.jwtService.signAsync(
          payload,
          {
            secret: process.env.JWT_SECRET!,
            expiresIn: '15m',
          },
        );
  
      const refreshToken =
        await this.jwtService.signAsync(
          payload,
          {
            secret:
              process.env.JWT_REFRESH_SECRET!,
            expiresIn: '7d',
          },
        );
  
      const refreshTokenHash =
        await bcrypt.hash(
          refreshToken,
          10,
        );
  
      await this.usersService.updateRefreshToken(
        user.id,
        refreshTokenHash,
      );
  
      return {
        accessToken,
        refreshToken,
      };
    }
  }