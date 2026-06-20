import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { McpModule } from '@rekog/mcp-nest';
import { ZohoCrmService } from './zoho-crm.service';
import { ZohoCrmTools } from './zoho-crm.tools';
import {
  ContactsController,
  LeadsController,
  DealsController,
  AccountsController,
  MetaController,
} from './zoho-crm.controller';

@Module({
  imports: [
    HttpModule,
    McpModule.forFeature(
      [ZohoCrmTools],
      process.env.MCP_SERVER_NAME ?? 'zoho-crm-mcp',
    ),
  ],
  controllers: [
    ContactsController,
    LeadsController,
    DealsController,
    AccountsController,
    MetaController,
  ],
  providers: [ZohoCrmService, ZohoCrmTools],
  exports: [ZohoCrmService, ZohoCrmTools],
})
export class ZohoCrmModule {}
