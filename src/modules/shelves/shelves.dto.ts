import { IsString, IsNotEmpty, IsOptional, IsUUID, IsArray, MaxLength } from "class-validator"

export class CreateShelfDTO{
    @IsString()
    @IsNotEmpty()
    @MaxLength(50, { message: 'O nome da estante deve ter no máximo 50 caracteres.' })
    name!: string

    @IsOptional()
    @IsString()
    description?: string
    
    @IsOptional()
    @IsArray()
    @IsUUID()
    bookIds?: string[];
}

export class UpdateShelfDTO extends CreateShelfDTO {}