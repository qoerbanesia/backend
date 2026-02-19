import { MitraProduct } from '../../products/mitra-product.entity';
export declare enum DeliveryStage {
    INITIAL = "INITIAL",
    PREPARED = "PREPARED",
    IN_TRANSIT = "IN_TRANSIT",
    ARRIVED = "ARRIVED"
}
export declare class MitraDelivery {
    id: number;
    mitraProductId: number;
    mitraProduct: MitraProduct;
    currentStage: DeliveryStage;
    initialLocation: string;
    latitude: number;
    longitude: number;
    history: {
        stage: DeliveryStage;
        timestamp: Date;
    }[];
    createdAt: Date;
    updatedAt: Date;
}
