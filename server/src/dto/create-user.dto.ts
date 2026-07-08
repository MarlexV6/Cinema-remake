import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  constructor(name: string, email: string, password: string) 
  {
    this.name = name;
    this.email = email;
    this.password = password;
  }
}