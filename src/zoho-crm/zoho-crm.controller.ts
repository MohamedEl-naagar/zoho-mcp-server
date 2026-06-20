import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { ZohoCrmService } from './zoho-crm.service';
import { CreateContactDto, UpdateContactDto } from './dto/contact.dto';
import { CreateLeadDto, UpdateLeadDto } from './dto/lead.dto';
import { CreateDealDto, UpdateDealDto } from './dto/deal.dto';
import { CreateAccountDto, UpdateAccountDto } from './dto/account.dto';
import { PaginationQuery, SearchQuery } from './dto/query.dto';

// ═══════════════════════════════════════════════════════════════════
//  CONTACTS
// ═══════════════════════════════════════════════════════════════════

@ApiTags('Contacts')
@Controller('contacts')
export class ContactsController {
  constructor(private readonly crm: ZohoCrmService) {}

  @Get()
  @ApiOperation({ summary: 'List all contacts (paginated)' })
  list(@Query() q: PaginationQuery) {
    const fields = q.fields ? q.fields.split(',') : undefined;
    return this.crm.listRecords('Contacts', { ...q, fields });
  }

  @Get('search')
  @ApiOperation({ summary: 'Search contacts by keyword / email / phone / criteria' })
  search(@Query() q: SearchQuery) {
    return this.crm.searchRecords('Contacts', q);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single contact by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Contact record ID' })
  getOne(@Param('id') id: string) {
    return this.crm.getRecord('Contacts', id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new contact' })
  create(@Body() dto: CreateContactDto) {
    return this.crm.createRecord('Contacts', dto as any);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a contact by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Contact record ID' })
  update(@Param('id') id: string, @Body() dto: UpdateContactDto) {
    return this.crm.updateRecord('Contacts', id, dto as any);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a contact by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Contact record ID' })
  remove(@Param('id') id: string) {
    return this.crm.deleteRecord('Contacts', id);
  }
}

// ═══════════════════════════════════════════════════════════════════
//  LEADS
// ═══════════════════════════════════════════════════════════════════

@ApiTags('Leads')
@Controller('leads')
export class LeadsController {
  constructor(private readonly crm: ZohoCrmService) {}

  @Get()
  @ApiOperation({ summary: 'List all leads (paginated)' })
  list(@Query() q: PaginationQuery) {
    const fields = q.fields ? q.fields.split(',') : undefined;
    return this.crm.listRecords('Leads', { ...q, fields });
  }

  @Get('search')
  @ApiOperation({ summary: 'Search leads by keyword / email / phone / criteria' })
  search(@Query() q: SearchQuery) {
    return this.crm.searchRecords('Leads', q);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single lead by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Lead record ID' })
  getOne(@Param('id') id: string) {
    return this.crm.getRecord('Leads', id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new lead' })
  create(@Body() dto: CreateLeadDto) {
    return this.crm.createRecord('Leads', dto as any);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a lead by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Lead record ID' })
  update(@Param('id') id: string, @Body() dto: UpdateLeadDto) {
    return this.crm.updateRecord('Leads', id, dto as any);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a lead by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Lead record ID' })
  remove(@Param('id') id: string) {
    return this.crm.deleteRecord('Leads', id);
  }
}

// ═══════════════════════════════════════════════════════════════════
//  DEALS
// ═══════════════════════════════════════════════════════════════════

@ApiTags('Deals')
@Controller('deals')
export class DealsController {
  constructor(private readonly crm: ZohoCrmService) {}

  @Get()
  @ApiOperation({ summary: 'List all deals (paginated)' })
  list(@Query() q: PaginationQuery) {
    const fields = q.fields ? q.fields.split(',') : undefined;
    return this.crm.listRecords('Deals', { ...q, fields });
  }

  @Get('search')
  @ApiOperation({ summary: 'Search deals by keyword / criteria' })
  search(@Query() q: SearchQuery) {
    return this.crm.searchRecords('Deals', q);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single deal by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Deal record ID' })
  getOne(@Param('id') id: string) {
    return this.crm.getRecord('Deals', id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new deal' })
  create(@Body() dto: CreateDealDto) {
    return this.crm.createRecord('Deals', dto as any);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a deal by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Deal record ID' })
  update(@Param('id') id: string, @Body() dto: UpdateDealDto) {
    return this.crm.updateRecord('Deals', id, dto as any);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a deal by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Deal record ID' })
  remove(@Param('id') id: string) {
    return this.crm.deleteRecord('Deals', id);
  }
}

// ═══════════════════════════════════════════════════════════════════
//  ACCOUNTS
// ═══════════════════════════════════════════════════════════════════

@ApiTags('Accounts')
@Controller('accounts')
export class AccountsController {
  constructor(private readonly crm: ZohoCrmService) {}

  @Get()
  @ApiOperation({ summary: 'List all accounts (paginated)' })
  list(@Query() q: PaginationQuery) {
    const fields = q.fields ? q.fields.split(',') : undefined;
    return this.crm.listRecords('Accounts', { ...q, fields });
  }

  @Get('search')
  @ApiOperation({ summary: 'Search accounts by keyword / criteria' })
  search(@Query() q: SearchQuery) {
    return this.crm.searchRecords('Accounts', q);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single account by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Account record ID' })
  getOne(@Param('id') id: string) {
    return this.crm.getRecord('Accounts', id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new account' })
  create(@Body() dto: CreateAccountDto) {
    return this.crm.createRecord('Accounts', dto as any);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update an account by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Account record ID' })
  update(@Param('id') id: string, @Body() dto: UpdateAccountDto) {
    return this.crm.updateRecord('Accounts', id, dto as any);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an account by ID' })
  @ApiParam({ name: 'id', description: 'Zoho CRM Account record ID' })
  remove(@Param('id') id: string) {
    return this.crm.deleteRecord('Accounts', id);
  }
}

// ═══════════════════════════════════════════════════════════════════
//  META
// ═══════════════════════════════════════════════════════════════════

@ApiTags('Meta')
@Controller('meta')
export class MetaController {
  constructor(private readonly crm: ZohoCrmService) {}

  @Get('fields/:module')
  @ApiOperation({
    summary: 'Get all fields for a CRM module',
    description:
      'Returns available field names, types, and whether they are mandatory. ' +
      'Supported modules: Contacts, Leads, Deals, Accounts, Tasks, Events, Calls',
  })
  @ApiParam({
    name: 'module',
    enum: ['Contacts', 'Leads', 'Deals', 'Accounts', 'Tasks', 'Events', 'Calls'],
  })
  getFields(@Param('module') module: string) {
    return this.crm.getModuleFields(module);
  }
}
