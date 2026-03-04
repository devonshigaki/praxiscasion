import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { 
  triggerWebhook, 
  executeWorkflow, 
  getExecutionStatus,
  checkN8nHealth,
  isN8nConfigured,
  isN8nApiConfigured,
  type WorkflowTriggerPayload,
  type N8nWebhookResponse 
} from '@/lib/n8n';

// Validation schemas
const triggerWebhookSchema = z.object({
  webhookUrl: z.string().url().optional(),
  workflowId: z.string().optional(),
  data: z.record(z.unknown()).optional(),
  options: z.object({
    waitForCompletion: z.boolean().optional(),
    timeout: z.number().min(1000).max(60000).optional(),
    retries: z.number().min(0).max(3).optional(),
  }).optional(),
});

const triggerWorkflowSchema = z.object({
  workflowId: z.string().min(1),
  data: z.record(z.unknown()).optional(),
});

/**
 * POST /api/n8n/trigger
 * 
 * Trigger an n8n workflow via webhook or API execution.
 * 
 * Two modes:
 * 1. Webhook mode: Provide `webhookUrl` (or uses N8N_WEBHOOK_URL env var) + `data`
 * 2. API mode: Provide `workflowId` to execute via n8n API (requires N8N_API_KEY)
 * 
 * @example Webhook mode:
 * POST /api/n8n/trigger
 * {
 *   "data": { "name": "John", "email": "john@example.com" },
 *   "options": { "timeout": 30000 }
 * }
 * 
 * @example API mode:
 * POST /api/n8n/trigger
 * {
 *   "workflowId": "12345",
 *   "data": { "name": "John", "email": "john@example.com" }
 * }
 */
export async function POST(request: NextRequest) {
  try {
    // Check authentication (require API key or session)
    const apiKey = request.headers.get('x-api-key');
    const isAuthorized = apiKey === process.env.N8N_WEBHOOK_SECRET || 
                         apiKey === process.env.CSRF_SECRET;
    
    if (!isAuthorized && process.env.NODE_ENV === 'production') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();

    // API mode: Execute workflow by ID
    if (body.workflowId) {
      if (!isN8nApiConfigured()) {
        return NextResponse.json(
          { error: 'N8n API not configured. Set N8N_BASE_URL and N8N_API_KEY.' },
          { status: 503 }
        );
      }

      const validated = triggerWorkflowSchema.parse(body);
      const result = await executeWorkflow(validated.workflowId, validated.data);

      if (!result.success) {
        return NextResponse.json(
          { error: 'Workflow execution failed', details: result.error },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        mode: 'api',
        executionId: result.executionId,
        data: result.data,
      });
    }

    // Webhook mode: Trigger webhook URL
    const validated = triggerWebhookSchema.parse(body);
    const webhookUrl = validated.webhookUrl || process.env.N8N_WEBHOOK_URL;

    if (!webhookUrl) {
      return NextResponse.json(
        { error: 'No webhook URL provided. Set webhookUrl or N8N_WEBHOOK_URL env var.' },
        { status: 400 }
      );
    }

    const result = await triggerWebhook(webhookUrl, validated.data || {}, {
      timeout: validated.options?.timeout,
      retries: validated.options?.retries,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: 'Webhook trigger failed', details: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      mode: 'webhook',
      data: result.data,
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid input', details: error.errors },
        { status: 400 }
      );
    }

    console.error('n8n trigger error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/n8n/trigger/status?executionId=xxx
 * 
 * Check the status of an n8n execution (requires N8N_API_KEY)
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const executionId = searchParams.get('executionId');

    if (!executionId) {
      // Return n8n configuration status
      return NextResponse.json({
        configured: isN8nConfigured(),
        apiConfigured: isN8nApiConfigured(),
        webhookUrl: process.env.N8N_WEBHOOK_URL ? '[configured]' : null,
        contentWebhookUrl: process.env.N8N_CONTENT_WEBHOOK_URL ? '[configured]' : null,
        baseUrl: process.env.N8N_BASE_URL ? '[configured]' : null,
      });
    }

    if (!isN8nApiConfigured()) {
      return NextResponse.json(
        { error: 'N8n API not configured' },
        { status: 503 }
      );
    }

    const status = await getExecutionStatus(executionId);

    if (!status) {
      return NextResponse.json(
        { error: 'Execution not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(status);

  } catch (error) {
    console.error('n8n status check error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * HEAD /api/n8n/trigger
 * 
 * Health check for n8n integration
 */
export async function HEAD() {
  const health = await checkN8nHealth();
  
  return NextResponse.json(
    { healthy: health.healthy, version: health.version },
    { status: health.healthy ? 200 : 503 }
  );
}
