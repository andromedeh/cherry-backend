import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common'
import { CreateBookDTO, UpdateBookDTO } from './books.dto'
import { BooksService } from './books.service'

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll() {
    return this.booksService.findAll()
  }

  @Get(':id')
  findById(@Param('id', ParseUUIDPipe) bookId: string) {
    return this.booksService.findById(bookId)
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() data: CreateBookDTO, @Param('userId', ParseUUIDPipe) userId: string) {
    return this.booksService.create(data, userId)
  }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) bookId: string, @Body() data: UpdateBookDTO) {
    return this.booksService.update(bookId, data)
  }

  @Delete(':id')
  delete(@Param('id', ParseUUIDPipe) bookId: string) {
    return this.booksService.delete(bookId)
  }
}
