import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

export interface ZohoTokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
  api_domain: string;
}

@Injectable()
export class ZohoAuthService {
  private readonly logger = new Logger(ZohoAuthService.name);

  /** Cached access token */
  private accessToken: string | null = null;
  /** Timestamp (ms) when the current token expires */
  private tokenExpiresAt = 0;
  /** In-flight refresh promise to prevent concurrent refreshes */
  private refreshPromise: Promise<string> | null = null;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Returns a valid access token, automatically refreshing it when expired.
   * Uses a single in-flight promise to avoid thundering-herd on expiry.
   */
  async getAccessToken(): Promise<string> {
    const now = Date.now();
    // Return cached token with a 60-second safety buffer
    if (this.accessToken && now < this.tokenExpiresAt - 60_000) {
      return this.accessToken;
    }

    // Deduplicate concurrent refresh calls
    if (!this.refreshPromise) {
      this.refreshPromise = this.refreshAccessToken().finally(() => {
        this.refreshPromise = null;
      });
    }

    return this.refreshPromise;
  }

  /** Performs the OAuth2 refresh token grant against the Zoho Accounts API */
  private async refreshAccessToken(): Promise<string> {
    const domain = this.configService.get<string>(
      'ZOHO_ACCOUNTS_DOMAIN',
      'com',
    );
    const accountsUrl = `https://accounts.zoho.${domain}/oauth/v2/token`;

    const params = new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: this.configService.getOrThrow<string>('ZOHO_CLIENT_ID'),
      client_secret: this.configService.getOrThrow<string>('ZOHO_CLIENT_SECRET'),
      refresh_token: this.configService.getOrThrow<string>('ZOHO_REFRESH_TOKEN'),
    }).toString();

    try {
      this.logger.debug(`Refreshing Zoho access token via ${accountsUrl}`);
      const { data } = await firstValueFrom(
        this.httpService.post<ZohoTokenResponse>(accountsUrl, params, {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        }),
      );

      if (!data.access_token) {
        throw new UnauthorizedException(
          'Zoho token refresh returned no access_token. Check credentials.',
        );
      }

      this.accessToken = data.access_token;
      // expires_in is in seconds; default to 3600 (1 hour)
      this.tokenExpiresAt = Date.now() + (data.expires_in ?? 3600) * 1000;
      this.logger.log('Zoho access token refreshed successfully');
      return this.accessToken;
    } catch (error: unknown) {
      const msg =
        error instanceof Error ? error.message : JSON.stringify(error);
      this.logger.error(`Failed to refresh Zoho token: ${msg}`);
      throw new UnauthorizedException(`Zoho authentication failed: ${msg}`);
    }
  }

  /**
   * Returns the base CRM API URL for the configured data-center region.
   * Override the domain if your org is on EU, IN, AU, etc.
   */
  getCrmBaseUrl(): string {
    const domain = this.configService.get<string>(
      'ZOHO_ACCOUNTS_DOMAIN',
      'com',
    );
    return `https://www.zohoapis.${domain}/crm/v7`;
  }

  /** Builds the Authorization header for API calls */
  async getAuthHeader(): Promise<{ Authorization: string }> {
    const token = await this.getAccessToken();
    return { Authorization: `Zoho-oauthtoken ${token}` };
  }
}
