import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { BookModule } from './book/book.module';
import { ShelfModule } from './shelf/shelf.module';
import { UsersModule } from './users/users.module';
import { ShelvesModule } from './shelves/shelves.module';
import { BooksModule } from './books/books.module';

@Module({
  imports: [PrismaModule, AuthModule, BookModule, ShelfModule, UsersModule, ShelvesModule, BooksModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
