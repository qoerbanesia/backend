import { UsersService } from './users.service';
import { User } from './user.entity';
import type { UserRole } from './user.entity';
interface CreateUserDto {
    fullName: string;
    email: string;
    password: string;
    phone?: string;
    role?: UserRole;
}
interface UpdateUserDto {
    fullName?: string;
    email?: string;
    phone?: string;
    avatarUrl?: string;
    role?: UserRole;
    isActive?: boolean;
}
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<{
        users: User[];
    }>;
    findOne(id: number): Promise<{
        id: number;
        fullName: string;
        email: string;
        phone: string;
        avatarUrl: string;
        role: UserRole;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    } | {
        message: string;
    }>;
    create(createUserDto: CreateUserDto): Promise<{
        message: string;
        user: {
            id: number;
            fullName: string;
            email: string;
            phone: string;
            avatarUrl: string;
            role: UserRole;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<{
        message: string;
        user?: undefined;
    } | {
        message: string;
        user: {
            id: number;
            fullName: string;
            email: string;
            phone: string;
            avatarUrl: string;
            role: UserRole;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    updateRole(id: number, role: UserRole): Promise<{
        message: string;
        user?: undefined;
    } | {
        message: string;
        user: {
            id: number;
            fullName: string;
            email: string;
            phone: string;
            avatarUrl: string;
            role: UserRole;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    toggleActive(id: number, isActive: boolean): Promise<{
        message: string;
        user?: undefined;
    } | {
        message: string;
        user: {
            id: number;
            fullName: string;
            email: string;
            phone: string;
            avatarUrl: string;
            role: UserRole;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    updatePassword(id: number, oldPassword: string, newPassword: string): Promise<{
        message: string;
    }>;
    delete(id: number): Promise<{
        message: string;
    }>;
}
export {};
