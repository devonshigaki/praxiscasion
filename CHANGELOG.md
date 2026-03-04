# Changelog

All notable changes to the Praxis Casion website will be documented in this file.

## [1.0.0] - 2025-02-23

### Timeline
- **Development Period**: January 21, 2025 - February 23, 2025 (4 weeks)
- **Status**: Production Handoff Complete

---

## Week 4 (Feb 17 - Feb 23): CMS Integration & Production Polish

### Content Management
- Implemented Strapi v5 CMS integration
- Created Strapi webhook integration with n8n
- Created posts listing page
- Created individual post pages
- Set up automatic content distribution workflow
- Added support for featured posts and categories

### Security & Performance
- Added HSTS headers
- Implemented CSRF protection infrastructure
- Added Redis-based rate limiting
- Created Sentry error tracking infrastructure

### Accessibility
- Added skip-to-content link component
- Implemented ARIA live regions
- Added reduced-motion support
- Added semantic landmark regions

### Legal & Compliance
- Created comprehensive Terms of Service page
- Created comprehensive Privacy Policy page
- Updated footer with legal links

### Code Quality
- Added global error boundary
- Integrated shared package utilities

---

## Week 3 (Feb 10 - Feb 16): i18n & Language Support

### Internationalization
- Implemented next-intl with dynamic locale segments
- Added language switcher component
- Created i18n routing configuration
- Added translation files for EN, ES, FR
- Implemented localePrefix strategy
- Updated legal page structure for locale-aware routing
- Added localized content for all pages

---

## Week 2 (Jan 28 - Feb 9): Security & Authentication

### Authentication
- Implemented password protection middleware
- Added session cookie validation
- Created password gate page
- Added secure logout functionality
- Created API auth endpoints

### Security Headers
- Added comprehensive security headers middleware
- Implemented Content Security Policy
- Added X-Frame-Options, X-Content-Type-Options
- Configured Referrer-Policy and Permissions-Policy

### Content
- Added contact form with inquiry types
- Implemented webhook integration for form submissions
- Created database schema for contact submissions

---

## Week 1 (Jan 21 - Jan 27): Foundation & Setup

### Project Initialization
- Initialized Next.js 16 project with App Router
- Configured TypeScript with strict mode
- Set up Tailwind CSS
- Configured Inter + Playfair Display font stack

### Design System
- Implemented shadcn/ui component library
- Created custom theme with CSS variables
- Set up dark mode color scheme
- Added accent colors for Praxis branding

### Components
- Created header with navigation
- Added mobile responsive hamburger menu
- Implemented footer with navigation links
- Created LanguageSwitcher component

### Build & Deploy
- Created Dockerfile for containerization
- Added cloudbuild.yaml for GCP deployment
- Configured next.config.mjs

### SEO & Metadata
- Created manifest.ts for PWA support
- Added robots.ts
- Implemented sitemap.ts
- Added OpenGraph and Twitter card metadata

### Pages
- Homepage with hero section
- Capabilities page
- Approach page
- Principals page
- Contact page with form

---

## Technical Stack

- **Framework**: Next.js 16.0.10 (App Router)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS + shadcn/ui
- **Fonts**: Inter (sans), Playfair Display (serif)
- **i18n**: next-intl 4.8.3
- **Auth**: Custom cookie-based session
- **CMS**: Strapi v5
- **Database**: GCP Cloud SQL (PostgreSQL)
- **Deployment**: Docker + Google Cloud Run
- **Analytics**: Vercel Analytics

## Environment Variables Required

```bash
# Authentication
SITE_PASSWORD=your-secure-password

# Strapi CMS
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your-token

# CSRF Protection
CSRF_SECRET=your-super-secret-csrf-key

# Database
DATABASE_URL=postgresql://user:pass@host:port/db

# Email (Resend)
RESEND_API_KEY=re_xxx
CONTACT_EMAIL=contact@praxiscasion.com

# Webhook (n8n)
N8N_WEBHOOK_URL=https://n8n.your-domain.com/webhook/contact
N8N_WEBHOOK_SECRET=your-secret
N8N_CONTENT_WEBHOOK_URL=https://n8n.your-domain.com/webhook/content

# Redis (Optional)
UPSTASH_REDIS_REST_URL=https://your-instance.upstash.io
UPSTASH_REDIS_REST_TOKEN=your-token

# Sentry (Optional)
NEXT_PUBLIC_SENTRY_DSN=https://xxx@xxx.ingest.us.sentry.io/xxx
SENTRY_AUTH_TOKEN=sntrys_xxx
```

## Known Issues

- None at production handoff

## Future Enhancements

- Enable Sentry error tracking
- Install @vercel/speed-insights
- Add Redis rate limiting
- Implement server-side form validation
