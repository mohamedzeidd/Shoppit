import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class UserSignInDto {
  @IsNotEmpty({ message: 'Email cannot be empty' })
  @IsEmail({}, { message: 'Please provide a valid email' })
  email;

  @IsNotEmpty({ message: 'Password cannot be empty' })
  @MinLength(8, { message: 'Password minimum length is 8 characters' })
  password;
}
