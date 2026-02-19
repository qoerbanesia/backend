import { ProductsService } from './products.service';
import { Product } from './product.entity';
import { MitraProduct } from './mitra-product.entity';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(): Promise<Product[]>;
    saveAll(products: Product[]): Promise<void>;
    getMitraProducts(mitraId: string): Promise<MitraProduct[]>;
    assignToMitra(id: string, mitraId: number): Promise<MitraProduct>;
    updateMitraProduct(id: string, updateData: Partial<MitraProduct>): Promise<MitraProduct | null>;
    removeMitraProduct(id: string): Promise<void>;
    findOne(id: string): Promise<Product | null>;
    create(product: Partial<Product>): Promise<Product>;
    update(id: string, product: Partial<Product>): Promise<Product | null>;
    remove(id: string): Promise<void>;
}
