import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { GorevlerModule } from './gorevler/gorevler.module';

@Module({
  imports: [PrismaModule, GorevlerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
