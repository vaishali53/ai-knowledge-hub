import {
    Body,
    Controller,
    Get,
    Post,
    UseGuards,
  } from '@nestjs/common';
  
  import { ApiTags } from '@nestjs/swagger';
  
  import { AuthService } from '../services/auth.service';
  
  import { SignupDto } from '../dto/signup.dto';
  import { LoginDto } from '../dto/login.dto';
  import { RefreshTokenDto } from '../dto/refresh-token.dto';
  
  import { JwtAuthGuard } from '../guards/jwt-auth.guard';
  import { CurrentUser } from '../decorators/current-user.decorator';
  
  @ApiTags('Authentication')
  @Controller('auth')
  export class AuthController {
    constructor(
      private readonly authService: AuthService,
    ) {}
  
    @Post('signup')
    signup(
      @Body() dto: SignupDto,
    ) {
      return this.authService.signup(dto);
    }
  
    @Post('login')
    login(
      @Body() dto: LoginDto,
    ) {
      return this.authService.login(dto);
    }
  
    @Post('refresh')
    refresh(
      @Body()
      dto: RefreshTokenDto,
    ) {
      return {
        message:
          'Refresh implementation next',
        refreshToken: dto.refreshToken,
      };
    }
  
    @Post('logout')
    @UseGuards(JwtAuthGuard)
    logout(
      @CurrentUser() user: any,
    ) {
      return this.authService.logout(
        user.id,
      );
    }
  
    @Get('profile')
    @UseGuards(JwtAuthGuard)
    profile(
      @CurrentUser() user: any,
    ) {
      return user;
    }
  }