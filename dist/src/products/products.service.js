"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const product_entity_1 = require("./product.entity");
const mitra_product_entity_1 = require("./mitra-product.entity");
const notifications_service_1 = require("../notifications/notifications.service");
const mitra_payment_entity_1 = require("../mitra-management/entities/mitra-payment.entity");
const mitra_health_entity_1 = require("../mitra-management/entities/mitra-health.entity");
const mitra_documentation_entity_1 = require("../mitra-management/entities/mitra-documentation.entity");
const mitra_delivery_entity_1 = require("../mitra-management/entities/mitra-delivery.entity");
let ProductsService = class ProductsService {
    productsRepository;
    mitraProductRepository;
    mitraPaymentRepository;
    mitraHealthRepository;
    mitraDocumentationRepository;
    mitraDeliveryRepository;
    notificationsService;
    constructor(productsRepository, mitraProductRepository, mitraPaymentRepository, mitraHealthRepository, mitraDocumentationRepository, mitraDeliveryRepository, notificationsService) {
        this.productsRepository = productsRepository;
        this.mitraProductRepository = mitraProductRepository;
        this.mitraPaymentRepository = mitraPaymentRepository;
        this.mitraHealthRepository = mitraHealthRepository;
        this.mitraDocumentationRepository = mitraDocumentationRepository;
        this.mitraDeliveryRepository = mitraDeliveryRepository;
        this.notificationsService = notificationsService;
    }
    async findAll() {
        const products = await this.productsRepository.find();
        const assignments = await this.mitraProductRepository.find({ select: ['productId'] });
        const assignedIds = new Set(assignments.map(a => a.productId));
        return products.map(p => {
            if (assignedIds.has(p.id)) {
                p.status = 'Sold';
            }
            return p;
        });
    }
    findOne(id) {
        return this.productsRepository.findOneBy({ id });
    }
    async create(product) {
        const newProduct = this.productsRepository.create(product);
        return this.productsRepository.save(newProduct);
    }
    async update(id, product) {
        await this.productsRepository.update(id, product);
        return this.productsRepository.findOneBy({ id });
    }
    async remove(id) {
        await this.productsRepository.delete(id);
    }
    async saveAll(products) {
        for (const product of products) {
            if (product.id) {
                await this.productsRepository.update(product.id, product);
            }
            else {
                const newProduct = this.productsRepository.create(product);
                await this.productsRepository.save(newProduct);
            }
        }
    }
    async assignProductToMitra(mitraId, productId) {
        const existing = await this.mitraProductRepository.findOne({
            where: { mitraId, productId },
        });
        if (existing) {
            return existing;
        }
        const isAssigned = await this.mitraProductRepository.findOne({ where: { productId } });
        if (isAssigned) {
            throw new common_1.BadRequestException('Produk ini sudah ditugaskan ke mitra lain.');
        }
        const mitraProduct = this.mitraProductRepository.create({
            mitraId,
            productId,
            customPrice: undefined,
            customStock: 0,
            isActive: true,
        });
        await this.productsRepository.update(productId, { status: 'Sold' });
        return this.mitraProductRepository.save(mitraProduct);
    }
    async getMitraProducts(mitraId) {
        return this.mitraProductRepository.find({
            where: { mitraId, isActive: true },
            relations: ['product'],
        });
    }
    async getAllMitraProducts(mitraId) {
        return this.mitraProductRepository.find({
            where: { mitraId },
            relations: ['product'],
        });
    }
    async updateMitraProduct(id, updateData) {
        await this.mitraProductRepository.update(id, updateData);
        const updated = await this.mitraProductRepository.findOne({ where: { id }, relations: ['product'] });
        if (updated) {
            let message = `Produk ${updated.product.name} telah diperbarui oleh Admin.`;
            if (updateData.customPrice)
                message += ` Harga baru: ${updateData.customPrice}.`;
            if (updateData.customStock)
                message += ` Stok: ${updateData.customStock}.`;
            await this.notificationsService.create(updated.mitraId, 'Update Produk Mitra', message, 'info');
        }
        return updated;
    }
    async removeMitraProduct(id) {
        try {
            console.log(`[removeMitraProduct] Attempting to remove mitra product with id: ${id}`);
            const mitraProduct = await this.mitraProductRepository.findOne({
                where: { id },
                relations: ['product']
            });
            if (!mitraProduct) {
                console.error(`[removeMitraProduct] Mitra product with id ${id} not found`);
                throw new common_1.BadRequestException(`Produk mitra dengan id ${id} tidak ditemukan`);
            }
            console.log(`[removeMitraProduct] Found mitra product:`, {
                id: mitraProduct.id,
                mitraId: mitraProduct.mitraId,
                productId: mitraProduct.productId,
                hasProduct: !!mitraProduct.product
            });
            console.log(`[removeMitraProduct] Deleting related payments...`);
            const paymentsDeleted = await this.mitraPaymentRepository.delete({ mitraProductId: id });
            console.log(`[removeMitraProduct] Deleted ${paymentsDeleted.affected || 0} payments`);
            console.log(`[removeMitraProduct] Deleting related health records...`);
            const healthDeleted = await this.mitraHealthRepository.delete({ mitraProductId: id });
            console.log(`[removeMitraProduct] Deleted ${healthDeleted.affected || 0} health records`);
            console.log(`[removeMitraProduct] Deleting related documentation...`);
            const docsDeleted = await this.mitraDocumentationRepository.delete({ mitraProductId: id });
            console.log(`[removeMitraProduct] Deleted ${docsDeleted.affected || 0} documentation records`);
            console.log(`[removeMitraProduct] Deleting related deliveries...`);
            const deliveriesDeleted = await this.mitraDeliveryRepository.delete({ mitraProductId: id });
            console.log(`[removeMitraProduct] Deleted ${deliveriesDeleted.affected || 0} delivery records`);
            const product = await this.productsRepository.findOne({
                where: { id: mitraProduct.productId }
            });
            if (!product) {
                console.error(`[removeMitraProduct] Product ${mitraProduct.productId} not found, but mitra product exists`);
                await this.mitraProductRepository.delete(id);
                console.log(`[removeMitraProduct] Deleted orphaned mitra product ${id}`);
                return;
            }
            console.log(`[removeMitraProduct] Updating product ${mitraProduct.productId} status to Available`);
            const updateResult = await this.productsRepository.update(mitraProduct.productId, { status: 'Available' });
            console.log(`[removeMitraProduct] Update result:`, updateResult);
            console.log(`[removeMitraProduct] Deleting mitra product ${id}`);
            const deleteResult = await this.mitraProductRepository.delete(id);
            console.log(`[removeMitraProduct] Delete result:`, deleteResult);
            console.log(`[removeMitraProduct] Successfully removed mitra product ${id}`);
        }
        catch (error) {
            console.error(`[removeMitraProduct] Error removing mitra product ${id}:`, {
                message: error.message,
                stack: error.stack,
                name: error.name
            });
            throw error;
        }
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __param(1, (0, typeorm_1.InjectRepository)(mitra_product_entity_1.MitraProduct)),
    __param(2, (0, typeorm_1.InjectRepository)(mitra_payment_entity_1.MitraPayment)),
    __param(3, (0, typeorm_1.InjectRepository)(mitra_health_entity_1.MitraHealth)),
    __param(4, (0, typeorm_1.InjectRepository)(mitra_documentation_entity_1.MitraDocumentation)),
    __param(5, (0, typeorm_1.InjectRepository)(mitra_delivery_entity_1.MitraDelivery)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        notifications_service_1.NotificationsService])
], ProductsService);
//# sourceMappingURL=products.service.js.map