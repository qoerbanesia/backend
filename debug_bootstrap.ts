import { NestFactory } from '@nestjs/core';
import { AppModule } from './src/app.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    await app.listen(3000);
    console.log('Started successfully');
  } catch (err) {
    console.error('CRITICAL ERROR DURING BOOTSTRAP:');
    console.error(err);
    process.exit(1);
  }
}
bootstrap();
