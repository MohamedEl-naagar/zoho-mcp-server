// ─── Zoho CRM Domain Types ─────────────────────────────────────────────────────

export type ZohoCrmModule =
  | 'Contacts'
  | 'Leads'
  | 'Deals'
  | 'Accounts'
  | 'Tasks'
  | 'Events'
  | 'Calls';

export interface ZohoCrmRecord {
  id: string;
  [key: string]: unknown;
}

// ─── API Response Shapes ───────────────────────────────────────────────────────

export interface ZohoApiListResponse {
  data: ZohoCrmRecord[];
  info?: {
    page: number;
    per_page: number;
    count: number;
    more_records: boolean;
  };
}

export interface ZohoApiSingleResponse {
  data: ZohoCrmRecord[];
}

export interface ZohoApiWriteResult {
  code: string;
  status: string;
  message: string;
  details: Record<string, unknown>;
}

export interface ZohoApiWriteResponse {
  data: ZohoApiWriteResult[];
}

export interface ZohoSearchResponse {
  data: ZohoCrmRecord[];
  info?: ZohoApiListResponse['info'];
}

// ─── Input DTO Types ───────────────────────────────────────────────────────────

export interface ListRecordsParams {
  page?: number;
  per_page?: number;
  fields?: string[];
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

/** Free-form field map for record creation */
export type CreateRecordDto = Record<string, unknown>;

/** Free-form field map for record update */
export type UpdateRecordDto = Record<string, unknown>;

export interface SearchRecordsParams {
  /** COQL-style criteria e.g. "(Last_Name:equals:Smith)" */
  criteria?: string;
  /** Free-text keyword search */
  word?: string;
  /** Search by email */
  email?: string;
  /** Search by phone */
  phone?: string;
  page?: number;
  per_page?: number;
}
