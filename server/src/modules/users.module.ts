import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from '../controllers/users.con';
import { UsersService } from '../services/users.service';
import { UsersClass } from '../classes/user.class';

@Module({
  imports: [TypeOrmModule.forFeature([UsersClass])],
  controllers: [UserController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}