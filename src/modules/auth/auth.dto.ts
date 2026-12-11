import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator'

export class SignUpDTO {
  @IsString()
  @IsNotEmpty()
  name!: string

  @IsEmail()
  @IsNotEmpty()
  email!: string

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password!: string
}

export class SignInDTO {
  @IsEmail()
  @IsNotEmpty()
  email!: string

  @IsString()
  @IsNotEmpty()
  password!: string
}

export class ForgotPasswordDTO {
  @IsEmail()
  @IsNotEmpty()
  email!: string
}

export class ResetPasswordDTO {
  @IsString()
  @IsNotEmpty()
  token!: string

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  newPassword!: string
}

export class ChangePasswordDTO {
  @IsString()
  @IsNotEmpty()
  currentPassword!: string

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  newPassword!: string
}
