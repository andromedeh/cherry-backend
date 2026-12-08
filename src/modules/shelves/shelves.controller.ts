import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseUUIDPipe, Patch, Post, UseGuards } from '@nestjs/common'
import type { User } from 'src/generated/prisma/browser'
import { AuthenticatedUser } from 'src/common/decorators/authenticated-user.decorator'
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard'
import { CreateShelfDTO, UpdateShelfDTO } from './shelves.dto'
import { ShelvesService } from './shelves.service'

@UseGuards(JwtAuthGuard)
@Controller('shelves')
export class ShelvesController {
  constructor(private readonly shelvesService: ShelvesService) {}

  @Get()
  findAll(@AuthenticatedUser() user: User) {
    return this.shelvesService.findAll(user.id)
  }

  @Get(':shelfId')
  findById(@Param('shelfId', ParseUUIDPipe) shelfId: string, @AuthenticatedUser() user: User) {
    return this.shelvesService.findById(shelfId, user.id)
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() data: CreateShelfDTO, @AuthenticatedUser() user: User) {
    return this.shelvesService.create(data, user.id)
  }

  @Patch(':shelfId')
  update(
    @Param('shelfId', ParseUUIDPipe) shelfId: string,
    @Body() data: UpdateShelfDTO,
    @AuthenticatedUser() user: User,
  ) {
    return this.shelvesService.update(shelfId, user.id, data)
  }

  @Delete(':shelfId')
  delete(@Param('shelfId', ParseUUIDPipe) shelfId: string, @AuthenticatedUser() user: User) {
    return this.shelvesService.delete(shelfId, user.id)
  }
}
