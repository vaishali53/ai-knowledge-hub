import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class OrganizationRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  create(data: any) {
    return this.prisma.organization.create({
      data,
    });
  }

  findById(id: string) {
    return this.prisma.organization.findUnique({
      where: { id },
    });
  }

  findMembers(orgId: string) {
    return this.prisma.organizationMember.findMany({
      where: {
        organizationId: orgId,
      },
      include: {
        user: true,
      },
    });
  }
}