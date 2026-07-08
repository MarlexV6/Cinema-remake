import { UsersClass } from '../classes/user.class';
import { CreateUserDto } from '../dto/create-user.dto';
import { Repository } from 'typeorm';
export type SafeUser = Pick<UsersClass, 'id' | 'name' | 'email'>;
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<UsersClass>);
    findAll(): Promise<SafeUser[]>;
    findOne(id: number): Promise<SafeUser | null>;
    findByEmail(email: string): Promise<UsersClass | null>;
    remove(id: number): Promise<void>;
    createUser(dto: CreateUserDto): Promise<SafeUser>;
}
