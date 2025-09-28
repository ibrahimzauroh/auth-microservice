import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterUserDto {

  @ApiProperty({ example: "firstName lastName", description:"full name of the user"})
  @IsString() 
  name: string

  @ApiProperty({ example: 'emailaddress@example.com', description: 'Valid email address' })
  @IsEmail()
  email: string
  
  @ApiProperty({ example: 'PASSword12345@', minLength: 8, description: 'Password for the user' })
  @IsString()
  @MinLength(8)
  password: string

}