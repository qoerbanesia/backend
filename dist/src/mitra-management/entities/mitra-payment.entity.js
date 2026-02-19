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
exports.MitraPayment = exports.PaymentType = void 0;
const typeorm_1 = require("typeorm");
const mitra_product_entity_1 = require("../../products/mitra-product.entity");
var PaymentType;
(function (PaymentType) {
    PaymentType["TRANSFER"] = "Transfer";
    PaymentType["CASH"] = "Cash";
})(PaymentType || (exports.PaymentType = PaymentType = {}));
let MitraPayment = class MitraPayment {
    id;
    mitraProductId;
    mitraProduct;
    amount;
    paymentType;
    proofImageUrl;
    notes;
    isVerified;
    paymentDate;
};
exports.MitraPayment = MitraPayment;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], MitraPayment.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], MitraPayment.prototype, "mitraProductId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => mitra_product_entity_1.MitraProduct),
    (0, typeorm_1.JoinColumn)({ name: 'mitraProductId' }),
    __metadata("design:type", mitra_product_entity_1.MitraProduct)
], MitraPayment.prototype, "mitraProduct", void 0);
__decorate([
    (0, typeorm_1.Column)('decimal', { precision: 15, scale: 2 }),
    __metadata("design:type", Number)
], MitraPayment.prototype, "amount", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: PaymentType,
        default: PaymentType.TRANSFER,
    }),
    __metadata("design:type", String)
], MitraPayment.prototype, "paymentType", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], MitraPayment.prototype, "proofImageUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], MitraPayment.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: false }),
    __metadata("design:type", Boolean)
], MitraPayment.prototype, "isVerified", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], MitraPayment.prototype, "paymentDate", void 0);
exports.MitraPayment = MitraPayment = __decorate([
    (0, typeorm_1.Entity)('mitra_payments')
], MitraPayment);
//# sourceMappingURL=mitra-payment.entity.js.map