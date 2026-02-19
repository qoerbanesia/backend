import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ArticlesModule } from './articles/articles.module';
import { UploadsModule } from './uploads/uploads.module';
import { PageContentModule } from './page-content/page-content.module';
import { BannersModule } from './banners/banners.module';
import { ProductsModule } from './products/products.module';
import { ContactsModule } from './contacts/contacts.module';
import { TransactionsModule } from './transactions/transactions.module';
import { ReportsModule } from './reports/reports.module';

import { User } from './users/user.entity';
import { Article } from './articles/article.entity';
import { PageContent } from './page-content/page-content.entity';
import { Banner } from './banners/banner.entity';
import { Product } from './products/product.entity';
import { ContactCard, MapLocation } from './contacts/contact.entity';
import { Transaction } from './transactions/transaction.entity';

@Module({
  imports: [
    // Config ENV
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // ============================
    // Static Upload Folder
    // ============================
    ServeStaticModule.forRoot({
        rootPath: join(__dirname, '..', 'client'),    }),

 
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],

      useFactory: (configService: ConfigService) => ({
        type: 'mysql',

        host: configService.get<string>('DB_HOST', 'localhost'),
        port: configService.get<number>('DB_PORT', 3306),

        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),

        database: configService.get<string>('DB_DATABASE'),

        entities: [
          User,
          Article,
          PageContent,
          Banner,
          Product,
          ContactCard,
          MapLocation,
          Transaction,
        ],

        synchronize: false, // Wajib false di production
        logging: false,
      }),
    }),

    // ============================
    // Modules
    // ============================
    AuthModule,
    UsersModule,
    ArticlesModule,
    UploadsModule,
    PageContentModule,
    BannersModule,
    ProductsModule,
    ContactsModule,
    TransactionsModule,
    ReportsModule,
  ],
})
export class AppModule {}
