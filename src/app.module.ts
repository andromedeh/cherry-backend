import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { AuthModule } from './modules/auth/auth.module'
import { BooksModule } from './modules/books/books.module'
import { MailModule } from './modules/mail/mail.module'
import { ShelvesModule } from './modules/shelves/shelves.module'
import { UsersModule } from './modules/users/users.module'
import { PrismaModule } from './prisma.module'

@Module({
  imports: [PrismaModule, AuthModule, UsersModule, ShelvesModule, BooksModule, MailModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
