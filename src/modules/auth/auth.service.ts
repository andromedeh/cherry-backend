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
        isVerified: true,
      },
    })

    const activationToken = this.jwtService.sign(
      {
        sub: newUser.id,
        email: newUser.email,
        purpose: 'account_activation',
      },
      { expiresIn: '24h' },
    )

    await this.mailService.sendAccountActivation(newUser.email, newUser.name, activationToken)

    return {
      message: 'Cadastro realizado com sucesso! Ative seu e-mail para acessar a biblioteca.',
      user: newUser,
    }
  }

  async signin(data: SignInDTO) {
    const normalizedEmail = data.email.trim().toLowerCase()
    const user = await this.usersService.findByEmail(normalizedEmail)

    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new UnauthorizedException('Credenciais inválidas!')
    }

    if (!user.isVerified) {
      throw new UnauthorizedException('Ative seu e-mail antes de fazer login!')
    }

    return {
      token: this.jwtService.sign({
        sub: user.id,
      }),
    }
  }

  async forgotPassword(email: string) {
    const user = await this.usersService.findByEmail(email)

    if (!user) {
      throw new NotFoundException('Usuário não encontrado!')
    }

    const token = this.jwtService.sign(
      {
        sub: user.id,
        email: user.email,
        purpose: 'password_reset',
      },
      { expiresIn: '15m' },
    )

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

  async confirmEmail(token: string) {
    try {
      const payload = this.jwtService.verify(token)
      if (payload.purpose !== 'account_activation') {
        throw new BadRequestException('Token inválido.')
      }

      await this.prisma.user.update({
        where: { id: payload.sub },
        data: { isVerified: true },
      })

      return { message: 'E-mail confirmado com sucesso!' }
    } catch {
      throw new BadRequestException('Link de ativação inválido ou expirado.')
    }
  }
}
