import { Module } from '@nestjs/common'
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard'
import { RequestContextService } from 'src/common/services/request-context.service'
import { PrismaService } from 'src/prisma.service'
import { BooksController } from './books.controller'
import { BooksService } from './books.service'

@Module({
  controllers: [BooksController],
  providers: [BooksService, PrismaService, JwtAuthGuard, RequestContextService],
})
export class BooksModule {}
