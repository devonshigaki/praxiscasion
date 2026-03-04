import { NextRequest, NextResponse } from 'next/server';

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

    // Only process create and update events
    if (!event || (!event.includes('create') && !event.includes('update') && !event.includes('publish'))) {
      return NextResponse.json({ 
        message: 'Not a content publish event, skipping',
        event 
      });
    }

    const n8nPayload = {
      post: {
        id: entry.id,
        documentId: entry.documentId,
        title: entry.title,
        slug: entry.slug,
        excerpt: entry.excerpt,
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/posts/${entry.slug}`,
        status: entry.status,
        publishedAt: entry.publishedAt,
        updatedAt: entry.updatedAt,
      },
      meta: {
        source: 'strapi-cms',
        site: 'praxiscasion',
        timestamp: new Date().toISOString(),
        webhookType: event,
        model: model,
      },
    };

    const n8nWebhookUrl = process.env.N8N_CONTENT_WEBHOOK_URL;
    if (n8nWebhookUrl) {
      const n8nResponse = await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Webhook-Secret': process.env.N8N_WEBHOOK_SECRET || '',
        },
        body: JSON.stringify(n8nPayload),
      });

      if (!n8nResponse.ok) {
        console.error('n8n webhook failed:', await n8nResponse.text());
        return NextResponse.json({ error: 'Failed to notify n8n' }, { status: 500 });
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Post processed and sent to n8n',
      postId: entry.id,
      documentId: entry.documentId,
    });

  } catch (error) {
    console.error('Strapi webhook error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  return NextResponse.json({ status: 'Strapi webhook endpoint active' });
}
