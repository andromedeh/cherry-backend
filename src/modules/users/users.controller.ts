import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common'
import type { User } from 'src/generated/prisma/browser'
import { AuthenticatedUser } from 'src/common/decorators/authenticated-user.decorator'
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard'
import { UpdateUserDTO } from './users.dto'
import { UsersService } from './users.service'

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  getMe(@AuthenticatedUser() user: User) {
    return this.usersService.findById(user.id)
  }

  @Patch('me')
  updateMe(@AuthenticatedUser() user: User, @Body() data: UpdateUserDTO) {
    return this.usersService.update(user.id, data)
  }
}
