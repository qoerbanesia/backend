export type UserRole = 'admin' | 'user' | 'mitra';
export declare class User {
    id: number;
    fullName: string;
    email: string;
    password: string;
    phone: string;
    avatarUrl: string;
    role: UserRole;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
