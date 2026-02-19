import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import express from 'express';

// Buat Express server instance
const server = express();

async function bootstrap() {
  console.log('[Passenger Bootstrap] Creating NestJS application...');
  
  const app = await NestFactory.create(
    AppModule,
    new ExpressAdapter(server),
    { 
      logger: ['error', 'warn', 'log'],
    }
  );
  
  // Enable CORS
  app.enableCors();
  
  // Global prefix (optional)
  // app.setGlobalPrefix('api');
  
  // Init without listen
  await app.init();
  
  console.log('[Passenger Bootstrap] Application ready');
}

// Start bootstrap
bootstrap().catch(err => {
  console.error('[Passenger Bootstrap] Error:', err);
  process.exit(1);
});

// Export server for Passenger
export default server;
