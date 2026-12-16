import { GorevOlusturDTO, GorevGuncelleDTO } from './gorev.dto';
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const EN_BUYUK_ID = 2147483647;

@Injectable()
export class GorevlerService {
  constructor(private readonly prisma: PrismaService) {}

  async hepsiniGetir() {
    return await this.prisma.task.findMany({ orderBy: [{ createdAt: 'asc' }, { id: 'asc' }] });
  }

  async birGetir(id: number) {
    if(id< 1 || id> EN_BUYUK_ID) {
      throw new NotFoundException('Görev bulunamadı');
    }
    const gorev = await this.prisma.task.findUnique({ where :{ id } });

    if (!gorev) {
        throw new NotFoundException('Görev bulunamadı');
    }
    return gorev;
  }

  async olustur(veri: GorevOlusturDTO) {
    return await this.prisma.task.create({
      data: {
        title: veri.title, 
        status: veri.status,
      },
    });
  }

  async guncelle(id: number, veri: GorevGuncelleDTO) {
    if (veri.title===undefined && veri.status===undefined) {
      throw new BadRequestException("Güncellenecek en az bir alan gönderilmeli.")
    }
    await this.birGetir(id);
    return await this.prisma.task.update({
      where: { id },
      data: {
        title: veri.title, status: veri.status,
      }
    });
  }

  async sil(id: number) {
    await this.birGetir(id);
    return await this.prisma.task.delete({
      where: { id }
    })
  }
}