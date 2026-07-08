import {
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { UsersClass } from '../classes/user.class';
import { CreateUserDto } from '../dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

export type SafeUser = Pick<UsersClass, 'id' | 'name' | 'email'>;

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UsersClass)
    private usersRepository: Repository<UsersClass>,
  ) {}

  findAll(): Promise<SafeUser[]> {
    return this.usersRepository.find({
      select: { id: true, name: true, email: true },
    });
  }

  findOne(id: number): Promise<SafeUser | null> {
    return this.usersRepository.findOne({
      where: { id },
      select: { id: true, name: true, email: true },
    });
  }

  findByEmail(email: string): Promise<UsersClass | null> {
    return this.usersRepository.findOne({
      where: { email },
      select: { id: true, name: true, email: true, password: true },
    });
  }

  async remove(id: number): Promise<void> {
    await this.usersRepository.delete(id);
  }

  async createUser(dto: CreateUserDto): Promise<SafeUser> {
    const existing = await this.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }

    const password = await bcrypt.hash(dto.password, 10);
    const user = await this.usersRepository.save({ ...dto, password });
    return { id: user.id, name: user.name, email: user.email };
  }
}