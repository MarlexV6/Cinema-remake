import { JwtService } from '@nestjs/jwt';
import { UsersService, SafeUser } from '../services/users.service';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    signIn(email: string, password: string): Promise<{
        access_token: string;
        user: SafeUser;
    }>;
    getProfile(userId: number): Promise<SafeUser | null>;
}
