import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from 'src/prisma.service'
import { CreateShelfDTO, UpdateShelfDTO } from './shelves.dto'

@Injectable()
export class ShelvesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(userId: string) {
    return this.prisma.shelf.findMany({
      where: { userId },
      include: {
        books: {
          select: { id: true },
        },
      },
    })
  }

  async findById(shelfId: string, userId: string) {
    const shelf = await this.prisma.shelf.findFirst({
      where: { id: shelfId, userId },
    })

    if (!shelf) {
      throw new NotFoundException('Shelf not found')
    }

    return shelf
  }

  async create(data: CreateShelfDTO, userId: string) {
    const { bookIds = [], ...shelfData } = data
    const ownedBookIds = await this.getOwnedBookIds(bookIds, userId)

    return this.prisma.shelf.create({
      data: {
        ...shelfData,
        userId,
        ...(ownedBookIds.length > 0 && {
          books: { connect: ownedBookIds.map((id) => ({ id })) },
        }),
      },
    })
  }

  async update(shelfId: string, userId: string, data: UpdateShelfDTO) {
    await this.findById(shelfId, userId)

    const { bookIds, ...shelfData } = data
    const ownedBookIds = bookIds === undefined ? undefined : await this.getOwnedBookIds(bookIds, userId)

    return this.prisma.shelf.update({
      where: { id: shelfId, userId },
      data: {
        ...shelfData,
        ...(ownedBookIds !== undefined && {
          books: { set: ownedBookIds.map((id) => ({ id })) },
        }),
      },
    })
  }

  async delete(shelfId: string, userId: string) {
    await this.findById(shelfId, userId)

    return this.prisma.shelf.delete({
      where: { id: shelfId, userId },
    })
  }

  private async getOwnedBookIds(bookIds: string[], userId: string) {
    const uniqueIds = [...new Set(bookIds)]
    if (uniqueIds.length === 0) {
      return uniqueIds
    }

    const ownedBooks = await this.prisma.book.findMany({
      where: { id: { in: uniqueIds }, userId },
      select: { id: true },
    })

    if (ownedBooks.length !== uniqueIds.length) {
      throw new NotFoundException('One or more books were not found')
    }

    return uniqueIds
  }
}
