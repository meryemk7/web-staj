import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GorevlerService {
  constructor(private readonly prisma: PrismaService) {}

  async hepsiniGetir() {
    return await this.prisma.task.findMany();
  }

  async birGetir(id: number) {
    const gorev = await this.prisma.task.findUnique({ where :{ id } });

    if (!gorev) {
        throw new NotFoundException('Görev bulunamadı');
    }
    return gorev;
  }
}