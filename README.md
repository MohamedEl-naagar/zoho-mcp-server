# zoho-mcp-server

A [Model Context Protocol](https://modelcontextprotocol.io) server for Zoho CRM, built with NestJS. It lets any MCP-compatible AI agent (Claude, Cursor, etc.) talk to your Zoho CRM directly — search contacts, create deals, update leads — without you writing a single API call manually.

![Zoho MCP Server Interface](zoho_mcp.png)

> Built with `@rekog/mcp-nest`, Zoho CRM v7 API, and TypeScript.

---

## Why this exists

Zoho CRM has a solid API but wiring it up to an AI agent every time is tedious. This server does the boring part: handles OAuth2 token refresh automatically, wraps all the common CRM operations as MCP tools, and exposes them over HTTP+SSE so any agent can just call them.

---

## What's inside

```
src/
├── zoho-auth/
│   └── zoho-auth.service.ts    # OAuth2 token management (auto-refresh, caching)
└── zoho-crm/
    ├── zoho-crm.service.ts     # Thin wrapper around the Zoho CRM v7 REST API
    ├── zoho-crm.tools.ts       # All the MCP tools (this is the main thing)
    └── zoho-crm.types.ts       # TypeScript types for the API
```

---

## Tools

Right now it covers four CRM modules. Each one has the same six operations: list, get, create, update, delete, search.

**Contacts** — `crm_list_contacts`, `crm_get_contact`, `crm_create_contact`, `crm_update_contact`, `crm_delete_contact`, `crm_search_contacts`

**Leads** — `crm_list_leads`, `crm_get_lead`, `crm_create_lead`, `crm_update_lead`, `crm_delete_lead`, `crm_search_leads`

**Deals** — `crm_list_deals`, `crm_get_deal`, `crm_create_deal`, `crm_update_deal`, `crm_delete_deal`, `crm_search_deals`

**Accounts** — `crm_list_accounts`, `crm_get_account`, `crm_create_account`, `crm_update_account`, `crm_delete_account`, `crm_search_accounts`

Plus `crm_get_module_fields` — useful when you want to know what fields are available before creating or updating a record.

---

## Setup

You need Node 18+, a Zoho CRM account, and a registered API app.

### 1. Get your Zoho credentials

Go to [api-console.zoho.com](https://api-console.zoho.com), create a Server-based Application, and add these scopes:

```
ZohoCRM.modules.ALL
ZohoCRM.settings.fields.READ
```

Generate a Self Client, get a grant code, then exchange it for a refresh token:

```bash
curl -X POST https://accounts.zoho.com/oauth/v2/token \
  -d "grant_type=authorization_code" \
  -d "client_id=YOUR_CLIENT_ID" \
  -d "client_secret=YOUR_CLIENT_SECRET" \
  -d "redirect_uri=YOUR_REDIRECT_URI" \
  -d "code=YOUR_GRANT_CODE"
```

Save the `refresh_token` — it doesn't expire unless you revoke it.

### 2. Clone and install

```bash
git clone https://github.com/MohamedEl-naagar/zoho-mcp-server
cd zoho-mcp-server
npm install
```

### 3. Configure

```bash
cp .env.example .env
```

Fill in `.env`:

```env
ZOHO_CLIENT_ID=...
ZOHO_CLIENT_SECRET=...
ZOHO_REFRESH_TOKEN=...

# Your Zoho data center: com | sa | eu | in | com.au | jp | com.cn | zohocloud.ca
ZOHO_ACCOUNTS_DOMAIN=com

PORT=3000
```

### 4. Run

```bash
npm run start:dev
```

Server starts at `http://localhost:3000`. MCP endpoint is at `/mcp`, SSE at `/sse`.

---

## Connecting to an agent

**Claude Desktop** — add this to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "zoho-crm": {
      "url": "http://localhost:3000/sse"
    }
  }
}
```

**Cursor / Windsurf** — point it at `http://localhost:3000/mcp` in your MCP settings.

---

## A note on auth

The `ZohoAuthService` handles tokens automatically. It refreshes 60 seconds before expiry and deduplicates concurrent refresh calls so you never hit the API twice at the same time. You shouldn't need to think about this at all.

If your org is on a non-US data center, set `ZOHO_ACCOUNTS_DOMAIN` to `eu`, `in`, `com.au`, etc. The server will hit the right Accounts and API endpoints for your region.

---

## Adding more modules

The service layer is generic — adding Tasks, Events, or Calls is just a few lines in `zoho-crm.tools.ts`:

```typescript
@Tool({
  name: 'crm_list_tasks',
  description: 'List tasks from Zoho CRM',
  parameters: z.object({ page: z.number().default(1) }),
})
async listTasks(params: { page: number }) {
  const records = await this.crmService.listRecords('Tasks', params);
  return { content: [{ type: 'text', text: JSON.stringify(records, null, 2) }] };
}
```

For a whole new Zoho product (Books, Desk, Projects), create a new module under `src/zoho-<product>/` and import it in `AppModule`.

---

## Scripts

```bash
npm run start:dev   # watch mode
npm run build       # compile
npm run start:prod  # run compiled output
npm run test        # unit tests
npm run lint        # lint + autofix
```

---

## Stack

- NestJS 11
- `@rekog/mcp-nest` for MCP integration
- Zoho CRM v7 REST API
- Zod v4 for tool parameter validation
- TypeScript 5

---


