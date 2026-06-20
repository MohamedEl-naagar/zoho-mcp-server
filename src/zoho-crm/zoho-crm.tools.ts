import { Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import { z } from 'zod';
import { ZohoCrmService } from './zoho-crm.service';

/**
 * ZohoCrmTools
 *
 * Exposes Zoho CRM operations as MCP tools that any AI agent can invoke.
 * Each tool maps to a Zoho CRM module (Contacts, Leads, Deals, Accounts)
 * and covers list, get, create, update, delete, and search operations.
 */
@Injectable()
export class ZohoCrmTools {
  constructor(private readonly crmService: ZohoCrmService) {}

  // ═══════════════════════════════════════════════════════════════════
  //  CONTACTS
  // ═══════════════════════════════════════════════════════════════════

  @Tool({
    name: 'crm_list_contacts',
    description:
      'List contacts from Zoho CRM with optional pagination and field selection.',
    parameters: z.object({
      page: z.number().int().positive().default(1).describe('Page number'),
      per_page: z
        .number()
        .int()
        .min(1)
        .max(200)
        .default(20)
        .describe('Records per page (max 200)'),
      fields: z
        .array(z.string())
        .optional()
        .describe(
          'Specific fields to return e.g. ["First_Name","Last_Name","Email"]',
        ),
      sort_by: z.string().optional().describe('Field name to sort by'),
      sort_order: z
        .enum(['asc', 'desc'])
        .optional()
        .describe('Sort direction'),
    }),
  })
  async listContacts(params: {
    page?: number;
    per_page?: number;
    fields?: string[];
    sort_by?: string;
    sort_order?: 'asc' | 'desc';
  }) {
    const records = await this.crmService.listRecords('Contacts', params);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ module: 'Contacts', count: records.length, records }, null, 2),
        },
      ],
    };
  }

  @Tool({
    name: 'crm_get_contact',
    description: 'Retrieve a single Zoho CRM contact by its record ID.',
    parameters: z.object({
      id: z.string().describe('The Zoho CRM Contact record ID'),
    }),
  })
  async getContact(params: { id: string }) {
    const record = await this.crmService.getRecord('Contacts', params.id);
    return {
      content: [
        {
          type: 'text',
          text: record
            ? JSON.stringify(record, null, 2)
            : `No contact found with ID ${params.id}`,
        },
      ],
    };
  }

  @Tool({
    name: 'crm_create_contact',
    description:
      'Create a new contact in Zoho CRM. Required fields: Last_Name.',
    parameters: z.object({
      Last_Name: z.string().describe('Contact last name (required)'),
      First_Name: z.string().optional().describe('Contact first name'),
      Email: z.string().email().optional().describe('Primary email address'),
      Phone: z.string().optional().describe('Phone number'),
      Mobile: z.string().optional().describe('Mobile number'),
      Account_Name: z
        .string()
        .optional()
        .describe('Associated account/company name'),
      Title: z.string().optional().describe('Job title'),
      Department: z.string().optional().describe('Department'),
      Lead_Source: z.string().optional().describe('How the contact was sourced'),
      Description: z.string().optional().describe('Notes or description'),
    }),
  })
  async createContact(params: Record<string, unknown>) {
    const result = await this.crmService.createRecord('Contacts', params);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  }

  @Tool({
    name: 'crm_update_contact',
    description: 'Update an existing Zoho CRM contact by record ID.',
    parameters: z.object({
      id: z.string().describe('The Zoho CRM Contact record ID to update'),
      First_Name: z.string().optional(),
      Last_Name: z.string().optional(),
      Email: z.string().email().optional(),
      Phone: z.string().optional(),
      Mobile: z.string().optional(),
      Account_Name: z.string().optional(),
      Title: z.string().optional(),
      Department: z.string().optional(),
      Lead_Source: z.string().optional(),
      Description: z.string().optional(),
    }),
  })
  async updateContact(params: { id: string; [key: string]: unknown }) {
    const { id, ...payload } = params;
    const result = await this.crmService.updateRecord('Contacts', id, payload);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_delete_contact',
    description: 'Delete a Zoho CRM contact by record ID.',
    parameters: z.object({
      id: z.string().describe('The Zoho CRM Contact record ID to delete'),
    }),
  })
  async deleteContact(params: { id: string }) {
    const result = await this.crmService.deleteRecord('Contacts', params.id);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_search_contacts',
    description:
      'Search contacts in Zoho CRM by keyword, email, phone, or COQL criteria.',
    parameters: z.object({
      word: z
        .string()
        .optional()
        .describe('Free-text keyword to search across all fields'),
      email: z.string().email().optional().describe('Search by exact email'),
      phone: z.string().optional().describe('Search by phone number'),
      criteria: z
        .string()
        .optional()
        .describe(
          'COQL criteria string e.g. "(Last_Name:equals:Smith)AND(Email:starts_with:john)"',
        ),
      page: z.number().int().positive().default(1),
      per_page: z.number().int().min(1).max(200).default(20),
    }),
  })
  async searchContacts(params: {
    word?: string;
    email?: string;
    phone?: string;
    criteria?: string;
    page?: number;
    per_page?: number;
  }) {
    const records = await this.crmService.searchRecords('Contacts', params);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            { module: 'Contacts', count: records.length, records },
            null,
            2,
          ),
        },
      ],
    };
  }

  // ═══════════════════════════════════════════════════════════════════
  //  LEADS
  // ═══════════════════════════════════════════════════════════════════

  @Tool({
    name: 'crm_list_leads',
    description: 'List leads from Zoho CRM with optional pagination.',
    parameters: z.object({
      page: z.number().int().positive().default(1),
      per_page: z.number().int().min(1).max(200).default(20),
      fields: z.array(z.string()).optional(),
      sort_by: z.string().optional(),
      sort_order: z.enum(['asc', 'desc']).optional(),
    }),
  })
  async listLeads(params: {
    page?: number;
    per_page?: number;
    fields?: string[];
    sort_by?: string;
    sort_order?: 'asc' | 'desc';
  }) {
    const records = await this.crmService.listRecords('Leads', params);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ module: 'Leads', count: records.length, records }, null, 2),
        },
      ],
    };
  }

  @Tool({
    name: 'crm_get_lead',
    description: 'Retrieve a single Zoho CRM lead by its record ID.',
    parameters: z.object({
      id: z.string().describe('The Zoho CRM Lead record ID'),
    }),
  })
  async getLead(params: { id: string }) {
    const record = await this.crmService.getRecord('Leads', params.id);
    return {
      content: [
        {
          type: 'text',
          text: record
            ? JSON.stringify(record, null, 2)
            : `No lead found with ID ${params.id}`,
        },
      ],
    };
  }

  @Tool({
    name: 'crm_create_lead',
    description: 'Create a new lead in Zoho CRM. Required fields: Last_Name, Company.',
    parameters: z.object({
      Last_Name: z.string().describe('Lead last name (required)'),
      Company: z.string().describe('Company name (required)'),
      First_Name: z.string().optional(),
      Email: z.string().email().optional(),
      Phone: z.string().optional(),
      Mobile: z.string().optional(),
      Lead_Source: z.string().optional(),
      Lead_Status: z.string().optional(),
      Industry: z.string().optional(),
      Annual_Revenue: z.number().optional(),
      No_of_Employees: z.number().int().optional(),
      Rating: z.string().optional(),
      Website: z.string().optional(),
      Description: z.string().optional(),
    }),
  })
  async createLead(params: Record<string, unknown>) {
    const result = await this.crmService.createRecord('Leads', params);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_update_lead',
    description: 'Update an existing Zoho CRM lead by record ID.',
    parameters: z.object({
      id: z.string().describe('Lead record ID'),
      Last_Name: z.string().optional(),
      Company: z.string().optional(),
      First_Name: z.string().optional(),
      Email: z.string().email().optional(),
      Phone: z.string().optional(),
      Lead_Status: z.string().optional(),
      Industry: z.string().optional(),
      Annual_Revenue: z.number().optional(),
      Description: z.string().optional(),
    }),
  })
  async updateLead(params: { id: string; [key: string]: unknown }) {
    const { id, ...payload } = params;
    const result = await this.crmService.updateRecord('Leads', id, payload);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_delete_lead',
    description: 'Delete a Zoho CRM lead by record ID.',
    parameters: z.object({
      id: z.string().describe('The Zoho CRM Lead record ID to delete'),
    }),
  })
  async deleteLead(params: { id: string }) {
    const result = await this.crmService.deleteRecord('Leads', params.id);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_search_leads',
    description: 'Search leads in Zoho CRM by keyword, email, phone, or criteria.',
    parameters: z.object({
      word: z.string().optional(),
      email: z.string().email().optional(),
      phone: z.string().optional(),
      criteria: z.string().optional(),
      page: z.number().int().positive().default(1),
      per_page: z.number().int().min(1).max(200).default(20),
    }),
  })
  async searchLeads(params: {
    word?: string;
    email?: string;
    phone?: string;
    criteria?: string;
    page?: number;
    per_page?: number;
  }) {
    const records = await this.crmService.searchRecords('Leads', params);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ module: 'Leads', count: records.length, records }, null, 2),
        },
      ],
    };
  }

  // ═══════════════════════════════════════════════════════════════════
  //  DEALS
  // ═══════════════════════════════════════════════════════════════════

  @Tool({
    name: 'crm_list_deals',
    description: 'List deals (opportunities) from Zoho CRM.',
    parameters: z.object({
      page: z.number().int().positive().default(1),
      per_page: z.number().int().min(1).max(200).default(20),
      fields: z.array(z.string()).optional(),
      sort_by: z.string().optional(),
      sort_order: z.enum(['asc', 'desc']).optional(),
    }),
  })
  async listDeals(params: {
    page?: number;
    per_page?: number;
    fields?: string[];
    sort_by?: string;
    sort_order?: 'asc' | 'desc';
  }) {
    const records = await this.crmService.listRecords('Deals', params);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ module: 'Deals', count: records.length, records }, null, 2),
        },
      ],
    };
  }

  @Tool({
    name: 'crm_get_deal',
    description: 'Retrieve a single Zoho CRM deal by its record ID.',
    parameters: z.object({
      id: z.string().describe('The Zoho CRM Deal record ID'),
    }),
  })
  async getDeal(params: { id: string }) {
    const record = await this.crmService.getRecord('Deals', params.id);
    return {
      content: [
        {
          type: 'text',
          text: record
            ? JSON.stringify(record, null, 2)
            : `No deal found with ID ${params.id}`,
        },
      ],
    };
  }

  @Tool({
    name: 'crm_create_deal',
    description:
      'Create a new deal in Zoho CRM. Required: Deal_Name, Stage, Closing_Date.',
    parameters: z.object({
      Deal_Name: z.string().describe('Deal name (required)'),
      Stage: z
        .string()
        .describe(
          'Deal stage e.g. "Qualification", "Proposal/Price Quote", "Closed Won"',
        ),
      Closing_Date: z
        .string()
        .describe('Expected close date in YYYY-MM-DD format'),
      Amount: z.number().optional().describe('Deal value'),
      Account_Name: z.string().optional().describe('Associated account name'),
      Contact_Name: z.string().optional(),
      Lead_Source: z.string().optional(),
      Probability: z
        .number()
        .min(0)
        .max(100)
        .optional()
        .describe('Win probability (0-100)'),
      Description: z.string().optional(),
    }),
  })
  async createDeal(params: Record<string, unknown>) {
    const result = await this.crmService.createRecord('Deals', params);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_update_deal',
    description: 'Update an existing Zoho CRM deal by record ID.',
    parameters: z.object({
      id: z.string().describe('Deal record ID'),
      Deal_Name: z.string().optional(),
      Stage: z.string().optional(),
      Closing_Date: z.string().optional(),
      Amount: z.number().optional(),
      Probability: z.number().min(0).max(100).optional(),
      Description: z.string().optional(),
    }),
  })
  async updateDeal(params: { id: string; [key: string]: unknown }) {
    const { id, ...payload } = params;
    const result = await this.crmService.updateRecord('Deals', id, payload);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_delete_deal',
    description: 'Delete a Zoho CRM deal by record ID.',
    parameters: z.object({
      id: z.string().describe('The Zoho CRM Deal record ID to delete'),
    }),
  })
  async deleteDeal(params: { id: string }) {
    const result = await this.crmService.deleteRecord('Deals', params.id);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_search_deals',
    description: 'Search deals in Zoho CRM.',
    parameters: z.object({
      word: z.string().optional(),
      criteria: z.string().optional(),
      page: z.number().int().positive().default(1),
      per_page: z.number().int().min(1).max(200).default(20),
    }),
  })
  async searchDeals(params: {
    word?: string;
    criteria?: string;
    page?: number;
    per_page?: number;
  }) {
    const records = await this.crmService.searchRecords('Deals', params);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ module: 'Deals', count: records.length, records }, null, 2),
        },
      ],
    };
  }

  // ═══════════════════════════════════════════════════════════════════
  //  ACCOUNTS
  // ═══════════════════════════════════════════════════════════════════

  @Tool({
    name: 'crm_list_accounts',
    description: 'List accounts (companies) from Zoho CRM.',
    parameters: z.object({
      page: z.number().int().positive().default(1),
      per_page: z.number().int().min(1).max(200).default(20),
      fields: z.array(z.string()).optional(),
      sort_by: z.string().optional(),
      sort_order: z.enum(['asc', 'desc']).optional(),
    }),
  })
  async listAccounts(params: {
    page?: number;
    per_page?: number;
    fields?: string[];
    sort_by?: string;
    sort_order?: 'asc' | 'desc';
  }) {
    const records = await this.crmService.listRecords('Accounts', params);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ module: 'Accounts', count: records.length, records }, null, 2),
        },
      ],
    };
  }

  @Tool({
    name: 'crm_get_account',
    description: 'Retrieve a single Zoho CRM account by its record ID.',
    parameters: z.object({
      id: z.string().describe('The Zoho CRM Account record ID'),
    }),
  })
  async getAccount(params: { id: string }) {
    const record = await this.crmService.getRecord('Accounts', params.id);
    return {
      content: [
        {
          type: 'text',
          text: record
            ? JSON.stringify(record, null, 2)
            : `No account found with ID ${params.id}`,
        },
      ],
    };
  }

  @Tool({
    name: 'crm_create_account',
    description: 'Create a new account in Zoho CRM. Required: Account_Name.',
    parameters: z.object({
      Account_Name: z.string().describe('Account / company name (required)'),
      Website: z.string().optional(),
      Phone: z.string().optional(),
      Industry: z.string().optional(),
      Annual_Revenue: z.number().optional(),
      No_of_Employees: z.number().int().optional(),
      Billing_Street: z.string().optional(),
      Billing_City: z.string().optional(),
      Billing_State: z.string().optional(),
      Billing_Code: z.string().optional(),
      Billing_Country: z.string().optional(),
      Description: z.string().optional(),
    }),
  })
  async createAccount(params: Record<string, unknown>) {
    const result = await this.crmService.createRecord('Accounts', params);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_update_account',
    description: 'Update an existing Zoho CRM account by record ID.',
    parameters: z.object({
      id: z.string().describe('Account record ID'),
      Account_Name: z.string().optional(),
      Website: z.string().optional(),
      Phone: z.string().optional(),
      Industry: z.string().optional(),
      Annual_Revenue: z.number().optional(),
      No_of_Employees: z.number().int().optional(),
      Description: z.string().optional(),
    }),
  })
  async updateAccount(params: { id: string; [key: string]: unknown }) {
    const { id, ...payload } = params;
    const result = await this.crmService.updateRecord('Accounts', id, payload);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_delete_account',
    description: 'Delete a Zoho CRM account by record ID.',
    parameters: z.object({
      id: z.string().describe('The Zoho CRM Account record ID to delete'),
    }),
  })
  async deleteAccount(params: { id: string }) {
    const result = await this.crmService.deleteRecord('Accounts', params.id);
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  }

  @Tool({
    name: 'crm_search_accounts',
    description: 'Search accounts in Zoho CRM.',
    parameters: z.object({
      word: z.string().optional(),
      criteria: z.string().optional(),
      page: z.number().int().positive().default(1),
      per_page: z.number().int().min(1).max(200).default(20),
    }),
  })
  async searchAccounts(params: {
    word?: string;
    criteria?: string;
    page?: number;
    per_page?: number;
  }) {
    const records = await this.crmService.searchRecords('Accounts', params);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({ module: 'Accounts', count: records.length, records }, null, 2),
        },
      ],
    };
  }

  // ═══════════════════════════════════════════════════════════════════
  //  CROSS-MODULE UTILITIES
  // ═══════════════════════════════════════════════════════════════════

  @Tool({
    name: 'crm_get_module_fields',
    description:
      'Get all available fields and their metadata for a given CRM module. Useful for discovering what fields are available before creating/updating records.',
    parameters: z.object({
      module: z
        .enum(['Contacts', 'Leads', 'Deals', 'Accounts', 'Tasks', 'Events', 'Calls'])
        .describe('The CRM module name'),
    }),
  })
  async getModuleFields(params: { module: string }) {
    const fields = await this.crmService.getModuleFields(params.module);
    const summary = fields.map((f) => ({
      api_name: f['api_name'],
      display_label: f['display_label'],
      data_type: f['data_type'],
      mandatory: f['mandatory'],
    }));
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            { module: params.module, field_count: fields.length, fields: summary },
            null,
            2,
          ),
        },
      ],
    };
  }
}
