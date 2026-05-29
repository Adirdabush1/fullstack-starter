import { IsEmail, IsString } from 'class-validator'

export class LoginDto {
  @IsEmail({}, { message: 'אימייל לא תקין' })
  email: string

  @IsString()
  password: string
}
