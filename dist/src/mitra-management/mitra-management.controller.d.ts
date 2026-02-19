import { MitraManagementService } from './mitra-management.service';
import { PaymentType } from './entities/mitra-payment.entity';
export declare class MitraManagementController {
    private readonly service;
    constructor(service: MitraManagementService);
    uploadDocumentation(id: string, file: Express.Multer.File, description: string): Promise<import("./entities/mitra-documentation.entity").MitraDocumentation>;
    getDocumentation(id: string): Promise<import("./entities/mitra-documentation.entity").MitraDocumentation[]>;
    addPayment(id: string, file: Express.Multer.File, amount: number, paymentType: PaymentType, notes: string): Promise<import("./entities/mitra-payment.entity").MitraPayment>;
    getPayments(id: string): Promise<import("./entities/mitra-payment.entity").MitraPayment[]>;
    getPaymentSummary(id: string): Promise<{
        totalPaid: number;
        totalPending: number;
        totalPrice: number;
        remaining: number;
        progress: number;
        count: number;
    }>;
    verifyPayment(id: string): Promise<import("./entities/mitra-payment.entity").MitraPayment>;
    addHealthRecord(id: string, temperature: number, heartRate: number, weight: number, notes: string, recordedAt: string): Promise<import("./entities/mitra-health.entity").MitraHealth>;
    getHealthRecords(id: string): Promise<import("./entities/mitra-health.entity").MitraHealth[]>;
    getLatestHealth(id: string): Promise<import("./entities/mitra-health.entity").MitraHealth | null>;
    updateDeliveryStatus(id: string, stage: any, location: string, latitude?: number, longitude?: number): Promise<import("./entities/mitra-delivery.entity").MitraDelivery>;
    getDeliveryStatus(id: string): Promise<import("./entities/mitra-delivery.entity").MitraDelivery | {
        currentStage: import("./entities/mitra-delivery.entity").DeliveryStage;
        initialLocation: string;
        history: never[];
    }>;
}
