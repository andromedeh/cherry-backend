import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateShelfDTO, UpdateShelfDTO } from './shelves.dto';

@Injectable()
export class ShelvesService {
    constructor (private readonly prisma: PrismaService) {}

    findAll(userId: string) {
        return this.prisma.shelf.findMany({
            where: {
                userId,
            }
        })
    }

    findById(shelfId: string) {
        return this.prisma.shelf.findUnique({
            where: {
                id: shelfId
            }
        })
    }

    create(data: CreateShelfDTO, userId: string) {
        return this.prisma.shelf.create({
            data: {
                ...data,
                userId
            }
        })
    }

    update(shelfId: string, data: UpdateShelfDTO) {
        return this.prisma.shelf.update({
            where: {
                id: shelfId
            },
            data
        })
    }

    delete(shelfId: string) {
        return this.prisma.shelf.delete({
            where: {
                id: shelfId
            }
        })
    }
}
