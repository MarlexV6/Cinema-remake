import { Get, Post, Controller, Body } from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto } from '../dto/create-user.dto';

@Controller('/user')
export class UserController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getAll() {
    return this.usersService.findAll();
  }

  @Post()
  postUser(@Body() user: CreateUserDto) {
    return this.usersService.createUser(user);
  }
}
