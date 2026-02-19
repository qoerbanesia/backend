"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MitraManagementModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mitra_management_controller_1 = require("./mitra-management.controller");
const mitra_management_service_1 = require("./mitra-management.service");
const mitra_documentation_entity_1 = require("./entities/mitra-documentation.entity");
const mitra_payment_entity_1 = require("./entities/mitra-payment.entity");
const mitra_product_entity_1 = require("../products/mitra-product.entity");
const mitra_health_entity_1 = require("./entities/mitra-health.entity");
const mitra_delivery_entity_1 = require("./entities/mitra-delivery.entity");
const products_module_1 = require("../products/products.module");
let MitraManagementModule = class MitraManagementModule {
};
exports.MitraManagementModule = MitraManagementModule;
exports.MitraManagementModule = MitraManagementModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                mitra_documentation_entity_1.MitraDocumentation,
                mitra_payment_entity_1.MitraPayment,
                mitra_product_entity_1.MitraProduct,
                mitra_health_entity_1.MitraHealth,
                mitra_delivery_entity_1.MitraDelivery,
            ]),
            products_module_1.ProductsModule,
        ],
        controllers: [mitra_management_controller_1.MitraManagementController],
        providers: [mitra_management_service_1.MitraManagementService],
    })
], MitraManagementModule);
//# sourceMappingURL=mitra-management.module.js.map