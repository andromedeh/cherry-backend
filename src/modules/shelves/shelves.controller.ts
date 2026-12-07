import { Controller, Get, Post, HttpCode, HttpStatus, ParseUUIDPipe, Param, Body, Patch, Delete } from '@nestjs/common';
import { ShelvesService } from './shelves.service';
import { CreateShelfDTO, UpdateShelfDTO } from './shelves.dto';

@Controller('shelves')
export class ShelvesController {
    constructor(private readonly shelvesService: ShelvesService) {}

    @Get()
    findAll(userId: string) {
        return this.shelvesService.findAll(userId);
    }

    @Get(':shelfId')
    findById(@Param('shelfId', ParseUUIDPipe) shelfId: string) {
        return this.shelvesService.findById(shelfId);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() data: CreateShelfDTO, @Param('userId', ParseUUIDPipe) userId: string) {
        return this.shelvesService.create(data, userId);
    }

    @Patch(':shelfId')
    update(@Param('shelfId', ParseUUIDPipe) shelfId: string, @Body() data: UpdateShelfDTO) {
        return this.shelvesService.update(shelfId, data);
    }

    @Delete(':shelfId')
    delete(@Param('shelfId', ParseUUIDPipe) shelfId: string) {
        return this.shelvesService.delete(shelfId);
    }
}
