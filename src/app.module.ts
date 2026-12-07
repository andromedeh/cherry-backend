import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ShelvesModule } from './modules/shelves/shelves.module';
import { BooksModule } from './modules/books/books.module';

@Module({
  imports: [PrismaModule, AuthModule, UsersModule, ShelvesModule, BooksModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
