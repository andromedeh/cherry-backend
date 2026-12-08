import { IsArray, IsNotEmpty, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator'

export class CreateShelfDTO {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50, { message: 'O nome da estante deve ter no máximo 50 caracteres.' })
  name!: string

  @IsOptional()
  @IsString()
  description?: string

  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  bookIds?: string[]
}

export class UpdateShelfDTO extends CreateShelfDTO {}
