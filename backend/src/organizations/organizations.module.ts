import { Module } from '@nestjs/common';

import { PrismaModule } from '../prisma/prisma.module';

import { OrganizationsController } from './organizations.controller';
import { OrganizationsService } from './organizations.service';

import { OrganizationRepository } from './repositories/organization.repository';

@Module({
  imports: [
    PrismaModule,
  ],

  controllers: [
    OrganizationsController,
  ],

  providers: [
    OrganizationsService,
    OrganizationRepository,
  ],

  exports: [
    OrganizationsService,
  ],
})
export class OrganizationsModule {}