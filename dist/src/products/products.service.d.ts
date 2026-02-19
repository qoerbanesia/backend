import { Repository } from 'typeorm';
import { Product } from './product.entity';
import { MitraProduct } from './mitra-product.entity';
import { NotificationsService } from '../notifications/notifications.service';
import { MitraPayment } from '../mitra-management/entities/mitra-payment.entity';
import { MitraHealth } from '../mitra-management/entities/mitra-health.entity';
import { MitraDocumentation } from '../mitra-management/entities/mitra-documentation.entity';
import { MitraDelivery } from '../mitra-management/entities/mitra-delivery.entity';
export declare class ProductsService {
    private productsRepository;
    private mitraProductRepository;
    private mitraPaymentRepository;
    private mitraHealthRepository;
    private mitraDocumentationRepository;
    private mitraDeliveryRepository;
    private notificationsService;
    constructor(productsRepository: Repository<Product>, mitraProductRepository: Repository<MitraProduct>, mitraPaymentRepository: Repository<MitraPayment>, mitraHealthRepository: Repository<MitraHealth>, mitraDocumentationRepository: Repository<MitraDocumentation>, mitraDeliveryRepository: Repository<MitraDelivery>, notificationsService: NotificationsService);
    findAll(): Promise<Product[]>;
    findOne(id: number): Promise<Product | null>;
    create(product: Partial<Product>): Promise<Product>;
    update(id: number, product: Partial<Product>): Promise<Product | null>;
    remove(id: number): Promise<void>;
    saveAll(products: Product[]): Promise<void>;
    assignProductToMitra(mitraId: number, productId: number): Promise<MitraProduct>;
    getMitraProducts(mitraId: number): Promise<MitraProduct[]>;
    getAllMitraProducts(mitraId: number): Promise<MitraProduct[]>;
    updateMitraProduct(id: number, updateData: Partial<MitraProduct>): Promise<MitraProduct | null>;
    removeMitraProduct(id: number): Promise<void>;
}
