import { Module } from '@nestjs/common';
import { GorevlerController } from './gorevler.controller';
import { GorevlerService } from './gorevler.service';

@Module({
  controllers: [GorevlerController],
  providers: [GorevlerService],
})
export class GorevlerModule {}