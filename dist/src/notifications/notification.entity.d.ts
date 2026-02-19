import { User } from '../users/user.entity';
export declare class Notification {
    id: number;
    userId: number;
    user: User;
    title: string;
    message: string;
    type: string;
    isRead: boolean;
    createdAt: Date;
}
