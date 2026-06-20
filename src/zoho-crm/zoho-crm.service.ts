import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ZohoAuthService } from '../zoho-auth/zoho-auth.service';
import {
  ZohoCrmRecord,
  ZohoApiListResponse,
  ZohoApiSingleResponse,
  ZohoApiWriteResponse,
  ZohoSearchResponse,
  ListRecordsParams,
  CreateRecordDto,
  UpdateRecordDto,
  SearchRecordsParams,
} from './zoho-crm.types';

@Injectable()
export class ZohoCrmService {
  private readonly logger = new Logger(ZohoCrmService.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly authService: ZohoAuthService,
  ) {}

  // ─── Generic Helpers ────────────────────────────────────────────────────────

  private async getHeaders() {
    return {
      ...(await this.authService.getAuthHeader()),
      'Content-Type': 'application/json',
    };
  }

  private baseUrl(module: string): string {
    return `${this.authService.getCrmBaseUrl()}/${module}`;
  }

  // ─── List Records ────────────────────────────────────────────────────────────

  private readonly fieldsCache = new Map<string, string[]>();

  async getFieldsCached(module: string): Promise<string[]> {
    if (this.fieldsCache.has(module)) {
      return this.fieldsCache.get(module)!;
    }
    try {
      const fieldsData = await this.getModuleFields(module);
      const apiNames = fieldsData
        .map((f) => f.api_name as string)
        .filter((name) => !!name);
      this.fieldsCache.set(module, apiNames);
      return apiNames;
    } catch (err) {
      this.logger.error(`Failed to get fields for module ${module}: ${err.message}`);
      // Fallbacks
      if (module === 'Contacts') {
        return ['id', 'First_Name', 'Last_Name', 'Email', 'Phone', 'Mobile'];
      }
      if (module === 'Leads') {
        return ['id', 'First_Name', 'Last_Name', 'Company', 'Email', 'Phone'];
      }
      if (module === 'Deals') {
        return ['id', 'Deal_Name', 'Stage', 'Closing_Date', 'Amount'];
      }
      if (module === 'Accounts') {
        return ['id', 'Account_Name', 'Website', 'Phone'];
      }
      return ['id'];
    }
  }

  // ─── List Records ────────────────────────────────────────────────────────────

  async listRecords(
    module: string,
    params: ListRecordsParams = {},
  ): Promise<ZohoCrmRecord[]> {
    const url = this.baseUrl(module);
    const headers = await this.getHeaders();
    const queryParams: Record<string, string | number> = {};

    if (params.page) queryParams.page = params.page;
    if (params.per_page) queryParams.per_page = params.per_page;

    let fieldsList = params.fields;
    if (!fieldsList || fieldsList.length === 0) {
      fieldsList = await this.getFieldsCached(module);
    }
    if (fieldsList && fieldsList.length > 0) {
      queryParams.fields = fieldsList.join(',');
    }

    if (params.sort_by) queryParams.sort_by = params.sort_by;
    if (params.sort_order) queryParams.sort_order = params.sort_order;

    this.logger.debug(`Listing ${module} with params: ${JSON.stringify(queryParams)}`);
    const { data } = await firstValueFrom(
      this.httpService.get<ZohoApiListResponse>(url, {
        headers,
        params: queryParams,
      }),
    );

    return data.data ?? [];
  }

  // ─── Get Single Record ────────────────────────────────────────────────────────

  async getRecord(module: string, id: string): Promise<ZohoCrmRecord | null> {
    const url = `${this.baseUrl(module)}/${id}`;
    const headers = await this.getHeaders();

    this.logger.debug(`Getting ${module} record ${id}`);
    const { data } = await firstValueFrom(
      this.httpService.get<ZohoApiSingleResponse>(url, { headers }),
    );

    return data.data?.[0] ?? null;
  }

  // ─── Create Record ────────────────────────────────────────────────────────────

  async createRecord(
    module: string,
    payload: CreateRecordDto,
  ): Promise<ZohoApiWriteResponse> {
    const url = this.baseUrl(module);
    const headers = await this.getHeaders();

    this.logger.debug(`Creating ${module} record`);
    const { data } = await firstValueFrom(
      this.httpService.post<ZohoApiWriteResponse>(
        url,
        { data: [payload] },
        { headers },
      ),
    );

    return data;
  }

  // ─── Update Record ────────────────────────────────────────────────────────────

  async updateRecord(
    module: string,
    id: string,
    payload: UpdateRecordDto,
  ): Promise<ZohoApiWriteResponse> {
    const url = `${this.baseUrl(module)}/${id}`;
    const headers = await this.getHeaders();

    this.logger.debug(`Updating ${module} record ${id}`);
    const { data } = await firstValueFrom(
      this.httpService.put<ZohoApiWriteResponse>(
        url,
        { data: [payload] },
        { headers },
      ),
    );

    return data;
  }

  // ─── Delete Record ────────────────────────────────────────────────────────────

  async deleteRecord(
    module: string,
    id: string,
  ): Promise<ZohoApiWriteResponse> {
    const url = `${this.baseUrl(module)}/${id}`;
    const headers = await this.getHeaders();

    this.logger.debug(`Deleting ${module} record ${id}`);
    const { data } = await firstValueFrom(
      this.httpService.delete<ZohoApiWriteResponse>(url, { headers }),
    );

    return data;
  }

  // ─── Search Records ───────────────────────────────────────────────────────────

  async searchRecords(
    module: string,
    params: SearchRecordsParams,
  ): Promise<ZohoCrmRecord[]> {
    const url = `${this.baseUrl(module)}/search`;
    const headers = await this.getHeaders();

    const queryParams: Record<string, string | number> = {};
    if (params.criteria) queryParams.criteria = params.criteria;
    if (params.word) queryParams.word = params.word;
    if (params.email) queryParams.email = params.email;
    if (params.phone) queryParams.phone = params.phone;
    if (params.page) queryParams.page = params.page;
    if (params.per_page) queryParams.per_page = params.per_page;

    this.logger.debug(
      `Searching ${module} with params: ${JSON.stringify(queryParams)}`,
    );
    const { data } = await firstValueFrom(
      this.httpService.get<ZohoSearchResponse>(url, {
        headers,
        params: queryParams,
      }),
    );

    return data.data ?? [];
  }

  // ─── Get Fields (Schema) ──────────────────────────────────────────────────────

  async getModuleFields(module: string): Promise<Record<string, unknown>[]> {
    const url = `${this.authService.getCrmBaseUrl()}/settings/fields`;
    try {
      const headers = await this.getHeaders();
      this.logger.debug(`Getting fields for ${module}`);
      const { data } = await firstValueFrom(
        this.httpService.get<{ fields: Record<string, unknown>[] }>(url, {
          headers,
          params: { module },
        }),
      );
      return data.fields ?? [];
    } catch (err) {
      this.logger.error(`Failed to get fields for module ${module}: ${err.message}`);
      // Graceful fallback to avoid 500 Internal Server Error when OAuth scope is missing
      if (module === 'Contacts') {
        return [
          { api_name: 'id', display_label: 'ID', data_type: 'text', mandatory: false },
          { api_name: 'First_Name', display_label: 'First Name', data_type: 'text', mandatory: false },
          { api_name: 'Last_Name', display_label: 'Last Name', data_type: 'text', mandatory: true },
          { api_name: 'Email', display_label: 'Email', data_type: 'email', mandatory: false },
          { api_name: 'Phone', display_label: 'Phone', data_type: 'text', mandatory: false },
          { api_name: 'Mobile', display_label: 'Mobile', data_type: 'text', mandatory: false },
        ];
      }
      if (module === 'Leads') {
        return [
          { api_name: 'id', display_label: 'ID', data_type: 'text', mandatory: false },
          { api_name: 'First_Name', display_label: 'First Name', data_type: 'text', mandatory: false },
          { api_name: 'Last_Name', display_label: 'Last Name', data_type: 'text', mandatory: true },
          { api_name: 'Company', display_label: 'Company', data_type: 'text', mandatory: true },
          { api_name: 'Email', display_label: 'Email', data_type: 'email', mandatory: false },
          { api_name: 'Phone', display_label: 'Phone', data_type: 'text', mandatory: false },
        ];
      }
      if (module === 'Deals') {
        return [
          { api_name: 'id', display_label: 'ID', data_type: 'text', mandatory: false },
          { api_name: 'Deal_Name', display_label: 'Deal Name', data_type: 'text', mandatory: true },
          { api_name: 'Stage', display_label: 'Stage', data_type: 'text', mandatory: true },
          { api_name: 'Closing_Date', display_label: 'Closing Date', data_type: 'text', mandatory: true },
          { api_name: 'Amount', display_label: 'Amount', data_type: 'double', mandatory: false },
        ];
      }
      if (module === 'Accounts') {
        return [
          { api_name: 'id', display_label: 'ID', data_type: 'text', mandatory: false },
          { api_name: 'Account_Name', display_label: 'Account Name', data_type: 'text', mandatory: true },
          { api_name: 'Website', display_label: 'Website', data_type: 'text', mandatory: false },
          { api_name: 'Phone', display_label: 'Phone', data_type: 'text', mandatory: false },
        ];
      }
      return [{ api_name: 'id', display_label: 'ID', data_type: 'text', mandatory: false }];
    }
  }
}
