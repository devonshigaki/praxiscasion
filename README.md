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
- [Automation Workflows](#automation-workflows)
- [Security](#security)
- [Accessibility](#accessibility)
- [Project Structure](#project-structure)
- [Changelog](#changelog)

---

## Features

### Core Functionality
- **Password Protection**: Middleware-based authentication with session cookies
- **Multi-Page Architecture**: 6 pages with dark-first theme
- **Partnership Contact Form**: Inquiry types for partnership/contract/venture/other
- **Military Command Clocks**: 5-location analog+digital display (Washington, UTC, NORAD, NATO, PACOM)
- **American Flag Banner**: SVG flag branding element in header

### Pages
| Page | Path | Description |
|------|------|-------------|
| Home | `/` | Hero, capabilities preview, principles |
| Capabilities | `/capabilities` | Four core service areas |
| Approach | `/approach` | Operating principles and engagement model |
| Principals | `/principals` | Leadership team profiles |
| Contact | `/contact` | Partnership inquiry form |
| Access | `/access` | Password entry gate |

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
| Icons | Lucide React | ^0.454.0 |
| Fonts | Google Fonts (next/font) | - |
| Validation | Zod | ^3.25.76 |
| Analytics | Vercel Analytics | ^1.3.1 |

---

## Getting Started

### Prerequisites
- Node.js 22+
- npm or pnpm
- Google Cloud SDK (for GCP deployment)

### Installation
```bash
# Clone the repository
git clone https://github.com/devonshigaki/praxiscasion-website.git
cd praxiscasion-website

# Install dependencies
npm install

# Set up environment variables (optional for local dev)
cp .env.example .env.local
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

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `SITE_PASSWORD` | No | `password123!` | Access password |
| `RESEND_API_KEY` | No | - | Resend API key |
| `CONTACT_EMAIL` | No | `contact@praxiscasion.com` | Notification email |
| `N8N_WEBHOOK_URL` | No | - | n8n webhook URL |
| `N8N_WEBHOOK_SECRET` | No | - | Webhook secret |

---

## Automation Workflows

Three n8n workflows included:

| Workflow | File | Purpose |
|----------|------|---------|
| Contact Form | `n8n-workflow-contact-form.json` | Process inquiries, defense contractor lead scoring |
| Email Processing | `n8n-workflow-email-processing.json` | Handle contact@ email inbox |
| Social Media | `n8n-workflow-social-media-automation.json` | Defense tech content automation |

**Lead Scoring Criteria**: Optimized for defense contractors, government agencies, federal contractors, and mission-critical technology partners.

---

## Security

- ✅ Password protection via Next.js middleware
- ✅ Rate limiting (5 requests/minute per IP)
- ✅ Input validation with Zod
- ✅ Server-side form processing
- ✅ HTTP-only session cookies
- ✅ Secure cookie flags

---

## Accessibility

### Current Implementation
- ✅ Semantic HTML structure
- ✅ Proper heading hierarchy
- ✅ `lang="en"` attribute
- ✅ ARIA labels on icon buttons

### Planned Improvements
- [ ] Skip-to-content link
- [ ] Reduced motion support
- [ ] Focus trap in mobile menu
- [ ] ARIA live regions for form errors

---

## Project Structure

```
praxiscasion-website/
├── app/
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Dark-first theme
│   ├── capabilities/             # Services page
│   ├── approach/                 # Principles page
│   ├── principals/               # Team page
│   ├── contact/                  # Contact form
│   ├── access/                   # Password gate
│   └── api/                      # API routes
│       ├── contact/route.ts
│       └── auth/
│           ├── verify/route.ts
│           └── logout/route.ts
├── components/
│   ├── navigation.tsx            # Header with flag
│   ├── footer.tsx                # Site footer
│   ├── world-clocks.tsx          # Military clocks
│   ├── language-switcher.tsx     # Language selector UI
│   └── theme-provider.tsx        # Theme context
├── lib/                          # Utility libraries
│   ├── utils.ts                  # Utilities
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
├── middleware.ts                 # Auth middleware + i18n routing
├── public/                       # Static assets
├── n8n-workflow-*.json          # Workflows
├── Dockerfile
├── cloudbuild.yaml
└── next.config.mjs
```

### Key Folders Explained

| Folder | Purpose |
|--------|---------|
| `messages/` | Internationalization translations (JSON) for English, Spanish, French |
| `i18n/` | next-intl configuration files for routing and locale management |
| `lib/db/` | GCP Cloud SQL PostgreSQL connection pool configuration |
| `database/` | SQL migrations and database setup documentation |
| `workflows/` | n8n automation workflow JSON files |

---

## Changelog

### March 4, 2026
- Fixed Next.js 16 `cookies()` Promise requirement
- Added all 3 n8n workflow files
- Enhanced technical documentation

### March 3, 2026
- Added password protection
- Added language selector
- Added GCP deployment setup
- Created n8n workflows

### February 14, 2026
- Added US flag SVG branding
- Updated navigation styling

### February 5, 2026
- Rebrand to Praxis Casion Defense Technologies
- Added world clocks component

### January 21, 2026
- Initial repository setup

---

*Built with Next.js 16, React 19, and Tailwind CSS*
