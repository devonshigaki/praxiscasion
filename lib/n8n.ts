/**
 * n8n Client Utilities
 * 
 * This module provides utilities for interacting with n8n automation workflows.
 * Used for triggering webhooks, managing workflows, and tracking executions.
 * 
 * @see docs/N8N_INTEGRATION.md for detailed documentation
 */

// n8n webhook payload types
export interface N8nWebhookPayload {
  [key: string]: unknown;
}

export interface ContactFormPayload extends N8nWebhookPayload {
  formData: {
    name: string;
    organization: string;
    email: string;
    phone?: string;
    context: string;
    inquiryType: 'partnership' | 'contract' | 'venture' | 'other';
  };
  meta: {
    source: string;
    formId: string;
    timestamp: string;
    ipAddress: string;
    userAgent: string;
  };
}

export interface ContentPublishPayload extends N8nWebhookPayload {
  post: {
    id: number;
    documentId: string;
    title: string;
    slug: string;
    excerpt?: string;
    url: string;
    status: string;
    publishedAt?: string;
    updatedAt?: string;
  };
  meta: {
    source: string;
    site: string;
    timestamp: string;
    webhookType: string;
    model: string;
  };
}

export interface WorkflowTriggerPayload extends N8nWebhookPayload {
  workflowId: string;
  data?: Record<string, unknown>;
  options?: {
    waitForCompletion?: boolean;
    timeout?: number;
  };
}

// Response types
export interface N8nWebhookResponse {
  success: boolean;
  message?: string;
  executionId?: string;
  data?: unknown;
  error?: string;
}

export interface N8nExecutionStatus {
  id: string;
  status: 'running' | 'success' | 'error' | 'waiting';
  startedAt?: string;
  stoppedAt?: string;
  data?: unknown;
}

// Configuration
const N8N_BASE_URL = process.env.N8N_BASE_URL;
const N8N_API_KEY = process.env.N8N_API_KEY;
const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;
const N8N_WEBHOOK_SECRET = process.env.N8N_WEBHOOK_SECRET;
const N8N_CONTENT_WEBHOOK_URL = process.env.N8N_CONTENT_WEBHOOK_URL;

/**
 * Check if n8n webhook integration is configured
 */
export function isN8nConfigured(): boolean {
  return !!N8N_WEBHOOK_URL;
}

/**
 * Check if n8n content webhook is configured
 */
export function isN8nContentConfigured(): boolean {
  return !!N8N_CONTENT_WEBHOOK_URL;
}

/**
 * Check if n8n API is configured (for advanced operations)
 */
export function isN8nApiConfigured(): boolean {
  return !!N8N_BASE_URL && !!N8N_API_KEY;
}

/**
 * Trigger an n8n webhook with the given payload
 * 
 * @param webhookUrl - The webhook URL to trigger
 * @param payload - The data to send
 * @param options - Additional options
 * @returns Promise with the webhook response
 */
export async function triggerWebhook(
  webhookUrl: string,
  payload: N8nWebhookPayload,
  options?: {
    secret?: string;
    timeout?: number;
    retries?: number;
  }
): Promise<N8nWebhookResponse> {
  const { secret = N8N_WEBHOOK_SECRET, timeout = 30000, retries = 1 } = options || {};
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  
  if (secret) {
    headers['X-Webhook-Secret'] = secret;
  }
  
  let lastError: Error | null = null;
  
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`n8n webhook failed: ${response.status} ${errorText}`);
      }
      
      // Try to parse JSON response, but some webhooks return empty body
      let data: unknown;
      try {
        data = await response.json();
      } catch {
        data = { success: true };
      }
      
      return {
        success: true,
        data,
      };
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      // Don't retry on client errors (4xx)
      if (error instanceof Error && error.message.includes('4')) {
        break;
      }
      
      // Wait before retry (exponential backoff)
      if (attempt < retries) {
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
      }
    }
  }
  
  return {
    success: false,
    error: lastError?.message || 'Unknown error',
  };
}

/**
 * Trigger the contact form n8n workflow
 * 
 * @param payload - Contact form data
 * @returns Promise with the webhook response
 */
export async function triggerContactWorkflow(
  payload: ContactFormPayload
): Promise<N8nWebhookResponse> {
  if (!N8N_WEBHOOK_URL) {
    return {
      success: false,
      error: 'N8N_WEBHOOK_URL not configured',
    };
  }
  
  return triggerWebhook(N8N_WEBHOOK_URL, payload, {
    secret: N8N_WEBHOOK_SECRET,
    retries: 1,
  });
}

/**
 * Trigger the content publish n8n workflow
 * 
 * @param payload - Content publish data
 * @returns Promise with the webhook response
 */
export async function triggerContentWorkflow(
  payload: ContentPublishPayload
): Promise<N8nWebhookResponse> {
  if (!N8N_CONTENT_WEBHOOK_URL) {
    return {
      success: false,
      error: 'N8N_CONTENT_WEBHOOK_URL not configured',
    };
  }
  
  return triggerWebhook(N8N_CONTENT_WEBHOOK_URL, payload, {
    secret: N8N_WEBHOOK_SECRET,
    retries: 2,
  });
}

/**
 * Execute an n8n workflow via the API (requires N8N_API_KEY)
 * 
 * @param workflowId - The ID of the workflow to execute
 * @param data - Data to pass to the workflow
 * @returns Promise with execution details
 */
export async function executeWorkflow(
  workflowId: string,
  data?: Record<string, unknown>
): Promise<N8nWebhookResponse> {
  if (!isN8nApiConfigured()) {
    return {
      success: false,
      error: 'N8n API not configured (N8N_BASE_URL and N8N_API_KEY required)',
    };
  }
  
  try {
    const response = await fetch(`${N8N_BASE_URL}/api/v1/workflows/${workflowId}/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-N8N-API-KEY': N8N_API_KEY!,
      },
      body: JSON.stringify({ data }),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`n8n API error: ${response.status} ${errorText}`);
    }
    
    const result = await response.json();
    
    return {
      success: true,
      executionId: result.executionId,
      data: result,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Get the status of an n8n execution
 * 
 * @param executionId - The execution ID to check
 * @returns Promise with execution status
 */
export async function getExecutionStatus(
  executionId: string
): Promise<N8nExecutionStatus | null> {
  if (!isN8nApiConfigured()) {
    return null;
  }
  
  try {
    const response = await fetch(`${N8N_BASE_URL}/api/v1/executions/${executionId}`, {
      headers: {
        'X-N8N-API-KEY': N8N_API_KEY!,
      },
    });
    
    if (!response.ok) {
      return null;
    }
    
    const result = await response.json();
    
    return {
      id: result.id,
      status: result.status,
      startedAt: result.startedAt,
      stoppedAt: result.stoppedAt,
      data: result.data,
    };
  } catch {
    return null;
  }
}

/**
 * Check the health of the n8n instance
 * 
 * @returns Promise with health status
 */
export async function checkN8nHealth(): Promise<{
  healthy: boolean;
  version?: string;
  error?: string;
}> {
  if (!N8N_BASE_URL) {
    return {
      healthy: false,
      error: 'N8N_BASE_URL not configured',
    };
  }
  
  try {
    const response = await fetch(`${N8N_BASE_URL}/healthz`, {
      method: 'GET',
      signal: AbortSignal.timeout(5000),
    });
    
    if (response.ok) {
      const data = await response.json().catch(() => ({}));
      return {
        healthy: true,
        version: data.version,
      };
    }
    
    return {
      healthy: false,
      error: `Health check failed: ${response.status}`,
    };
  } catch (error) {
    return {
      healthy: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Build a content publish payload from Strapi webhook data
 * 
 * @param entry - Strapi entry data
 * @param event - Webhook event type
 * @param model - Content model name
 * @returns ContentPublishPayload
 */
export function buildContentPayload(
  entry: Record<string, unknown>,
  event: string,
  model: string
): ContentPublishPayload {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://praxiscasion.com';
  
  return {
    post: {
      id: entry.id as number,
      documentId: entry.documentId as string,
      title: entry.title as string,
      slug: entry.slug as string,
      excerpt: entry.excerpt as string | undefined,
      url: `${siteUrl}/posts/${entry.slug}`,
      status: entry.status as string,
      publishedAt: entry.publishedAt as string | undefined,
      updatedAt: entry.updatedAt as string | undefined,
    },
    meta: {
      source: 'strapi-cms',
      site: 'praxiscasion',
      timestamp: new Date().toISOString(),
      webhookType: event,
      model: model,
    },
  };
}

/**
 * Build a contact form payload
 * 
 * @param formData - Validated contact form data
 * @param meta - Request metadata
 * @returns ContactFormPayload
 */
export function buildContactPayload(
  formData: ContactFormPayload['formData'],
  meta: Omit<ContactFormPayload['meta'], 'source' | 'formId'>
): ContactFormPayload {
  return {
    formData,
    meta: {
      ...meta,
      source: 'praxis-casion',
      formId: 'contact',
    },
  };
}
