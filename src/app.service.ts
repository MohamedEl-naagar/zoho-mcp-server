import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): object {
    return {
      'Zoho CRM MCP Server': 'running',
      'Swagger UI': 'http://localhost:3000/api',
      'MCP endpoint': 'http://localhost:3000/mcp',
      'SSE stream': 'http://localhost:3000/sse',
    };
  }
}
