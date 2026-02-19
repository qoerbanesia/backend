import { MitraProduct } from '../../products/mitra-product.entity';
export declare class MitraDocumentation {
    id: number;
    mitraProductId: number;
    mitraProduct: MitraProduct;
    imageUrl: string;
    description: string;
    createdAt: Date;
}
