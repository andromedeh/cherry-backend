import { Module } from '@nestjs/common';
import { ShelvesController } from './shelves.controller';
import { ShelvesService } from './shelves.service';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [ShelvesController],
  providers: [ShelvesService, PrismaService],
})
export class ShelvesModule {}
