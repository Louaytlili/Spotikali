import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS for frontend connection
  app.enableCors({
    origin: ['http://localhost:4200', 'http://127.0.0.1:4200'], // Angular dev server
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  // Enable global validation pipes
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Add global prefix for API routes
  app.setGlobalPrefix('api');
  
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  
  logger.log(`🎵 Spotikali Backend running on: http://localhost:${port}`);
  logger.log(`🔐 Auth endpoints available at: http://localhost:${port}/api/auth`);
  logger.log(`📋 Available auth routes:`);
  logger.log(`   • POST /api/auth/signup - Register new user`);
  logger.log(`   • POST /api/auth/login - User login`);
  logger.log(`   • GET /api/auth/profile - Get user profile (protected)`);
  logger.log(`   • POST /api/auth/validate - Validate JWT token`);
}

bootstrap().catch((error) => {
  const logger = new Logger('Bootstrap');
  logger.error('💥 Failed to start server:', error);
  process.exit(1);
});
