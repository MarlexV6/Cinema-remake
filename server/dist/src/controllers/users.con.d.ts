import { UsersService } from '../services/users.service';
import { CreateUserDto } from '../dto/create-user.dto';
export declare class UserController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getAll(): Promise<import("../services/users.service").SafeUser[]>;
    postUser(user: CreateUserDto): Promise<import("../services/users.service").SafeUser>;
}
