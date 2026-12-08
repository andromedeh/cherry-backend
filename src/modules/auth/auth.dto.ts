import { IsNotEmpty, IsString, MinLength } from 'class-validator'

export class SignUpDTO {
  @IsString()
  @IsNotEmpty()
  name!: string

  @IsString()
  @IsNotEmpty()
  email!: string

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password!: string
}

export class SignInDTO {
  @IsString()
  @IsNotEmpty()
  email!: string

  @IsString()
  @IsNotEmpty()
  password!: string
}

export class ForgotPasswordDTO {
  @IsString()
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
