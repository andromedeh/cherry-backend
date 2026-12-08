import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, UseGuards } from '@nestjs/common'
import type { User } from 'src/generated/prisma/browser'
import { AuthenticatedUser } from 'src/common/decorators/authenticated-user.decorator'
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard'
import { CreateBookDTO, UpdateBookDTO } from './books.dto'
import { BooksService } from './books.service'

@UseGuards(JwtAuthGuard)
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(@AuthenticatedUser() user: User) {
    return this.booksService.findAll(user.id)
  }

  @Get(':id')
  findById(@Param('id', ParseUUIDPipe) bookId: string, @AuthenticatedUser() user: User) {
    return this.booksService.findById(bookId, user.id)
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() data: CreateBookDTO, @AuthenticatedUser() user: User) {
    return this.booksService.create(data, user.id)
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) bookId: string,
    @Body() data: UpdateBookDTO,
    @AuthenticatedUser() user: User,
  ) {
    return this.booksService.update(bookId, user.id, data)
  }

  @Delete(':id')
  delete(@Param('id', ParseUUIDPipe) bookId: string, @AuthenticatedUser() user: User) {
    return this.booksService.delete(bookId, user.id)
  }
}
