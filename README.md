# Praxis Casion

Defense technologies and enterprise readiness solutions.

> Praxis Casion serves as the essential bridge between government program offices, innovative technology developers, and the end users they support.

---

## Overview

Defense technology consulting firm website featuring a dark-first "command center" aesthetic. Showcases four core capabilities, six operating principles, and leadership profiles for government and enterprise clients.

**Live Site**: https://praxiscasion.com  
**Password**: `password123!`

---

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Development](#development)
- [Deployment](#deployment)
- [Environment Variables](#environment-variables)
- [CMS Integration](#cms-integration)
- [n8n Automation](#n8n-automation)
- [Webhook Endpoints](#webhook-endpoints)
- [Security](#security)
- [Accessibility](#accessibility)
- [Project Structure](#project-structure)

---

## Features

### Core Functionality
- **Password Protection**: Middleware-based authentication with session cookies
- **Multi-Page Architecture**: 6 pages with dark-first theme
- **Partnership Contact Form**: Inquiry types for partnership/contract/venture/other
- **Military Command Clocks**: 5-location analog+digital display (Washington, UTC, NORAD, NATO, PACOM)
- **American Flag Banner**: SVG flag branding element in header
- **Blog/Posts**: Dynamic content from Strapi CMS with i18n support

### Pages
| Page | Path | Description |
|------|------|-------------|
| Home | `/` | Hero, capabilities preview, principles |
| Capabilities | `/capabilities` | Four core service areas |
| Approach | `/approach` | Operating principles and engagement model |
| Principals | `/principals` | Leadership team profiles |
| Contact | `/contact` | Partnership inquiry form |
| Access | `/access` | Password entry gate |
| Posts | `/posts` | Blog posts listing (CMS-driven) |
| Post | `/posts/[slug]` | Individual blog post (CMS-driven) |

### Design System
- **Typography**: Inter (body), Playfair Display (headings)
- **Colors**: Dark-first theme with warm off-white text, oxide accent (#ff3d00)
- **Military Aesthetic**: Command center styling with analog clocks
- **Flag Branding**: US flag SVG next to company name

### Four Capabilities
1. Enterprise Readiness
2. Strategic Communication
3. Venture Integration
4. Healthcare Delivery

### Six Operating Principles
1. Bias for Action
2. Speed with Discipline
3. Professional Conduct
4. Radical Collaboration
5. Shared Understanding
6. Pursuit of the Unreasonable

---

## Architecture

### Authentication Flow
```
User visits site → Middleware checks cookie → No cookie? → Redirect to /access
                                                    ↓
User enters password → POST /api/auth/verify → Sets HTTP-only cookie → Redirect
```

### Contact Form Flow
```
Form submission → Client validation (Zod) → POST /api/contact
                                                ↓
Rate limit check (5/min per IP) → Server validation → n8n webhook
                                                ↓
Optional: Resend email notification
```

### CMS Content Flow (Strapi)
```
Content Editor → Strapi CMS → Webhook → Next.js API → n8n Automation
                                           ↓
                                    Cache invalidation
                                           ↓
                                    Content distribution
```

### Theme System
- Dark-first CSS variables in `globals.css`
- `next-themes` provider for theme state
- System preference detection on first visit

---

## Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| Framework | Next.js | 16.0.10 |
| UI Library | React | 19.2.0 |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 4.1.9 |
| UI Components | shadcn/ui | Latest |
| CMS | Strapi | v5 |
| Automation | n8n | Cloud/Self-hosted |
| Icons | Lucide React | ^0.454.0 |
| Fonts | Google Fonts (next/font) | - |
| Validation | Zod | ^3.25.76 |
| HTTP Client | Axios | ^1.8.0 |
| i18n | next-intl | ^4.8.3 |
| Analytics | Vercel Analytics | ^1.3.1 |
| Error Tracking | Sentry | Config ready |

---

## Getting Started

### Prerequisites
- Node.js 22+
- npm or pnpm
- Google Cloud SDK (for GCP deployment)
- Strapi CMS instance (local or cloud)
- n8n instance (cloud or self-hosted)

### Installation
```bash
# Clone the repository
git clone https://github.com/devonshigaki/praxiscasion-website.git
cd praxiscasion-website

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Setup
Edit `.env.local` with your values:
```bash
# Required: Strapi CMS
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your_strapi_api_token_here

# Required: Site password
SITE_PASSWORD=your-secure-password

# Required: n8n integration
N8N_BASE_URL=https://automation.praxiscasion.com
N8N_API_KEY=n8n_api_your_key_here
N8N_WEBHOOK_URL=https://automation.praxiscasion.com/webhook/contact
N8N_WEBHOOK_SECRET=your-webhook-secret-key
N8N_CONTENT_WEBHOOK_URL=https://automation.praxiscasion.com/webhook/content-publish

# Optional: Third-party integrations via n8n
MAILCHIMP_API_KEY=your_mailchimp_api_key
MAILCHIMP_AUDIENCE_ID=your_audience_id
HUBSPOT_API_KEY=your_hubspot_api_key
AIRTABLE_API_KEY=pat_your_airtable_token
AIRTABLE_BASE_ID=app_your_base_id
GMAIL_USER=notifications@praxiscasion.com
GMAIL_APP_PASSWORD=your_gmail_app_password
```

---

## Development

```bash
# Run development server
npm run dev

# Open browser
open http://localhost:3000
```

**Default Password**: `password123!`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run type-check` | Run TypeScript type checking |
| `npm run analyze` | Analyze bundle size (server + browser) |
| `npm run analyze:server` | Analyze server bundle only |
| `npm run analyze:browser` | Analyze browser bundle only |

### Build
```bash
npm run build
```

---

## Deployment

### Vercel (Current)
Automatic deployments from GitHub pushes to main branch.

### Google Cloud Run (Future)
```bash
# Deploy using Cloud Build
gcloud builds submit --config cloudbuild.yaml

# Or deploy directly
gcloud run deploy praxis-casion \
  --source . \
  --region=us-central1 \
  --allow-unauthenticated
```

**Configuration Files**:
- `Dockerfile` - Multi-stage build
- `cloudbuild.yaml` - Cloud Build pipeline
- `next.config.mjs` - Standalone output

---

## Environment Variables

### Core Configuration
| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `SITE_PASSWORD` | No | `password123!` | Access password |
| `STRAPI_URL` | **Yes** | `http://localhost:1337` | Strapi CMS API URL |
| `STRAPI_API_TOKEN` | **Yes** | - | Strapi API token for read operations |
| `STRAPI_WEBHOOK_SECRET` | No | - | Secret for verifying Strapi webhooks |

### n8n Automation
| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `N8N_BASE_URL` | No | - | n8n instance base URL |
| `N8N_API_KEY` | No | - | n8n API key for programmatic access |
| `N8N_WEBHOOK_URL` | No | - | n8n webhook URL for contact forms |
| `N8N_WEBHOOK_SECRET` | No | - | Webhook secret for verification |
| `N8N_CONTENT_WEBHOOK_URL` | No | - | n8n webhook for CMS content distribution |

### Third-Party Integrations (via n8n)
| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `MAILCHIMP_API_KEY` | No | - | Mailchimp API key for email marketing |
| `MAILCHIMP_AUDIENCE_ID` | No | - | Mailchimp audience/list ID |
| `HUBSPOT_API_KEY` | No | - | HubSpot API key for CRM integration |
| `AIRTABLE_API_KEY` | No | - | Airtable Personal Access Token |
| `AIRTABLE_BASE_ID` | No | - | Airtable base ID |
| `GMAIL_USER` | No | - | Gmail address for notifications |
| `GMAIL_APP_PASSWORD` | No | - | Gmail App Password |

### Infrastructure
| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `CSRF_SECRET` | No | - | CSRF protection secret (generate with `openssl rand -base64 32`) |
| `RESEND_API_KEY` | No | - | Resend API key for email notifications |
| `CONTACT_EMAIL` | No | `contact@praxiscasion.com` | Notification email address |
| `DATABASE_URL` | No | - | PostgreSQL connection string |
| `UPSTASH_REDIS_REST_URL` | No | - | Upstash Redis URL for rate limiting |
| `NEXT_PUBLIC_SENTRY_DSN` | No | - | Sentry DSN for error tracking |
| `SENTRY_AUTH_TOKEN` | No | - | Sentry auth token for source maps |

---

## CMS Integration

### Strapi v5 Setup

The website uses **Strapi v5** as its headless CMS for blog posts and content management.

#### Content Types

**Post**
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

#### API Endpoints

The CMS integration uses the following Strapi API endpoints:

| Endpoint | Description |
|----------|-------------|
| `GET /api/posts` | List all published posts |
| `GET /api/posts?filters[slug][$eq]=:slug` | Get single post by slug |
| `GET /api/authors` | List all authors |
| `GET /api/categories` | List all categories |

#### Client Configuration

CMS client is configured in `lib/strapi.ts`:
```typescript
const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;
```

---

## n8n Automation

The website integrates with [n8n](https://n8n.io/) for workflow automation. See [docs/N8N_INTEGRATION.md](docs/N8N_INTEGRATION.md) for detailed documentation.

### Overview

n8n enables automated workflows for:
- **Contact Form Processing**: Lead scoring, CRM updates, email notifications
- **Content Distribution**: Auto-share blog posts to social media
- **Email Marketing**: Mailchimp list management
- **CRM Integration**: HubSpot contact synchronization
- **Database Operations**: Airtable record management

### Quick Start

1. **Configure n8n credentials** in `.env.local`:
```bash
N8N_BASE_URL=https://your-n8n-instance.com
N8N_API_KEY=n8n_api_your_key_here
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/contact
N8N_WEBHOOK_SECRET=your-secret
```

2. **Import workflows** from the `workflows/` directory into your n8n instance

3. **Configure third-party credentials** in n8n (Mailchimp, HubSpot, etc.)

### Available n8n Client Utilities

The `lib/n8n.ts` module provides:

```typescript
// Trigger contact form workflow
import { triggerContactWorkflow } from '@/lib/n8n';
await triggerContactWorkflow(payload);

// Trigger content publish workflow
import { triggerContentWorkflow } from '@/lib/n8n';
await triggerContentWorkflow(payload);

// Execute workflow by ID (requires N8N_API_KEY)
import { executeWorkflow } from '@/lib/n8n';
await executeWorkflow('workflow-id', data);

// Check n8n health
import { checkN8nHealth } from '@/lib/n8n';
const health = await checkN8nHealth();
```

---

## Webhook Endpoints

### POST /api/strapi-webhook

Receives webhooks from Strapi CMS when content is published/updated.

**Headers:**
- `x-strapi-webhook-secret` - Optional webhook secret for verification

**Payload (from Strapi):**
```json
{
  "event": "entry.publish",
  "model": "post",
  "entry": {
    "id": 1,
    "documentId": "...",
    "title": "Post Title",
    "slug": "post-slug",
    "status": "published",
    ...
  }
}
```

**Behavior:**
1. Verifies webhook secret (if `STRAPI_WEBHOOK_SECRET` is set)
2. Filters for `post` model with `published` status
3. Processes `create`, `update`, and `publish` events
4. Forwards to n8n webhook (`N8N_CONTENT_WEBHOOK_URL`) if configured

**n8n Payload:**
```json
{
  "post": {
    "id": 1,
    "documentId": "...",
    "title": "Post Title",
    "slug": "post-slug",
    "excerpt": "...",
    "url": "https://praxiscasion.com/posts/post-slug",
    "status": "published",
    "publishedAt": "2025-03-04T...",
    "updatedAt": "2025-03-04T..."
  },
  "meta": {
    "source": "strapi-cms",
    "site": "praxiscasion",
    "timestamp": "2025-03-04T...",
    "webhookType": "entry.publish",
    "model": "post"
  }
}
```

### POST /api/contact

Contact form submission endpoint with n8n integration.

**n8n Payload:**
```json
{
  "formData": {
    "name": "John Doe",
    "organization": "Acme Corp",
    "email": "john@example.com",
    "phone": "+1-555-0123",
    "context": "Mission details...",
    "inquiryType": "partnership"
  },
  "meta": {
    "source": "praxis-casion",
    "formId": "contact",
    "timestamp": "2025-03-04T...",
    "ipAddress": "192.168.1.1",
    "userAgent": "Mozilla/5.0..."
  }
}
```

### POST /api/n8n/trigger

Generic endpoint to trigger n8n workflows programmatically.

**Modes:**
- **Webhook Mode**: Trigger via webhook URL
- **API Mode**: Execute workflow by ID (requires `N8N_API_KEY`)

See [docs/N8N_INTEGRATION.md](docs/N8N_INTEGRATION.md) for detailed API documentation.

### POST /api/auth/verify

Password verification for site access.

---

## Security

- ✅ Password protection via Next.js middleware
- ✅ Rate limiting (5 requests/minute per IP for contact forms)
- ✅ Input validation with Zod
- ✅ Server-side form processing
- ✅ HTTP-only session cookies
- ✅ Secure cookie flags
- ✅ CSRF protection infrastructure
- ✅ Webhook secret verification
- ✅ Content Security Policy (CSP) headers

---

## Accessibility

### Current Implementation
- ✅ Semantic HTML structure
- ✅ Proper heading hierarchy
- ✅ `lang` attribute with i18n support
- ✅ ARIA labels on icon buttons
- ✅ Skip-to-content link
- ✅ Reduced motion support
- ✅ ARIA live regions for form errors

### Planned Improvements
- [ ] Focus trap in mobile menu
- [ ] Enhanced screen reader announcements

---

## Project Structure

```
praxiscasion-website/
├── app/
│   ├── [locale]/                 # i18n locale routes (en, es, fr)
│   │   ├── page.tsx              # Home page
│   │   ├── layout.tsx            # Locale layout with i18n providers
│   │   ├── globals.css           # Dark-first theme
│   │   ├── capabilities/         # Services page
│   │   ├── approach/             # Principles page
│   │   ├── principals/           # Team page
│   │   ├── contact/              # Contact form
│   │   ├── posts/                # Blog posts (CMS-driven)
│   │   │   ├── page.tsx          # Posts listing
│   │   │   └── [slug]/           # Individual post
│   │   └── access/               # Password gate
│   ├── layout.tsx                # Root layout (pass-through)
│   ├── globals.css               # Global styles
│   └── api/                      # API routes (non-localized)
│       ├── contact/route.ts      # Contact form handler
│       ├── strapi-webhook/route.ts # Strapi CMS webhook
│       ├── n8n/trigger/route.ts  # n8n workflow trigger
│       └── auth/
│           ├── verify/route.ts   # Password verification
│           └── logout/route.ts   # Logout handler
├── components/                   # React components
│   ├── navigation.tsx            # Header with flag
│   ├── footer.tsx                # Site footer
│   ├── world-clocks.tsx          # Military clocks
│   ├── language-switcher.tsx     # Language selector UI
│   └── theme-provider.tsx        # Theme context
├── lib/                          # Utility libraries
│   ├── utils.ts                  # Utilities
│   ├── strapi.ts                 # Strapi CMS client
│   ├── n8n.ts                    # n8n client utilities
│   ├── csrf.ts                   # CSRF protection
│   ├── rate-limit.ts             # Rate limiting
│   └── db/                       # Database client (GCP Cloud SQL)
│       └── index.ts              # PostgreSQL pool configuration
├── messages/                     # i18n translation files (next-intl)
│   ├── en.json                   # English translations
│   ├── es.json                   # Spanish translations
│   └── fr.json                   # French translations
├── i18n/                         # i18n configuration
│   ├── routing.ts                # NextIntl routing config
│   ├── config.ts                 # i18n settings
│   └── request.ts                # Request-time locale detection
├── database/                     # Database migrations and scripts
│   ├── migrations/               # SQL migration files
│   └── README.md                 # Database setup instructions
├── docs/                         # Documentation
│   ├── API.md                    # API documentation
│   ├── ARCHITECTURE.md           # Architecture overview
│   ├── DEPLOYMENT.md             # Deployment guide
│   ├── N8N_INTEGRATION.md        # n8n automation guide
│   └── ...
├── middleware.ts                 # Auth middleware + i18n routing
├── instrumentation.ts            # Server instrumentation (Sentry ready)
├── instrumentation-client.ts     # Client instrumentation (Sentry ready)
├── sentry.server.config.ts       # Sentry server config
├── sentry.edge.config.ts         # Sentry edge config
├── public/                       # Static assets
├── workflows/                    # n8n automation workflow JSON files
├── Dockerfile
├── cloudbuild.yaml
└── next.config.mjs
```

### Key Folders Explained

| Folder | Purpose |
|--------|---------|
| `messages/` | Internationalization translations (JSON) for English, Spanish, French |
| `i18n/` | next-intl configuration files for routing and locale management |
| `lib/` | Utility libraries including Strapi CMS and n8n clients |
| `lib/db/` | GCP Cloud SQL PostgreSQL connection pool configuration |
| `database/` | SQL migrations and database setup documentation |
| `workflows/` | n8n automation workflow JSON files |
| `docs/` | Project documentation |

---

*Built with Next.js 16, React 19, Tailwind CSS, Strapi v5, and n8n*
