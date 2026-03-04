import { NextRequest, NextResponse } from 'next/server';
import { 
  triggerContentWorkflow, 
  buildContentPayload,
  isN8nContentConfigured 
} from '@/lib/n8n';

/**
 * POST /api/strapi-webhook
 * 
 * Receives webhooks from Strapi CMS when content is published/updated.
 * Forwards the content data to n8n for automation workflows (email notifications,
 * social media posting, content distribution, etc.)
 * 
 * Headers:
 * - x-strapi-webhook-secret: Optional webhook secret for verification
 * 
 * Payload (from Strapi):
 * {
 *   "event": "entry.publish",
 *   "model": "post",
 *   "entry": { ...post data... }
 * }
 */
export async function POST(request: NextRequest) {
  try {
    // Verify webhook secret if configured
    const webhookSecret = request.headers.get('x-strapi-webhook-secret');
    if (process.env.STRAPI_WEBHOOK_SECRET && webhookSecret !== process.env.STRAPI_WEBHOOK_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    
    // Strapi webhook payload structure
    const { event, model, entry } = body;
    
    // Only process post events for published posts
    if (model !== 'post' || entry?.status !== 'published') {
      return NextResponse.json({ 
        message: 'Not a published post event, skipping',
        model,
        status: entry?.status 
      });
    }

    // Only process create, update, and publish events
    if (!event || (!event.includes('create') && !event.includes('update') && !event.includes('publish'))) {
      return NextResponse.json({ 
        message: 'Not a content publish event, skipping',
        event 
      });
    }

    // Build the standardized payload using the n8n utility
    const n8nPayload = buildContentPayload(entry, event, model);

    // Forward to n8n if configured
    if (isN8nContentConfigured()) {
      const result = await triggerContentWorkflow(n8nPayload);

      if (!result.success) {
        console.error('n8n webhook failed:', result.error);
        return NextResponse.json({ 
          error: 'Failed to forward to n8n',
          details: result.error 
        }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        message: 'Post processed and sent to n8n',
        postId: entry.id,
        documentId: entry.documentId,
        n8nResponse: result.data,
      });
    }

    // n8n not configured, just acknowledge receipt
    return NextResponse.json({
      success: true,
      message: 'Post processed (n8n not configured)',
      postId: entry.id,
      documentId: entry.documentId,
    });

  } catch (error) {
    console.error('Strapi webhook error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

/**
 * GET /api/strapi-webhook
 * 
 * Health check endpoint for the Strapi webhook
 */
export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    status: 'Strapi webhook endpoint active',
    n8nConfigured: isN8nContentConfigured(),
    timestamp: new Date().toISOString(),
  });
}

/**
 * HEAD /api/strapi-webhook
 * 
 * Lightweight health check for monitoring
 */
export async function HEAD() {
  return new NextResponse(null, { status: 200 });
}
