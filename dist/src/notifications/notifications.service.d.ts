import { Repository } from 'typeorm';
import { Notification } from './notification.entity';
import { NotificationsGateway } from './notifications.gateway';
export declare class NotificationsService {
    private notificationsRepository;
    private notificationsGateway;
    constructor(notificationsRepository: Repository<Notification>, notificationsGateway: NotificationsGateway);
    create(userId: number, title: string, message: string, type?: string): Promise<Notification>;
    findAll(userId: number): Promise<Notification[]>;
    markAsRead(id: number): Promise<import("typeorm").UpdateResult>;
}
