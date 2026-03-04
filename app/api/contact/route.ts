import { NextResponse } from "next/server";
import { z } from "zod";
import { 
  triggerContactWorkflow, 
  buildContactPayload,
  isN8nConfigured 
} from "@/lib/n8n";

// Rate limiting map (in production, use Redis)
const rateLimitMap = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT = 5; // 5 requests
const RATE_WINDOW = 60 * 1000; // 1 minute

// Validation schema
const contactSchema = z.object({
  name: z.string().min(1).max(100),
  organization: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().max(50).optional(),
  context: z.string().min(10).max(5000),
  inquiryType: z.enum(["partnership", "contract", "venture", "other"]),
});

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  
  if (!record) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return true;
  }
  
  if (now - record.timestamp > RATE_WINDOW) {
    rateLimitMap.set(ip, { count: 1, timestamp: now });
    return true;
  }
  
  if (record.count >= RATE_LIMIT) {
    return false;
  }
  
  record.count++;
  return true;
}

/**
 * POST /api/contact
 * 
 * Contact form submission endpoint with n8n integration.
 * 
 * Flow:
 * 1. Rate limiting check (5 requests/min per IP)
 * 2. Input validation with Zod
 * 3. Forward to n8n webhook (if configured)
 * 4. Send email notification via Resend (if configured)
 * 5. Return success/error response
 * 
 * n8n Integration:
 * - Requires N8N_WEBHOOK_URL environment variable
 * - Sends structured payload with form data and metadata
 * - Supports retry logic for reliability
 */
export async function POST(request: Request) {
  try {
    // Get IP for rate limiting
    const ip = request.headers.get("x-forwarded-for") || "unknown";
    
    // Rate limiting check
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // Parse and validate
    const body = await request.json();
    const validated = contactSchema.parse(body);

    // Build the payload using the n8n utility
    const webhookPayload = buildContactPayload(validated, {
      timestamp: new Date().toISOString(),
      ipAddress: ip,
      userAgent: request.headers.get("user-agent") || "unknown",
    });

    // Send to n8n webhook if configured
    let n8nResult: { success: boolean; error?: string } | null = null;
    if (isN8nConfigured()) {
      n8nResult = await triggerContactWorkflow(webhookPayload);

      if (!n8nResult.success) {
        // Log error but don't fail the request - email is backup
        console.error("n8n webhook failed:", n8nResult.error);
      }
    }

    // Send notification email if Resend is configured (backup/parallel)
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.FROM_EMAIL || "Praxis Casion <hello@praxiscasion.com>",
            to: process.env.CONTACT_EMAIL || "contact@praxiscasion.com",
            reply_to: validated.email,
            subject: `New Inquiry: ${validated.inquiryType} - ${validated.organization}`,
            text: `
Name: ${validated.name}
Organization: ${validated.organization}
Email: ${validated.email}
Phone: ${validated.phone || "Not provided"}
Inquiry Type: ${validated.inquiryType}

Mission Context:
${validated.context}
            `.trim(),
          }),
        });
      } catch (emailError) {
        console.error("Email notification failed:", emailError);
        // Don't fail the request if email fails - n8n is primary
      }
    }

    // Determine response based on outcomes
    const n8nOk = n8nResult?.success ?? true; // If not configured, consider it ok
    
    if (!n8nOk && !resendApiKey) {
      // Both n8n and email failed/not configured
      return NextResponse.json(
        { error: "Failed to process submission. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      n8nTriggered: isN8nConfigured() && n8nResult?.success,
      emailSent: !!resendApiKey,
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.errors },
        { status: 400 }
      );
    }
    
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to process submission" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/contact
 * 
 * Returns the contact form configuration and n8n status
 */
export async function GET() {
  return NextResponse.json({
    inquiryTypes: ["partnership", "contract", "venture", "other"],
    n8nConfigured: isN8nConfigured(),
    emailConfigured: !!process.env.RESEND_API_KEY,
  });
}

/**
 * OPTIONS /api/contact
 * 
 * CORS preflight handler
 */
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Allow": "POST, GET, OPTIONS",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
