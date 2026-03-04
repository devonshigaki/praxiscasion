# Changelog

All notable changes to the Praxis Casion website will be documented in this file.

## [Unreleased] - 2025-03-04

### Changed
- Migrated from Sanity CMS to Strapi v5

### Added
- Strapi webhook integration with n8n for automated content distribution

---

## [1.0.0] - 2026-02-23

### Timeline
- **Development Period**: January 21, 2026 - February 23, 2026 (4 weeks)
- **Status**: Production Handoff Complete

---

## Week 4 (Feb 17 - Feb 23): Production Handoff & Final Polish

### Security & Performance
- Added HSTS headers with `max-age=31536000; includeSubDomains; preload`
- Implemented CSRF protection infrastructure (`lib/csrf.ts`)
- Added Redis-based rate limiting (`lib/rate-limit.ts`)
- Created Sentry error tracking infrastructure (instrumentation files)

### Accessibility
- Added skip-to-content link component (`components/skip-link.tsx`)
- Implemented ARIA live regions (`components/aria-announcer.tsx`)
- Added reduced-motion support CSS and `useReducedMotion()` hook
- Added semantic landmark regions (`<main id="main-content">`)

### Legal & Compliance
- Created comprehensive Terms of Service page (`app/[locale]/legal/terms/page.tsx`)
- Created comprehensive Privacy Policy page (`app/[locale]/legal/privacy/page.tsx`)
- Updated footer with legal links (Terms, Privacy)

### Code Quality
- Fixed TypeScript type safety (`as any` → `as Locale`)
- Added global error boundary (`app/global-error.tsx`)
- Integrated shared package utilities

---

## Week 3 (Feb 17 - Feb 23): Content Management System (CMS)

### Sanity CMS Integration
- Integrated Sanity.io headless CMS
- Created Sanity client configuration (`lib/sanity.ts`)
- Set up GROQ queries for content fetching
- Created posts listing page (`app/[locale]/posts/page.tsx`)
- Created individual post pages (`app/[locale]/posts/[slug]/page.tsx`)
- Added webhook handler for n8n integration (`app/api/sanity-webhook/route.ts`)

### Content Distribution
- Implemented webhook to notify n8n on new posts
- Set up automatic content distribution workflow
- Added support for featured posts and categories

### Dependencies
- Added `@sanity/client` and `@portabletext/react`

## Week 2 (Feb 10 - Feb 16): i18n & Language Support

### Internationalization
- Implemented next-intl with `[locale]` dynamic segment
- Added language switcher component
- Created i18n routing configuration (`i18n/routing.ts`)
- Added translation files for EN, ES, FR (`messages/`)
- Implemented `localePrefix: 'as-needed'` strategy

### Content
- Updated legal page structure for locale-aware routing
- Added localized content for all pages

---

## Week 2 (Jan 28 - Feb 9): Security & Authentication

### Authentication
- Implemented password protection middleware
- Added session cookie validation (`site_session`)
- Created `/access` password gate page
- Added secure logout functionality
- Created API auth endpoints (`/api/auth/verify`, `/api/auth/logout`)

### Security Headers
- Added comprehensive security headers middleware
- Implemented Content Security Policy (CSP)
- Added X-Frame-Options, X-Content-Type-Options, X-XSS-Protection
- Configured Referrer-Policy and Permissions-Policy

### Content
- Added contact form with inquiry types (Partnership, Contract, Venture)
- Implemented webhook integration for form submissions
- Created database schema for contact submissions

---

## Week 1 (Jan 21 - Jan 27): Project Setup & Foundation

### Project Initialization
- Initialized Next.js 16 project with App Router
- Configured TypeScript with strict mode
- Set up Tailwind CSS with custom configuration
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
- Configured next.config.mjs with standalone output

### SEO & Metadata
- Created manifest.ts for PWA support
- Added robots.ts for search engine directives
- Implemented sitemap.ts generation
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
- **CMS**: Strapi v5 (migrated from Sanity.io)
- **Database**: GCP Cloud SQL (PostgreSQL)
- **Deployment**: Docker + Google Cloud Run
- **Analytics**: Vercel Analytics
- **Error Tracking**: Sentry (config ready, instrumentation commented)

## Environment Variables Required

```bash
# Authentication
SITE_PASSWORD=your-secure-password

# Strapi CMS (Required)
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your_strapi_api_token_here

# CSRF Protection
CSRF_SECRET=your-super-secret-csrf-key-min-32-chars-long

# Database
DATABASE_URL=postgresql://user:pass@host:port/db

# Email (Resend)
RESEND_API_KEY=re_xxx
CONTACT_EMAIL=contact@praxiscasion.com

# Webhook (n8n)
N8N_WEBHOOK_URL=https://n8n.your-domain.com/webhook/contact
N8N_WEBHOOK_SECRET=your-webhook-secret
N8N_CONTENT_WEBHOOK_URL=https://n8n.your-domain.com/webhook/content-publish

# Redis (Optional - for production rate limiting)
UPSTASH_REDIS_REST_URL=https://your-instance.upstash.io
UPSTASH_REDIS_REST_TOKEN=your-token-here

# Sentry (Optional)
NEXT_PUBLIC_SENTRY_DSN=https://xxx@xxx.ingest.us.sentry.io/xxx
SENTRY_AUTH_TOKEN=sntrys_xxx
```

## Known Issues

- None at production handoff

## Future Enhancements

- Enable Sentry error tracking (uncomment instrumentation files and install @sentry/nextjs)
- Install @vercel/speed-insights for performance monitoring
- Add Redis rate limiting for distributed deployments
- Implement server-side form validation
