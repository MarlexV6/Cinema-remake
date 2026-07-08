import { AuthService } from './auth.service';
import { LoginDto } from '../dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    signIn(signInDto: LoginDto): Promise<{
        access_token: string;
        user: import("../services/users.service").SafeUser;
    }>;
    getProfile(req: any): Promise<import("../services/users.service").SafeUser>;
}
