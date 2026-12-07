import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma.service'
import { CreateUserDTO, UpdateUserDTO } from './users.dto'

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
  findAll() {
    return this.prisma.user.findMany()
  }

  findById(userId: string) {
    return this.prisma.user.findUnique({
      where: {
        id: userId,
      },
    })
  }

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: {
        email,
      },
    })
  }

  create(data: CreateUserDTO) {
    return this.prisma.user.create({
      data,
    })
  }

  update(userId: string, data: UpdateUserDTO) {
    return this.prisma.user.update({
      where: {
        id: userId,
      },
      data,
    })
  }

  delete(userId: string) {
    return this.prisma.user.delete({
      where: {
        id: userId,
      },
    })
  }
}
