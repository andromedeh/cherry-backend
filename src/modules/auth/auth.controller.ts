import { Body, Controller, HttpCode, HttpStatus, Post, Put, UseGuards } from '@nestjs/common'
import type { User } from 'src/generated/prisma/browser'
import { AuthenticatedUser } from 'src/common/decorators/authenticated-user.decorator'
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard'
import { CreateUserDTO } from '../users/users.dto'
import { ChangePasswordDTO, ForgotPasswordDTO, ResetPasswordDTO, SignInDTO } from './auth.dto'
import { AuthService } from './auth.service'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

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

  @UseGuards(JwtAuthGuard)
  @Put('change-password')
  @HttpCode(HttpStatus.OK)
  changePassword(@AuthenticatedUser() user: User, @Body() data: ChangePasswordDTO) {
    return this.authService.changePassword(user.id, data)
  }
}
