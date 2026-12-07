import { IsArray, IsDateString, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Max, Min } from "class-validator"
import { READING_STATUS } from '../../generated/prisma/client';

export class CreateBookDTO {
    @IsString()
    @IsNotEmpty()
    title!: string
    
    @IsString()
    @IsNotEmpty()
    author!: string
    
    @IsOptional()
    @IsString()
    coverUrl?: string

    @IsOptional()
    @IsString()
    synopsis?: string

    @IsOptional()
    @IsInt()
    @Min(0)
    pages?: number

    @IsOptional()
    @IsInt()
    @Min(0)
    currentPage?: number
    
    @IsOptional()
    @IsInt()
    @Min(0)
    @Max(5)
    rating?: number;
    
    @IsOptional()
    @IsEnum(READING_STATUS)
    readingStatus?: READING_STATUS = READING_STATUS.WANT_TO_READ;

    @IsOptional()
    @IsArray()
    @IsString()
    genres?: string[];

    @IsOptional()
    @IsString()
    notes?: string;

    @IsOptional()
    @IsDateString()
    startDate?: string;

    @IsOptional()
    @IsDateString()
    finishDate?: string;

    @IsOptional()
    @IsArray()
    @IsUUID()
    shelfIds?: string[];
}

export class UpdateBookDTO extends CreateBookDTO {}

