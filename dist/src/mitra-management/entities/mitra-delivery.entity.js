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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MitraDelivery = exports.DeliveryStage = void 0;
const typeorm_1 = require("typeorm");
const mitra_product_entity_1 = require("../../products/mitra-product.entity");
var DeliveryStage;
(function (DeliveryStage) {
    DeliveryStage["INITIAL"] = "INITIAL";
    DeliveryStage["PREPARED"] = "PREPARED";
    DeliveryStage["IN_TRANSIT"] = "IN_TRANSIT";
    DeliveryStage["ARRIVED"] = "ARRIVED";
})(DeliveryStage || (exports.DeliveryStage = DeliveryStage = {}));
let MitraDelivery = class MitraDelivery {
    id;
    mitraProductId;
    mitraProduct;
    currentStage;
    initialLocation;
    latitude;
    longitude;
    history;
    createdAt;
    updatedAt;
};
exports.MitraDelivery = MitraDelivery;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], MitraDelivery.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], MitraDelivery.prototype, "mitraProductId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => mitra_product_entity_1.MitraProduct),
    (0, typeorm_1.JoinColumn)({ name: 'mitraProductId' }),
    __metadata("design:type", mitra_product_entity_1.MitraProduct)
], MitraDelivery.prototype, "mitraProduct", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: DeliveryStage,
        default: DeliveryStage.INITIAL,
    }),
    __metadata("design:type", String)
], MitraDelivery.prototype, "currentStage", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], MitraDelivery.prototype, "initialLocation", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'double', nullable: true }),
    __metadata("design:type", Number)
], MitraDelivery.prototype, "latitude", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'double', nullable: true }),
    __metadata("design:type", Number)
], MitraDelivery.prototype, "longitude", void 0);
__decorate([
    (0, typeorm_1.Column)('simple-json', { nullable: true }),
    __metadata("design:type", Array)
], MitraDelivery.prototype, "history", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], MitraDelivery.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], MitraDelivery.prototype, "updatedAt", void 0);
exports.MitraDelivery = MitraDelivery = __decorate([
    (0, typeorm_1.Entity)('mitra_delivery_status')
], MitraDelivery);
//# sourceMappingURL=mitra-delivery.entity.js.map