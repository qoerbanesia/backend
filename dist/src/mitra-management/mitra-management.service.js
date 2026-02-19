"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MitraManagementService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const mitra_documentation_entity_1 = require("./entities/mitra-documentation.entity");
const mitra_payment_entity_1 = require("./entities/mitra-payment.entity");
const mitra_product_entity_1 = require("../products/mitra-product.entity");
const sharp_1 = __importDefault(require("sharp"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const uuid_1 = require("uuid");
const mitra_health_entity_1 = require("./entities/mitra-health.entity");
const mitra_delivery_entity_1 = require("./entities/mitra-delivery.entity");
let MitraManagementService = class MitraManagementService {
    docRepository;
    paymentRepository;
    mitraProductRepository;
    healthRepository;
    deliveryRepository;
    constructor(docRepository, paymentRepository, mitraProductRepository, healthRepository, deliveryRepository) {
        this.docRepository = docRepository;
        this.paymentRepository = paymentRepository;
        this.mitraProductRepository = mitraProductRepository;
        this.healthRepository = healthRepository;
        this.deliveryRepository = deliveryRepository;
    }
    async processAndSaveImage(file, folder) {
        if (!file)
            throw new common_1.BadRequestException('No file uploaded');
        try {
            const filename = `${(0, uuid_1.v4)()}.webp`;
            const uploadDir = path.join(process.cwd(), 'uploads', folder);
            if (!fs.existsSync(uploadDir)) {
                fs.mkdirSync(uploadDir, { recursive: true });
            }
            const filepath = path.join(uploadDir, filename);
            let imageBuffer;
            const header = file.buffer.toString('hex', 0, 16);
            console.log(`Processing file: ${file.originalname}, Size: ${file.size}, Header: ${header}`);
            const isHeic = file.buffer.toString('hex', 4, 12) === '6674797068656963' ||
                file.buffer.toString('hex', 4, 12) === '6674797068656978' ||
                file.buffer.toString('hex', 4, 12) === '667479706d696631' ||
                file.originalname.toLowerCase().endsWith('.heic') ||
                file.originalname.toLowerCase().endsWith('.heif');
            if (isHeic) {
                console.log("Detected HEIC file, decoding with heic-decode...");
                try {
                    const heicDecode = require('heic-decode');
                    const { data, width, height } = await heicDecode({ buffer: file.buffer });
                    const rawBuffer = Buffer.from(data);
                    console.log(`HEIC decoded. Width: ${width}, Height: ${height}`);
                    imageBuffer = await (0, sharp_1.default)(rawBuffer, {
                        raw: { width, height, channels: 4 }
                    })
                        .webp({ quality: 80 })
                        .resize({ width: 1920, withoutEnlargement: true })
                        .toBuffer();
                }
                catch (err) {
                    console.error("HEIC decode failed:", err);
                    throw new Error(`Failed to decode HEIC with heic-decode: ${err.message}`);
                }
            }
            else {
                console.log("Standard image processing...");
                try {
                    imageBuffer = await (0, sharp_1.default)(file.buffer)
                        .webp({ quality: 80 })
                        .resize({ width: 1920, withoutEnlargement: true })
                        .toBuffer();
                }
                catch (err) {
                    console.error("Sharp processing failed:", err);
                    throw new Error(`Failed to process image with sharp: ${err.message}`);
                }
            }
            if (imageBuffer.length > 2 * 1024 * 1024) {
                imageBuffer = await (0, sharp_1.default)(imageBuffer)
                    .webp({ quality: 60 })
                    .resize({ width: 1280, withoutEnlargement: true })
                    .toBuffer();
            }
            fs.writeFileSync(filepath, imageBuffer);
            return `/uploads/${folder}/${filename}`;
        }
        catch (error) {
            const errorLogPath = path.join(process.cwd(), 'error.log');
            const errorMessage = `[${new Date().toISOString()}] Error processing image: ${error.message}\nStack: ${error.stack}\n\n`;
            fs.appendFileSync(errorLogPath, errorMessage);
            console.error('Error processing image:', error);
            throw new common_1.BadRequestException(`Failed to process image: ${error.message}`);
        }
    }
    async addDocumentation(mitraProductId, file, description) {
        const mitraProduct = await this.mitraProductRepository.findOne({ where: { id: mitraProductId } });
        if (!mitraProduct)
            throw new common_1.NotFoundException('Mitra Product not found');
        const imageUrl = await this.processAndSaveImage(file, 'documentation');
        const doc = this.docRepository.create({
            mitraProductId,
            imageUrl,
            description,
        });
        return this.docRepository.save(doc);
    }
    async getDocumentation(mitraProductId) {
        return this.docRepository.find({
            where: { mitraProductId },
            order: { createdAt: 'DESC' },
        });
    }
    async addPayment(mitraProductId, amount, paymentType, file, notes) {
        const mitraProduct = await this.mitraProductRepository.findOne({ where: { id: mitraProductId } });
        if (!mitraProduct)
            throw new common_1.NotFoundException('Mitra Product not found');
        const proofImageUrl = await this.processAndSaveImage(file, 'payments');
        const payment = this.paymentRepository.create({
            mitraProductId,
            amount,
            paymentType,
            proofImageUrl,
            notes,
        });
        return this.paymentRepository.save(payment);
    }
    async getPayments(mitraProductId) {
        return this.paymentRepository.find({
            where: { mitraProductId },
            order: { paymentDate: 'DESC' },
        });
    }
    async getPaymentSummary(mitraProductId) {
        const payments = await this.getPayments(mitraProductId);
        const mitraProduct = await this.mitraProductRepository.findOne({
            where: { id: mitraProductId },
            relations: ['product']
        });
        if (!mitraProduct)
            throw new common_1.NotFoundException('Mitra Product not found');
        const verifiedPayments = payments.filter(p => p.isVerified);
        const totalPaid = verifiedPayments.reduce((sum, p) => sum + Number(p.amount), 0);
        const unverifiedPayments = payments.filter(p => !p.isVerified);
        const totalPending = unverifiedPayments.reduce((sum, p) => sum + Number(p.amount), 0);
        console.log(`Summary for MitraProduct ${mitraProductId}:`);
        console.log(`- Product: ${mitraProduct.product?.name}, Price: ${mitraProduct.product?.price}, Custom: ${mitraProduct.customPrice}`);
        console.log(`- Payments: Total ${payments.length}, Verified ${verifiedPayments.length}, Paid ${totalPaid}, Pending ${totalPending}`);
        const totalPrice = Number(mitraProduct.customPrice || mitraProduct.product?.price || 0);
        const remaining = Math.max(0, totalPrice - totalPaid);
        const progress = totalPrice > 0 ? (totalPaid / totalPrice) * 100 : 0;
        return {
            totalPaid,
            totalPending,
            totalPrice,
            remaining,
            progress: Math.min(progress, 100),
            count: payments.length
        };
    }
    async verifyPayment(paymentId) {
        const payment = await this.paymentRepository.findOne({ where: { id: paymentId } });
        if (!payment)
            throw new common_1.NotFoundException('Payment not found');
        payment.isVerified = true;
        return this.paymentRepository.save(payment);
    }
    async addHealthRecord(mitraProductId, temperature, heartRate, weight, notes, recordedAt) {
        const healthIndex = (temperature >= 37.5 && temperature <= 39.5 && heartRate >= 40 && heartRate <= 80)
            ? 'Sehat'
            : 'Perlu Perhatian';
        const health = this.healthRepository.create({
            mitraProductId,
            temperature,
            heartRate,
            weight,
            healthIndex,
            notes,
            recordedAt: recordedAt || new Date()
        });
        return this.healthRepository.save(health);
    }
    async getHealthRecords(mitraProductId) {
        return this.healthRepository.find({
            where: { mitraProductId },
            order: { recordedAt: 'DESC' }
        });
    }
    async getLatestHealth(mitraProductId) {
        return this.healthRepository.findOne({
            where: { mitraProductId },
            order: { recordedAt: 'DESC' }
        });
    }
    async updateDeliveryStatus(mitraProductId, stage, location, latitude, longitude) {
        let delivery = await this.deliveryRepository.findOne({ where: { mitraProductId } });
        if (!delivery) {
            delivery = this.deliveryRepository.create({
                mitraProductId,
                currentStage: mitra_delivery_entity_1.DeliveryStage.INITIAL,
                history: []
            });
        }
        delivery.currentStage = stage;
        if (location) {
            delivery.initialLocation = location;
        }
        if (latitude !== undefined)
            delivery.latitude = latitude;
        if (longitude !== undefined)
            delivery.longitude = longitude;
        const historyEntry = { stage, timestamp: new Date() };
        if (!Array.isArray(delivery.history)) {
            delivery.history = [];
        }
        delivery.history.push(historyEntry);
        return this.deliveryRepository.save(delivery);
    }
    async getDeliveryStatus(mitraProductId) {
        const delivery = await this.deliveryRepository.findOne({ where: { mitraProductId } });
        if (!delivery) {
            return {
                currentStage: mitra_delivery_entity_1.DeliveryStage.INITIAL,
                initialLocation: '-',
                history: []
            };
        }
        return delivery;
    }
};
exports.MitraManagementService = MitraManagementService;
exports.MitraManagementService = MitraManagementService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(mitra_documentation_entity_1.MitraDocumentation)),
    __param(1, (0, typeorm_1.InjectRepository)(mitra_payment_entity_1.MitraPayment)),
    __param(2, (0, typeorm_1.InjectRepository)(mitra_product_entity_1.MitraProduct)),
    __param(3, (0, typeorm_1.InjectRepository)(mitra_health_entity_1.MitraHealth)),
    __param(4, (0, typeorm_1.InjectRepository)(mitra_delivery_entity_1.MitraDelivery)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], MitraManagementService);
//# sourceMappingURL=mitra-management.service.js.map