import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateBookDTO, UpdateBookDTO } from './books.dto';

@Injectable()
export class BooksService {
    constructor(private readonly prisma: PrismaService){}

    findAll() {
        return this.prisma.book.findMany();
    }

    findById(bookId: string){
        return this.prisma.book.findUnique({
            where: {
                id: bookId
            }
        });
    }

    create(data: CreateBookDTO, userId: string) {
        return this.prisma.book.create({
            data: {
                ...data,
                userId
            }
        })
    }

    update(bookId: string, data: UpdateBookDTO) {
        return this.prisma.book.update({
            where: {
                id: bookId
            },
            data
        })
    }


    delete(bookId: string){
        return this.prisma.book.delete({
            where: {
                id: bookId
            }
        })
    }
    
}