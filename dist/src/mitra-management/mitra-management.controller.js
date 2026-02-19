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
exports.MitraManagementController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const mitra_management_service_1 = require("./mitra-management.service");
const mitra_payment_entity_1 = require("./entities/mitra-payment.entity");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let MitraManagementController = class MitraManagementController {
    service;
    constructor(service) {
        this.service = service;
    }
    async uploadDocumentation(id, file, description) {
        try {
            return await this.service.addDocumentation(+id, file, description);
        }
        catch (error) {
            console.error('Upload Documentation Error:', error);
            throw error;
        }
    }
    async getDocumentation(id) {
        return this.service.getDocumentation(+id);
    }
    async addPayment(id, file, amount, paymentType, notes) {
        try {
            return await this.service.addPayment(+id, amount, paymentType, file, notes);
        }
        catch (error) {
            console.error('Add Payment Error:', error);
            throw error;
        }
    }
    async getPayments(id) {
        return this.service.getPayments(+id);
    }
    async getPaymentSummary(id) {
        return this.service.getPaymentSummary(+id);
    }
    async verifyPayment(id) {
        try {
            return await this.service.verifyPayment(+id);
        }
        catch (error) {
            console.error('Verify Payment Error:', error);
            throw error;
        }
    }
    async addHealthRecord(id, temperature, heartRate, weight, notes, recordedAt) {
        return this.service.addHealthRecord(+id, temperature, heartRate, weight, notes, recordedAt ? new Date(recordedAt) : undefined);
    }
    async getHealthRecords(id) {
        return this.service.getHealthRecords(+id);
    }
    async getLatestHealth(id) {
        return this.service.getLatestHealth(+id);
    }
    async updateDeliveryStatus(id, stage, location, latitude, longitude) {
        return this.service.updateDeliveryStatus(+id, stage, location, latitude, longitude);
    }
    async getDeliveryStatus(id) {
        return this.service.getDeliveryStatus(+id);
    }
};
exports.MitraManagementController = MitraManagementController;
__decorate([
    (0, common_1.Post)(':id/documentation'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        limits: { fileSize: 50 * 1024 * 1024 },
    })),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)('description')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "uploadDocumentation", null);
__decorate([
    (0, common_1.Get)(':id/documentation'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "getDocumentation", null);
__decorate([
    (0, common_1.Post)(':id/payment'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        limits: { fileSize: 50 * 1024 * 1024 },
    })),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.UploadedFile)()),
    __param(2, (0, common_1.Body)('amount')),
    __param(3, (0, common_1.Body)('paymentType')),
    __param(4, (0, common_1.Body)('notes')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Number, String, String]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "addPayment", null);
__decorate([
    (0, common_1.Get)(':id/payments'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "getPayments", null);
__decorate([
    (0, common_1.Get)(':id/payment-summary'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "getPaymentSummary", null);
__decorate([
    (0, common_1.Post)('payment/:id/verify'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "verifyPayment", null);
__decorate([
    (0, common_1.Post)(':id/health'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('temperature')),
    __param(2, (0, common_1.Body)('heartRate')),
    __param(3, (0, common_1.Body)('weight')),
    __param(4, (0, common_1.Body)('notes')),
    __param(5, (0, common_1.Body)('recordedAt')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Number, Number, String, String]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "addHealthRecord", null);
__decorate([
    (0, common_1.Get)(':id/health'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "getHealthRecords", null);
__decorate([
    (0, common_1.Get)(':id/health/latest'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "getLatestHealth", null);
__decorate([
    (0, common_1.Post)(':id/delivery'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('stage')),
    __param(2, (0, common_1.Body)('location')),
    __param(3, (0, common_1.Body)('latitude')),
    __param(4, (0, common_1.Body)('longitude')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String, Number, Number]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "updateDeliveryStatus", null);
__decorate([
    (0, common_1.Get)(':id/delivery'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MitraManagementController.prototype, "getDeliveryStatus", null);
exports.MitraManagementController = MitraManagementController = __decorate([
    (0, common_1.Controller)('mitra-management'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [mitra_management_service_1.MitraManagementService])
], MitraManagementController);
//# sourceMappingURL=mitra-management.controller.js.map