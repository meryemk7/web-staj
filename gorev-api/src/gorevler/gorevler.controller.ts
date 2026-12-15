import { Controller, Get, Param, ParseIntPipe, Post, Body, Patch, Delete, UseGuards } from '@nestjs/common';
import { GorevlerService } from './gorevler.service';
import { GorevOlusturDTO, GorevGuncelleDTO } from './gorev.dto';
import { ApiKeyGuard } from '../auth/api-key.guard';

@Controller('gorevler')
export class GorevlerController {
  constructor(private readonly gorevlerService: GorevlerService) {}

    @Get() async hepsiniGetir() {
        return await this.gorevlerService.hepsiniGetir();
    }

    @Get(':id')
    async birGetir(@Param('id', ParseIntPipe) id: number) {
        return await this.gorevlerService.birGetir(id);
    }

    @Post()
    @UseGuards(ApiKeyGuard)
    async olustur(@Body() veri: GorevOlusturDTO) {
        return await this.gorevlerService.olustur(veri);
    }

    @Patch(':id')
    @UseGuards(ApiKeyGuard)
    async guncelle(
    @Param('id', ParseIntPipe) id: number,
    @Body() veri: GorevGuncelleDTO,
    ) {
        return await this.gorevlerService.guncelle(id, veri);
    }

    @Delete(':id')
    @UseGuards(ApiKeyGuard)
    async sil(@Param('id', ParseIntPipe) id: number) {
        return await this.gorevlerService.sil(id);
    }
}