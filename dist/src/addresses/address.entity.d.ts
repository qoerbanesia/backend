import { User } from '../users/user.entity';
export declare class Address {
    id: number;
    userId: number;
    user: User;
    label: string;
    recipientName: string;
    phoneNumber: string;
    fullAddress: string;
    city: string;
    province: string;
    postalCode: string;
    latitude: number;
    longitude: number;
    notes: string;
    isPrimary: boolean;
    createdAt: Date;
    updatedAt: Date;
}
