import { MitraProduct } from '../../products/mitra-product.entity';
export declare enum PaymentType {
    TRANSFER = "Transfer",
    CASH = "Cash"
}
export declare class MitraPayment {
    id: number;
    mitraProductId: number;
    mitraProduct: MitraProduct;
    amount: number;
    paymentType: PaymentType;
    proofImageUrl: string;
    notes: string;
    isVerified: boolean;
    paymentDate: Date;
}
