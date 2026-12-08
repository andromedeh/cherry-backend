import { Module } from '@nestjs/common'
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard'
import { RequestContextService } from 'src/common/services/request-context.service'
import { PrismaService } from 'src/prisma.service'
import { ShelvesController } from './shelves.controller'
import { ShelvesService } from './shelves.service'

@Module({
  controllers: [ShelvesController],
  providers: [ShelvesService, PrismaService, JwtAuthGuard, RequestContextService],
})
export class ShelvesModule {}
