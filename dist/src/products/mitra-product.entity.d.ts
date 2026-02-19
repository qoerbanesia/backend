import { User } from '../users/user.entity';
import { Product } from './product.entity';
export declare class MitraProduct {
    id: number;
    mitraId: number;
    mitra: User;
    productId: number;
    product: Product;
    customPrice: string;
    customStock: number;
    isActive: boolean;
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
