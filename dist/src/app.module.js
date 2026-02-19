"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const articles_module_1 = require("./articles/articles.module");
const uploads_module_1 = require("./uploads/uploads.module");
const page_content_module_1 = require("./page-content/page-content.module");
const banners_module_1 = require("./banners/banners.module");
const products_module_1 = require("./products/products.module");
const contacts_module_1 = require("./contacts/contacts.module");
const transactions_module_1 = require("./transactions/transactions.module");
const reports_module_1 = require("./reports/reports.module");
const config_1 = require("@nestjs/config");
const serve_static_1 = require("@nestjs/serve-static");
const path_1 = require("path");
const user_entity_1 = require("./users/user.entity");
const article_entity_1 = require("./articles/article.entity");
const page_content_entity_1 = require("./page-content/page-content.entity");
const banner_entity_1 = require("./banners/banner.entity");
const product_entity_1 = require("./products/product.entity");
const contact_entity_1 = require("./contacts/contact.entity");
const transaction_entity_1 = require("./transactions/transaction.entity");
const mitra_product_entity_1 = require("./products/mitra-product.entity");
const notification_entity_1 = require("./notifications/notification.entity");
const notifications_module_1 = require("./notifications/notifications.module");
const address_entity_1 = require("./addresses/address.entity");
const addresses_module_1 = require("./addresses/addresses.module");
const mitra_management_module_1 = require("./mitra-management/mitra-management.module");
const mitra_documentation_entity_1 = require("./mitra-management/entities/mitra-documentation.entity");
const mitra_payment_entity_1 = require("./mitra-management/entities/mitra-payment.entity");
const mitra_health_entity_1 = require("./mitra-management/entities/mitra-health.entity");
const mitra_delivery_entity_1 = require("./mitra-management/entities/mitra-delivery.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, '..', 'client'),
                exclude: ['/api/(.*)'],
            }),
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, '..', 'uploads'),
                serveRoot: '/uploads',
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    type: 'mysql',
                    host: configService.get('DB_HOST', 'localhost'),
                    port: configService.get('DB_PORT', 3306),
                    username: configService.get('DB_USERNAME', 'root'),
                    password: configService.get('DB_PASSWORD', ''),
                    database: configService.get('DB_DATABASE', 'qoerbanesia'),
                    entities: [user_entity_1.User, article_entity_1.Article, page_content_entity_1.PageContent, banner_entity_1.Banner, product_entity_1.Product, contact_entity_1.ContactCard, contact_entity_1.MapLocation, transaction_entity_1.Transaction, mitra_product_entity_1.MitraProduct, notification_entity_1.Notification, mitra_documentation_entity_1.MitraDocumentation, mitra_payment_entity_1.MitraPayment, mitra_health_entity_1.MitraHealth, mitra_delivery_entity_1.MitraDelivery, address_entity_1.Address],
                    synchronize: true,
                    timezone: '+07:00',
                }),
            }),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            articles_module_1.ArticlesModule,
            uploads_module_1.UploadsModule,
            page_content_module_1.PageContentModule,
            banners_module_1.BannersModule,
            products_module_1.ProductsModule,
            contacts_module_1.ContactsModule,
            transactions_module_1.TransactionsModule,
            reports_module_1.ReportsModule,
            notifications_module_1.NotificationsModule,
            mitra_management_module_1.MitraManagementModule,
            addresses_module_1.AddressesModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map