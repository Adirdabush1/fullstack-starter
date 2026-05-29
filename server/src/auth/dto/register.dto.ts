import { IsEmail, IsString, MinLength, MaxLength, Matches } from 'class-validator'

export class RegisterDto {
  @IsEmail({}, { message: 'אימייל לא תקין' })
  @MaxLength(254)
  email: string

  @IsString()
  @MinLength(2, { message: 'שם חייב להיות לפחות 2 תווים' })
  @MaxLength(100)
  name: string

  @IsString()
  @MinLength(6, { message: 'סיסמה חייבת להיות לפחות 6 תווים' })
  @MaxLength(128)
  @Matches(/^\S+$/, { message: 'סיסמה לא יכולה להכיל רווחים' })
  password: string
}
