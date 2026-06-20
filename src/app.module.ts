import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { McpModule } from '@rekog/mcp-nest';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ZohoAuthModule } from './zoho-auth/zoho-auth.module';
import { ZohoCrmModule } from './zoho-crm/zoho-crm.module';

@Module({
  imports: [
    // Load .env / environment variables globally
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // MCP server — exposes HTTP+SSE transport at /mcp
    McpModule.forRoot({
      name: process.env.MCP_SERVER_NAME ?? 'zoho-crm-mcp',
      version: process.env.MCP_SERVER_VERSION ?? '1.0.0',
    }),

    // Zoho OAuth2 token management (global)
    ZohoAuthModule,

    // Zoho CRM tools
    ZohoCrmModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
