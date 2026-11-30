import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  async getHello(): Promise<string> {
    const nbUsers = await this.prisma.user.count();
    return `Hello World! Il y a ${nbUsers} utilisateur(s) dans la base.`;
  }
}
