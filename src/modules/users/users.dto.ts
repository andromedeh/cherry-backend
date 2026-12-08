import { OmitType, PartialType } from '@nestjs/mapped-types'
import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator'

export class CreateUserDTO {
  @IsString()
  @IsNotEmpty()
  name!: string

  @IsEmail()
  @IsNotEmpty()
  email!: string

  @IsString()
  @MinLength(6, { message: 'A senha deve ter no mínimo 6 caracteres.' })
  password!: string

  @IsOptional()
  @IsString()
  avatarUrl?: string
}

export class UpdateUserDTO extends PartialType(OmitType(CreateUserDTO, ['password'] as const)) {}
