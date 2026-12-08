import { Body, Controller, HttpCode, HttpStatus, Post, Put } from '@nestjs/common'
import type { User } from 'src/generated/prisma/browser'
import { CreateUserDTO } from '../users/users.dto'
import { UsersService } from '../users/users.service'
import { ChangePasswordDTO, ForgotPasswordDTO, ResetPasswordDTO, SignInDTO } from './auth.dto'
import { AuthService } from './auth.service'

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Post('/signup')
  @HttpCode(HttpStatus.CREATED)
  signup(@Body() data: CreateUserDTO) {
    return this.authService.signup(data)
  }

  @Post('/signin')
  @HttpCode(HttpStatus.OK)
  signin(@Body() data: SignInDTO) {
    return this.authService.signin(data)
  }

  @Post('/forgot-password')
  @HttpCode(HttpStatus.OK)
  forgotPassword(@Body() data: ForgotPasswordDTO) {
    return this.authService.forgotPassword(data.email)
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  resetPassword(@Body() data: ResetPasswordDTO) {
    return this.authService.resetPassword(data.token, data.newPassword)
  }

  @Put('change-password')
  @HttpCode(HttpStatus.OK)
  async changePassword(user: User, @Body() data: ChangePasswordDTO) {
    await this.authService.changePassword(user.id, data)
  }
}
