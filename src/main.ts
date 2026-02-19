import { webcrypto } from 'crypto';
(global as any).crypto = webcrypto;

import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import express from 'express';
import path from 'path';

const isPassenger =
  typeof (global as any).PhusionPassenger !== 'undefined';

if (isPassenger) {
  const server = express();

  /**
   * =====================================================
   * 1️⃣ SERVE STATIC UPLOADS (WAJIB)
   * =====================================================
   * Pastikan file ada di:
   * /home/USERNAME/public_html/uploads
   */
  server.use(
    '/uploads',
    express.static(
      path.join(process.env.HOME || '', 'public_html', 'uploads'),
    ),
  );

  /**
   * =====================================================
   * 2️⃣ CSP (opsional, tapi aman)
   * =====================================================
   */
  server.use((req, res, next) => {
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "img-src 'self' data: https:",
        "manifest-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
        "style-src 'self' 'unsafe-inline'",
      ].join('; '),
    );
    next();
  });

  async function bootstrap() {
    const app = await NestFactory.create(
      AppModule,
      new ExpressAdapter(server),
    );

    app.enableCors();
    app.setGlobalPrefix('api');

    await app.init();
    console.log('[Passenger] Application initialized');
  }

  bootstrap();
  module.exports = server;

} else {
  async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    app.enableCors();
    app.setGlobalPrefix('api');

    /**
     * =====================================================
     * 3️⃣ SERVE STATIC UPLOADS (MODE DEV / VPS)
     * =====================================================
     */
    app.use(
      '/uploads',
      express.static(
        path.join(process.cwd(), 'public_html', 'uploads'),
      ),
    );

    const port = process.env.PORT || 3000;
    await app.listen(port, '127.0.0.1');

    console.log(
      `Application is running on: http://127.0.0.1:${port}`,
    );
  }

  bootstrap();
}
