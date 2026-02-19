import { NotificationsService } from './notifications.service';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    findAll(req: any): Promise<import("./notification.entity").Notification[]>;
    markAsRead(id: string): Promise<import("typeorm").UpdateResult>;
}
