import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { BookModule } from './book/book.module';
import { ShelfModule } from './shelf/shelf.module';
import { UsersModule } from './modules/users/users.module';
import { ShelvesModule } from './modules/shelves/shelves.module';
import { BooksModule } from './modules/books/books.module';
import { ShelbesService } from './shelbes/shelbes.service';
import { ShelvesService } from './shelves/shelves.service';
import { ShelvesController } from './shelves/shelves.controller';

@Module({
  imports: [PrismaModule, AuthModule, BookModule, ShelfModule, UsersModule, ShelvesModule, BooksModule],
  controllers: [AppController, ShelvesController],
  providers: [AppService, ShelbesService, ShelvesService],
})
export class AppModule {}
