import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'warn', 'error', 'debug'],
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: false,
    }),
  );

  // Allow AI clients to connect from any origin
  app.enableCors();

  // ── Swagger / OpenAPI ──────────────────────────────────────────────
  const config = new DocumentBuilder()
    .setTitle('Zoho CRM MCP Server')
    .setDescription(
      'REST API for Zoho CRM — Contacts, Leads, Deals, Accounts.\n\n' +
      '**MCP endpoints** (for AI agents):\n' +
      '- `POST /mcp` — JSON-RPC tool invocations\n' +
      '- `GET  /sse` — Server-Sent Events stream',
    )
    .setVersion('1.0.0')
    .addTag('Contacts', 'Manage Zoho CRM Contacts')
    .addTag('Leads', 'Manage Zoho CRM Leads')
    .addTag('Deals', 'Manage Zoho CRM Deals (Opportunities)')
    .addTag('Accounts', 'Manage Zoho CRM Accounts (Companies)')
    .addTag('Meta', 'Server health & module metadata')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  const logger = new Logger('Bootstrap');
  logger.log(`🚀 Zoho CRM MCP Server running on http://localhost:${port}`);
  logger.log(`📖 Swagger UI:    http://localhost:${port}/api`);
  logger.log(`📡 MCP endpoint:  http://localhost:${port}/mcp`);
  logger.log(`🔌 SSE stream:    http://localhost:${port}/sse`);
}

bootstrap();
