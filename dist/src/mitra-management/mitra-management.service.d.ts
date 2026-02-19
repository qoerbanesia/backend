import { Repository } from 'typeorm';
import { MitraDocumentation } from './entities/mitra-documentation.entity';
import { MitraPayment, PaymentType } from './entities/mitra-payment.entity';
import { MitraProduct } from '../products/mitra-product.entity';
import { MitraHealth } from './entities/mitra-health.entity';
import { MitraDelivery, DeliveryStage } from './entities/mitra-delivery.entity';
export declare class MitraManagementService {
    private docRepository;
    private paymentRepository;
    private mitraProductRepository;
    private healthRepository;
    private deliveryRepository;
    constructor(docRepository: Repository<MitraDocumentation>, paymentRepository: Repository<MitraPayment>, mitraProductRepository: Repository<MitraProduct>, healthRepository: Repository<MitraHealth>, deliveryRepository: Repository<MitraDelivery>);
    processAndSaveImage(file: Express.Multer.File, folder: string): Promise<string>;
    addDocumentation(mitraProductId: number, file: Express.Multer.File, description?: string): Promise<MitraDocumentation>;
    getDocumentation(mitraProductId: number): Promise<MitraDocumentation[]>;
    addPayment(mitraProductId: number, amount: number, paymentType: PaymentType, file: Express.Multer.File, notes?: string): Promise<MitraPayment>;
    getPayments(mitraProductId: number): Promise<MitraPayment[]>;
    getPaymentSummary(mitraProductId: number): Promise<{
        totalPaid: number;
        totalPending: number;
        totalPrice: number;
        remaining: number;
        progress: number;
        count: number;
    }>;
    verifyPayment(paymentId: number): Promise<MitraPayment>;
    addHealthRecord(mitraProductId: number, temperature: number, heartRate: number, weight: number, notes?: string, recordedAt?: Date): Promise<MitraHealth>;
    getHealthRecords(mitraProductId: number): Promise<MitraHealth[]>;
    getLatestHealth(mitraProductId: number): Promise<MitraHealth | null>;
    updateDeliveryStatus(mitraProductId: number, stage: DeliveryStage, location?: string, latitude?: number, longitude?: number): Promise<MitraDelivery>;
    getDeliveryStatus(mitraProductId: number): Promise<MitraDelivery | {
        currentStage: DeliveryStage;
        initialLocation: string;
        history: never[];
    }>;
}
