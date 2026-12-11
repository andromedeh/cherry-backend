import { BadRequestException, ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
import { PrismaService } from 'src/prisma.service'
import { MailService } from '../mail/mail.service'
import { UsersService } from '../users/users.service'
import { ChangePasswordDTO, SignInDTO, SignUpDTO } from './auth.dto'

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
  ) {}

  async signup(data: SignUpDTO) {
    const normalizedEmail = data.email.trim().toLowerCase()
    const existingUser = await this.usersService.findByEmail(normalizedEmail)

    if (existingUser) {
      throw new ConflictException('E-mail já cadastrado!')
    }

    const hash = await bcrypt.hash(data.password, 12)
    const newUser = await this.prisma.user.create({
      data: {
        name: data.name.trim(),
        email: normalizedEmail,
        password: hash,
      },
      select: {
        id: true,
        name: true,
        email: true,
        avatarUrl: true,
      },
    })

    return {
      token: this.jwtService.sign({
        sub: newUser.id,
      }),
      user: newUser,
    }
  }

  async signin(data: SignInDTO) {
    const user = await this.usersService.findByEmail(data.email)
    if (user && (await bcrypt.compare(data.password, user.password))) {
      return {
        token: this.jwtService.sign({
          sub: user.id,
        }),
      }
    }
    throw new UnauthorizedException('Credenciais inválidas!')
  }

  async forgotPassword(email: string) {
    const user = await this.usersService.findByEmail(email)

    if (!user) {
      throw new NotFoundException('Usuário não encontrado!')
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      purpose: 'password_reset',
    })

    await this.mailService.sendPasswordRequest(user.email, user.name, token)
    return {
      message: 'Email de redefinição de senha enviado!',
    }
  }

  async resetPassword(token: string, newPassword: string) {
    try {
      const payload = this.jwtService.verify(token)

      if (payload.purpose !== 'password_reset') {
        throw new BadRequestException('Invalid token')
      }

      const user = await this.usersService.findById(payload.sub)

      if (!user) {
        throw new BadRequestException('Invalid token')
      }

      const hash = await bcrypt.hash(newPassword, 12)
      await this.prisma.user.update({
        where: {
          id: user.id,
        },
        data: {
          password: hash,
        },
      })
      return { message: 'Senha atualizada!' }
    } catch (error) {
      console.log(error)
      throw new BadRequestException('Token inválido ou expirado!')
    }
  }

  async changePassword(userId: string, data: ChangePasswordDTO) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    })

    if (!user) {
      throw new NotFoundException('Usuário não encontrado!')
    }

    const valid = await bcrypt.compare(data.currentPassword, user.password)

    if (!valid) {
      throw new UnauthorizedException('Senha atual inválida.')
    }

    const hash = await bcrypt.hash(data.newPassword, 12)

    await this.prisma.user.update({
      where: { id: userId },
      data: { password: hash },
    })

    return { message: 'Senha atualizada!' }
  }
}
