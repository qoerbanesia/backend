import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    findOne(email: string): Promise<User | null>;
    findById(id: number): Promise<User | null>;
    findAll(): Promise<User[]>;
    create(userData: Partial<User>): Promise<User>;
    update(id: number, updateData: Partial<User>): Promise<User | null>;
    updateRole(id: number, role: User['role']): Promise<User | null>;
    toggleActive(id: number, isActive: boolean): Promise<User | null>;
    delete(id: number): Promise<void>;
}
