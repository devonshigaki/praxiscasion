# Architecture Documentation

## Praxis Casion Website

## Overview

Defense technology consulting firm website featuring a dark-first "command center" aesthetic. Showcases four core capabilities, six operating principles, and leadership profiles for government and enterprise clients.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5.x |
| Styling | Tailwind CSS 4.1.9 |
| UI Components | shadcn/ui |
| Internationalization | next-intl |
| CMS | Strapi v5 |
| Automation | n8n |
| Database | GCP Cloud SQL (PostgreSQL) |
| Deployment | Vercel + GCP Cloud Run |
| Analytics | Vercel Analytics |

## Directory Structure

```
app/                          # Next.js App Router
├── [locale]/                 # i18n route groups
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Locale-specific layout
│   ├── capabilities/         # Services page
│   ├── approach/             # Principles page
│   ├── principals/           # Team page
│   ├── posts/                # Blog posts (CMS-driven)
│   ├── contact/              # Contact form
│   └── access/               # Password entry page
├── api/                      # API routes
│   ├── auth/
│   │   ├── verify/route.ts   # Password verification
│   │   └── logout/route.ts   # Session logout
│   ├── contact/route.ts      # Form handler
│   ├── strapi-webhook/       # CMS webhook handler
│   ├── n8n/trigger/          # n8n workflow triggers
│   └── health/route.ts       # Health check
├── error.tsx                 # Error boundary
├── not-found.tsx             # 404 page
├── robots.ts                 # SEO robots
└── sitemap.ts                # SEO sitemap

components/                   # React components
├── sections/                 # Page sections
│   ├── hero.tsx
│   ├── capabilities.tsx
│   └── ...
├── ui/                       # shadcn/ui components
├── navigation.tsx            # Header with flag
├── footer.tsx                # Site footer
├── world-clocks.tsx          # Military clocks
└── language-switcher.tsx     # i18n language selector

i18n/                         # Internationalization
├── config.ts                 # Locale configuration
├── routing.ts                # next-intl routing
└── request.ts                # Message loading

messages/                     # Translation files
├── en.json                   # English
├── es.json                   # Spanish
└── fr.json                   # French

database/                     # Database
├── migrations/
│   └── 001_initial_schema.sql
└── README.md

lib/                          # Utilities
├── db/
│   └── index.ts              # Database client
├── strapi.ts                 # Strapi CMS client
├── n8n.ts                    # n8n automation client
├── csrf.ts                   # CSRF protection
├── rate-limit.ts             # Rate limiting
└── utils.ts                  # Helper functions

middleware.ts                 # Auth + i18n middleware
public/                       # Static assets
└── images/                   # Image assets

workflows/                    # n8n automation
├── n8n-workflow-contact-form.json
├── n8n-workflow-content-distribution.json
└── ...
```

## Authentication Flow

```
User Request
    ↓
Middleware (middleware.ts)
    ├── Check i18n locale
    ├── Check auth cookie
    └── If no auth → Redirect to /access
    ↓
/access Page
    └── User enters password
    ↓
POST /api/auth/verify
    ├── Validate password
    ├── Set HTTP-only cookie
    └── Return success
    ↓
Redirect to original page
```

## Internationalization Architecture

```
User Request
    ↓
Middleware detects locale
    ├── Check cookie (NEXT_LOCALE)
    ├── Check Accept-Language header
    └── Default to 'en'
    ↓
[nextlocale].tsx layout
    ├── Load messages from messages/{locale}.json
    ├── Wrap with NextIntlClientProvider
    └── Render page
    ↓
LanguageSwitcher component
    └── Client-side locale switching
```

## CMS Integration (Strapi)

The website uses **Strapi v5** as its headless CMS for blog posts and content management.

### Content Types

**Post:**
- `title` (string) - Post title
- `slug` (string) - URL-friendly identifier
- `excerpt` (text) - Short summary
- `content` (blocks) - Rich text content
- `coverImage` (media) - Featured image
- `author` (relation) - Post author
- `categories` (relation) - Post categories
- `tags` (JSON) - Array of tag strings
- `featured` (boolean) - Featured post flag
- `status` (enumeration) - `published` or `draft`
- `metaTitle` (string) - SEO title
- `metaDescription` (text) - SEO description

### Architecture

```
Content Editor → Strapi CMS → Webhook → Next.js API
                                           ↓
                                    ┌──────┴──────┐
                                    ▼             ▼
                              Cache Invalidation  n8n
                                                    ↓
                              ┌──────────┬──────────┼──────────┐
                              ▼          ▼          ▼          ▼
                          LinkedIn   Twitter   Mailchimp  Airtable
```

### API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /api/posts` | List all published posts |
| `GET /api/posts?filters[slug][$eq]=:slug` | Get single post by slug |
| `GET /api/authors` | List all authors |
| `GET /api/categories` | List all categories |

### Webhook Endpoint

**URL**: `/api/strapi-webhook`
- Receives webhooks from Strapi on content changes
- Forwards post events to n8n for content distribution
- Supports `X-Strapi-Webhook-Secret` header verification

See [CMS_INTEGRATION.md](./CMS_INTEGRATION.md) for complete details.

## Automation (n8n)

The website integrates with [n8n](https://n8n.io/) for workflow automation.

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

### Available Workflows

| Workflow | Trigger | Purpose |
|----------|---------|---------|
| **Contact Form** | Form submission | Lead scoring, CRM updates, email notifications |
| **Content Distribution** | Strapi publish | Auto-share blog posts to LinkedIn/Twitter |
| **Newsletter** | Manual/scheduled | Mailchimp subscriber management |
| **CRM Sync** | Contact created | HubSpot contact and deal management |
| **Database Logging** | All events | Airtable logging and reporting |

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/n8n/trigger` | POST | Trigger n8n workflows (webhook or API mode) |
| `/api/n8n/trigger` | GET | Check configuration or execution status |
| `/api/strapi-webhook` | POST | Receive Strapi CMS webhooks |
| `/api/contact` | POST | Contact form with automatic n8n forwarding |

### Client Library

The `lib/n8n.ts` module provides:

```typescript
import { 
  triggerContactWorkflow,
  triggerContentWorkflow,
  checkN8nHealth,
  isN8nConfigured 
} from '@/lib/n8n';

// Check if n8n is configured
if (isN8nConfigured()) {
  const result = await triggerContactWorkflow({
    formData: { name, email, organization, ... },
    meta: { timestamp, ipAddress, userAgent }
  });
}

// Check health
const health = await checkN8nHealth();
```

### Environment Variables

| Variable | Description |
|----------|-------------|
| `N8N_BASE_URL` | n8n instance base URL |
| `N8N_API_KEY` | n8n API key for programmatic access |
| `N8N_WEBHOOK_URL` | Webhook URL for contact forms |
| `N8N_WEBHOOK_SECRET` | Webhook secret for verification |
| `N8N_CONTENT_WEBHOOK_URL` | Webhook for CMS content distribution |

### Third-Party Integrations

| Variable | Used For |
|----------|----------|
| `MAILCHIMP_API_KEY` | Email marketing |
| `MAILCHIMP_AUDIENCE_ID` | Mailchimp list ID |
| `HUBSPOT_API_KEY` | CRM integration |
| `AIRTABLE_API_KEY` | Database operations |
| `AIRTABLE_BASE_ID` | Airtable base ID |
| `GMAIL_USER` | Email notifications |
| `GMAIL_APP_PASSWORD` | Gmail App Password |

### Workflow Files

Workflow JSON files are located in `/workflows/`:
- `workflows/n8n-workflow-contact-form.json`
- `workflows/n8n-workflow-content-distribution.json`

## Database Schema

### User Accounts
```sql
CREATE TABLE user_accounts (
    id UUID PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    full_name TEXT,
    is_admin BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP
);
```

### Sessions
```sql
CREATE TABLE user_sessions (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES user_accounts(id),
    session_token TEXT UNIQUE NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT TRUE
);
```

### Contact Submissions
```sql
CREATE TABLE contact_submissions (
    id UUID PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    inquiry_type TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP
);
```

## Component Hierarchy

```
RootLayout
├── NextIntlClientProvider
│   └── ThemeProvider
│       └── PageShell (most pages)
│           ├── Navigation (with flag, world clocks)
│           │   ├── Navigation links
│           │   ├── Mobile menu
│           │   └── Theme toggle
│           ├── Main Content
│           │   └── Page-specific sections
│           └── Footer
│               ├── WorldClock
│               ├── LanguageSwitcher
│               └── Social links
```

## Security

### Implemented Measures
- **Password Protection**: HTTP-only cookies
- **Rate Limiting**: 5 requests/minute on contact form
- **CSRF Protection**: Token-based CSRF protection
- **CSP Headers**: Content Security Policy via middleware
- **Input Validation**: Zod schema validation
- **SQL Injection Prevention**: Parameterized queries via pg
- **Webhook Verification**: `X-Strapi-Webhook-Secret` header validation

### Security Headers
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

## Performance Optimizations

- **Image Optimization**: Next.js Image component
- **Static Generation**: Pages prerendered at build time
- **Code Splitting**: Automatic via Next.js
- **Font Optimization**: next/font for Google Fonts

## Deployment

### Vercel (Current)
```
Git Push → Vercel Build → Deploy to Edge
```

### GCP Cloud Run (Future)
```
Git Push → Cloud Build → Container → Cloud Run
```

## Monitoring

- **Vercel Analytics**: Performance & usage
- **Build Logs**: Vercel dashboard
- **Runtime Logs**: Cloud Logging (GCP)
- **Sentry**: Error tracking (config ready)

---

*For detailed CMS and automation configuration, see [CMS_INTEGRATION.md](./CMS_INTEGRATION.md)*
