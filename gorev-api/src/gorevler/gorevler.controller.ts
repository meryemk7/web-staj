import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { GorevlerService } from './gorevler.service';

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
}