import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        message: string;
        user: {
            id: number;
            fullName: string;
            email: string;
            phone: string;
            avatarUrl: string;
            role: import("../users/user.entity").UserRole;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    login(loginDto: LoginDto): Promise<{
        message: string;
        user: {
            id: number;
            fullName: string;
            email: string;
            phone: string;
            avatarUrl: string;
            role: import("../users/user.entity").UserRole;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
        accessToken: string;
    }>;
    getProfile(userId: number): Promise<{
        id: number;
        fullName: string;
        email: string;
        phone: string;
        avatarUrl: string;
        role: import("../users/user.entity").UserRole;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
