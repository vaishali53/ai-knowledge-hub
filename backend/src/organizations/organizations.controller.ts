import {
    Body,
    Controller,
    Get,
    Post,
    UseGuards,
  } from '@nestjs/common';
  
  import { ApiTags } from '@nestjs/swagger';
  
  import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
  import { CurrentUser } from '../auth/decorators/current-user.decorator';
  
  import { Roles } from '../common/decorators/roles.decorator';
  import { RolesGuard } from '../common/guards/roles.guard';
  
  import { OrganizationsService } from './organizations.service';
  import { CreateOrganizationDto } from './dto/create-organization.dto';
  
  @ApiTags('Organizations')
  @Controller('organizations')
  export class OrganizationsController {
    constructor(
      private readonly organizationsService:
        OrganizationsService,
    ) {}
  
    @Post()
    @UseGuards(JwtAuthGuard)
    create(
      @Body()
      dto: CreateOrganizationDto,
  
      @CurrentUser()
      user: any,
    ) {
      return this.organizationsService.create(
        dto,
        user.id,
      );
    }
  
    @Get('admin-only')
    @UseGuards(
      JwtAuthGuard,
      RolesGuard,
    )
    @Roles('ADMIN')
    adminOnly() {
      return {
        message: 'Admin Access Granted',
      };
    }
  }