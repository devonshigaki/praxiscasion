# n8n Integration Guide

Complete guide for integrating and configuring n8n automation workflows with the Praxis Casion website.

## Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Configuration](#configuration)
- [Client Utilities](#client-utilities)
- [API Endpoints](#api-endpoints)
- [Workflows](#workflows)
- [Third-Party Integrations](#third-party-integrations)
- [Troubleshooting](#troubleshooting)
- [Security](#security)

---

## Overview

[n8n](https://n8n.io/) is a workflow automation platform that connects the Praxis Casion website with various services for:

- **Contact Form Processing**: Lead scoring, CRM updates, notifications
- **Content Distribution**: Auto-share blog posts to LinkedIn/Twitter
- **Email Marketing**: Mailchimp subscriber management
- **CRM Synchronization**: HubSpot contact and deal management
- **Database Operations**: Airtable logging and reporting
- **Email Notifications**: Gmail-based alert system

### Architecture

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  Website Forms  │────▶│  Next.js API    │────▶│   n8n Webhooks  │
│  (Contact/CMS)  │     │  (lib/n8n.ts)   │     │  (Workflows)    │
└─────────────────┘     └─────────────────┘     └────────┬────────┘
                                                         │
         ┌───────────────┬───────────────┬───────────────┼───────────────┐
         ▼               ▼               ▼               ▼               ▼
   ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
   │Mailchimp │   │ HubSpot  │   │ Airtable │   │  Gmail   │   │ LinkedIn │
   └──────────┘   └──────────┘   └──────────┘   └──────────┘   └──────────┘
```

---

## Prerequisites

1. **n8n Instance**: Cloud (n8n.io) or self-hosted
2. **API Access**: n8n API key for programmatic workflow execution
3. **Webhook URLs**: Configured webhook nodes in your workflows
4. **Third-Party Accounts**: Mailchimp, HubSpot, etc. (as needed)

---

## Configuration

### Environment Variables

Add these to your `.env.local` file:

```bash
# =============================================================================
# N8N AUTOMATION
# =============================================================================

# n8n instance URL (e.g., https://automation.praxiscasion.com or n8n cloud URL)
N8N_BASE_URL=https://automation.praxiscasion.com

# n8n API Key for programmatic access (from n8n Settings > API)
# Used for workflow management, execution tracking, and health checks
N8N_API_KEY=n8n_api_your_key_here

# n8n Webhook URL for contact form submissions
N8N_WEBHOOK_URL=https://automation.praxiscasion.com/webhook/contact

# Webhook secret for verification (must match the secret configured in n8n)
N8N_WEBHOOK_SECRET=your-webhook-secret-key

# n8n Content Distribution Webhook (for Strapi CMS posts)
N8N_CONTENT_WEBHOOK_URL=https://automation.praxiscasion.com/webhook/content-publish

# =============================================================================
# THIRD-PARTY INTEGRATIONS (via n8n)
# =============================================================================

# Mailchimp API Key (from Account > Extras > API Keys)
MAILCHIMP_API_KEY=your_mailchimp_api_key_here

# Mailchimp Audience ID (List ID from Audience > Settings)
MAILCHIMP_AUDIENCE_ID=your_audience_id_here

# HubSpot API Key (Private App token recommended)
HUBSPOT_API_KEY=your_hubspot_api_key_here

# Airtable Personal Access Token (from https://airtable.com/create/tokens)
AIRTABLE_API_KEY=pat_your_airtable_token_here

# Airtable Base ID (found in the URL or base settings)
AIRTABLE_BASE_ID=app_your_base_id_here

# Gmail credentials for sending notifications via n8n
GMAIL_USER=notifications@praxiscasion.com
GMAIL_APP_PASSWORD=your_gmail_app_password_here
```

### Getting n8n Credentials

#### 1. n8n Base URL

**n8n Cloud:**
- Your instance URL (e.g., `https://your-account.n8n.cloud`)

**Self-hosted:**
- Your server URL (e.g., `https://automation.yourdomain.com`)

#### 2. n8n API Key

1. Open n8n Settings (gear icon)
2. Navigate to **API**
3. Click **Create an API key**
4. Copy the generated key

#### 3. Webhook URLs

1. Create a workflow in n8n
2. Add a **Webhook** node as the trigger
3. Set the HTTP method to `POST`
4. Copy the webhook URL (click "Production URL")
5. Paste into your `.env.local`

#### 4. Webhook Secret

1. In the Webhook node, enable **Header Auth**
2. Set the header name to `X-Webhook-Secret`
3. Create a secure random string:
   ```bash
   openssl rand -base64 32
   ```
4. Add the same value to `.env.local` as `N8N_WEBHOOK_SECRET`

---

## Client Utilities

The `lib/n8n.ts` module provides a complete client for n8n integration.

### Basic Usage

```typescript
import { 
  triggerContactWorkflow,
  triggerContentWorkflow,
  checkN8nHealth,
  isN8nConfigured 
} from '@/lib/n8n';

// Check if n8n is configured
if (isN8nConfigured()) {
  // Trigger contact form workflow
  const result = await triggerContactWorkflow({
    formData: { name, email, organization, ... },
    meta: { timestamp, ipAddress, userAgent }
  });
}
```

### Available Functions

#### `isN8nConfigured()`
Check if basic webhook integration is configured.

```typescript
const configured: boolean = isN8nConfigured();
```

#### `isN8nContentConfigured()`
Check if content distribution webhook is configured.

```typescript
const configured: boolean = isN8nContentConfigured();
```

#### `isN8nApiConfigured()`
Check if API access is configured (for advanced operations).

```typescript
const apiReady: boolean = isN8nApiConfigured();
```

#### `triggerWebhook(url, payload, options)`
Trigger any n8n webhook with custom payload.

```typescript
import { triggerWebhook } from '@/lib/n8n';

const result = await triggerWebhook(
  'https://automation.example.com/webhook/custom',
  { key: 'value', data: { ... } },
  {
    secret: 'optional-secret',
    timeout: 30000,
    retries: 2
  }
);

if (result.success) {
  console.log('Success:', result.data);
} else {
  console.error('Failed:', result.error);
}
```

#### `triggerContactWorkflow(payload)`
Trigger the contact form workflow.

```typescript
import { triggerContactWorkflow, type ContactFormPayload } from '@/lib/n8n';

const payload: ContactFormPayload = {
  formData: {
    name: 'John Doe',
    organization: 'Acme Corp',
    email: 'john@example.com',
    phone: '+1-555-0123',
    context: 'Looking for defense tech partnership...',
    inquiryType: 'partnership'
  },
  meta: {
    source: 'praxis-casion',
    formId: 'contact',
    timestamp: new Date().toISOString(),
    ipAddress: '192.168.1.1',
    userAgent: 'Mozilla/5.0...'
  }
};

const result = await triggerContactWorkflow(payload);
```

#### `triggerContentWorkflow(payload)`
Trigger the content distribution workflow.

```typescript
import { triggerContentWorkflow, buildContentPayload } from '@/lib/n8n';

const payload = buildContentPayload(entry, 'entry.publish', 'post');
const result = await triggerContentWorkflow(payload);
```

#### `executeWorkflow(workflowId, data)`
Execute a workflow by ID via the n8n API (requires `N8N_API_KEY`).

```typescript
import { executeWorkflow } from '@/lib/n8n';

const result = await executeWorkflow('12345', {
  customData: 'value'
});

if (result.success) {
  console.log('Execution ID:', result.executionId);
}
```

#### `getExecutionStatus(executionId)`
Check the status of a workflow execution.

```typescript
import { getExecutionStatus } from '@/lib/n8n';

const status = await getExecutionStatus('exec-123');
console.log('Status:', status?.status); // 'running' | 'success' | 'error' | 'waiting'
```

#### `checkN8nHealth()`
Check if the n8n instance is healthy.

```typescript
import { checkN8nHealth } from '@/lib/n8n';

const health = await checkN8nHealth();
console.log('Healthy:', health.healthy);
console.log('Version:', health.version);
```

---

## API Endpoints

### POST /api/n8n/trigger

Generic endpoint to trigger n8n workflows.

#### Webhook Mode

Trigger a webhook URL directly:

```bash
curl -X POST http://localhost:3000/api/n8n/trigger \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your-secret-key" \
  -d '{
    "webhookUrl": "https://automation.example.com/webhook/custom",
    "data": {
      "name": "John Doe",
      "email": "john@example.com"
    },
    "options": {
      "timeout": 30000,
      "retries": 2
    }
  }'
```

#### API Mode

Execute a workflow by ID (requires `N8N_API_KEY`):

```bash
curl -X POST http://localhost:3000/api/n8n/trigger \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your-secret-key" \
  -d '{
    "workflowId": "12345",
    "data": {
      "name": "John Doe",
      "email": "john@example.com"
    }
  }'
```

**Response:**
```json
{
  "success": true,
  "mode": "api",
  "executionId": "exec-abc123",
  "data": { ... }
}
```

### GET /api/n8n/trigger

Check n8n configuration status or get execution status.

#### Configuration Status

```bash
curl http://localhost:3000/api/n8n/trigger
```

**Response:**
```json
{
  "configured": true,
  "apiConfigured": true,
  "webhookUrl": "[configured]",
  "contentWebhookUrl": "[configured]",
  "baseUrl": "[configured]"
}
```

#### Execution Status

```bash
curl "http://localhost:3000/api/n8n/trigger?executionId=exec-abc123"
```

**Response:**
```json
{
  "id": "exec-abc123",
  "status": "success",
  "startedAt": "2025-03-04T10:30:00.000Z",
  "stoppedAt": "2025-03-04T10:30:05.000Z"
}
```

### POST /api/strapi-webhook

Receives Strapi CMS webhooks and forwards to n8n.

**Headers:**
- `x-strapi-webhook-secret` - Optional verification secret

**Payload:** Standard Strapi webhook payload

### POST /api/contact

Contact form submission with automatic n8n forwarding.

Automatically forwards to n8n if `N8N_WEBHOOK_URL` is configured.

---

## Workflows

### 1. Contact Form Workflow

**File:** `workflows/n8n-workflow-contact-form.json`

**Triggers:**
- Webhook: `POST /webhook/contact`

**Actions:**
1. Receive form submission
2. Lead scoring (defense contractor priority)
3. HubSpot contact creation/update
4. Mailchimp subscriber addition
5. Airtable logging
6. Gmail notification to team

**Environment Variables Used:**
- `N8N_WEBHOOK_URL`
- `N8N_WEBHOOK_SECRET`
- `HUBSPOT_API_KEY`
- `MAILCHIMP_API_KEY`
- `MAILCHIMP_AUDIENCE_ID`
- `AIRTABLE_API_KEY`
- `AIRTABLE_BASE_ID`
- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`

### 2. Content Distribution Workflow

**File:** `workflows/n8n-workflow-content-distribution.json`

**Triggers:**
- Webhook: `POST /webhook/content-publish`

**Actions:**
1. Receive published post data
2. Generate social media snippets
3. Post to LinkedIn
4. Post to Twitter
5. Send email newsletter (Mailchimp)
6. Log to Airtable

**Environment Variables Used:**
- `N8N_CONTENT_WEBHOOK_URL`
- `MAILCHIMP_API_KEY`
- `MAILCHIMP_AUDIENCE_ID`
- `AIRTABLE_API_KEY`
- `AIRTABLE_BASE_ID`

---

## Third-Party Integrations

### Mailchimp Setup

1. Get API Key: Account > Extras > API Keys
2. Get Audience ID: Audience > Settings > Audience name and defaults
3. Add to `.env.local`:
   ```bash
   MAILCHIMP_API_KEY=your_key_here
   MAILCHIMP_AUDIENCE_ID=your_audience_id
   ```

### HubSpot Setup

1. Create Private App: Settings > Integrations > Private Apps
2. Grant permissions: `crm.objects.contacts.write`, `crm.objects.deals.write`
3. Copy access token
4. Add to `.env.local`:
   ```bash
   HUBSPOT_API_KEY=your_private_app_token
   ```

### Airtable Setup

1. Create Personal Access Token: https://airtable.com/create/tokens
2. Grant scopes: `data.records:read`, `data.records:write`
3. Get Base ID from the URL or base settings
4. Add to `.env.local`:
   ```bash
   AIRTABLE_API_KEY=pat_your_token
   AIRTABLE_BASE_ID=app_your_base_id
   ```

### Gmail Setup

1. Enable 2-Factor Authentication on Google Account
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Select "Mail" and device type
4. Copy the 16-character password
5. Add to `.env.local`:
   ```bash
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=xxxx-xxxx-xxxx-xxxx
   ```

---

## Troubleshooting

### Webhook Not Triggering

1. Check environment variables are set:
   ```bash
   node -e "console.log(process.env.N8N_WEBHOOK_URL)"
   ```

2. Test webhook directly:
   ```bash
   curl -X POST $N8N_WEBHOOK_URL \
     -H "Content-Type: application/json" \
     -d '{"test": "data"}'
   ```

3. Check n8n execution logs for errors

### API Key Not Working

1. Verify API key is active in n8n Settings > API
2. Check `N8N_BASE_URL` includes protocol (https://)
3. Ensure no trailing slash on `N8N_BASE_URL`

### Rate Limiting

The client includes built-in retry logic with exponential backoff. To adjust:

```typescript
const result = await triggerWebhook(url, payload, {
  retries: 3,  // Increase retries
  timeout: 60000  // Increase timeout
});
```

### Debugging

Enable detailed logging:

```typescript
// In your API route
const result = await triggerContactWorkflow(payload);
console.log('n8n result:', JSON.stringify(result, null, 2));
```

---

## Security

### Webhook Verification

Always use `N8N_WEBHOOK_SECRET` to verify webhooks:

1. Set in n8n webhook node (Header Auth)
2. Set same value in `.env.local`
3. The client automatically includes the header

### API Key Protection

- Store `N8N_API_KEY` in environment variables only
- Never commit to version control
- Rotate keys periodically
- Use n8n Cloud or secure self-hosted instance

### Network Security

- Use HTTPS for all n8n URLs
- Restrict webhook nodes to specific IPs if possible
- Enable n8n's built-in security features

---

## Additional Resources

- [n8n Documentation](https://docs.n8n.io/)
- [n8n Workflow Templates](https://n8n.io/workflows/)
- [n8n API Reference](https://docs.n8n.io/api/)
- [Strapi Webhooks](https://docs.strapi.io/dev-docs/concepts/webhooks)

---

*For questions or issues, contact the development team.*
