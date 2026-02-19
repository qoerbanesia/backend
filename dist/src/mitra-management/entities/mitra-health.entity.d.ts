import { MitraProduct } from '../../products/mitra-product.entity';
export declare class MitraHealth {
    id: number;
    mitraProductId: number;
    mitraProduct: MitraProduct;
    temperature: number;
    heartRate: number;
    weight: number;
    healthIndex: string;
    notes: string;
    recordedAt: Date;
}
