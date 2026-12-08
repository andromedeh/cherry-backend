import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from 'src/prisma.service'
import { CreateBookDTO, UpdateBookDTO } from './books.dto'

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(userId: string) {
    return this.prisma.book.findMany({
      where: { userId },
    })
  }

  async findById(bookId: string, userId: string) {
    const book = await this.prisma.book.findFirst({
      where: { id: bookId, userId },
    })

    if (!book) {
      throw new NotFoundException('Book not found')
    }

    return book
  }

  async create(data: CreateBookDTO, userId: string) {
    const { shelfIds = [], readingStatus, ...bookData } = data
    const ownedShelfIds = await this.getOwnedShelfIds(shelfIds, userId)

    return this.prisma.book.create({
      data: {
        ...bookData,
        genres: bookData.genres ?? [],
        status: readingStatus,
        userId,
        ...(ownedShelfIds.length > 0 && {
          shelves: { connect: ownedShelfIds.map((id) => ({ id })) },
        }),
      },
    })
  }

  async update(bookId: string, userId: string, data: UpdateBookDTO) {
    await this.findById(bookId, userId)

    const { shelfIds, readingStatus, ...bookData } = data
    const ownedShelfIds =
      shelfIds === undefined ? undefined : await this.getOwnedShelfIds(shelfIds, userId)

    return this.prisma.book.update({
      where: { id: bookId, userId },
      data: {
        ...bookData,
        ...(readingStatus !== undefined && { status: readingStatus }),
        ...(ownedShelfIds !== undefined && {
          shelves: { set: ownedShelfIds.map((id) => ({ id })) },
        }),
      },
    })
  }

  async delete(bookId: string, userId: string) {
    await this.findById(bookId, userId)

    return this.prisma.book.delete({
      where: { id: bookId, userId },
    })
  }

  private async getOwnedShelfIds(shelfIds: string[], userId: string) {
    const uniqueIds = [...new Set(shelfIds)]
    if (uniqueIds.length === 0) {
      return uniqueIds
    }

    const ownedShelves = await this.prisma.shelf.findMany({
      where: { id: { in: uniqueIds }, userId },
      select: { id: true },
    })

    if (ownedShelves.length !== uniqueIds.length) {
      throw new NotFoundException('One or more shelves were not found')
    }

    return uniqueIds
  }
}
