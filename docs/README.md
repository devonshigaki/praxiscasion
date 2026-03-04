# Documentation

## Praxis Casion Website

Welcome to the documentation for the Praxis Casion personal website.

## Quick Links

- [Architecture](ARCHITECTURE.md) - System design and tech stack
- [Deployment](DEPLOYMENT.md) - Deployment procedures
- [API](API.md) - API documentation
- [Technical Specification](TECHNICAL_SPEC.md) - Detailed technical spec
- [Contributing](CONTRIBUTING.md) - Contribution guidelines
- [Security](SECURITY.md) - Security policies
- [Changelog](CHANGELOG.md) - Version history

## Project Overview

This is a Next.js 16 personal website featuring:

- **Multi-language support** (English, Spanish, French)
- **Password protection** for site access
- **Dynamic content** across multiple pages
- **Contact form** with n8n integration
- **Responsive design** with Tailwind CSS

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Directory Structure

```
docs/               # Documentation
├── ARCHITECTURE.md
├── DEPLOYMENT.md
├── API.md
├── TECHNICAL_SPEC.md
├── CONTRIBUTING.md
├── SECURITY.md
└── CHANGELOG.md

app/                # Next.js App Router
components/         # React components
i18n/              # Internationalization
messages/          # Translations
database/          # Database migrations
lib/               # Utilities
workflows/         # n8n automation workflows
public/            # Static assets
```

## Support

For questions or issues:
- Email: contact@praxiscasion.com
- GitHub Issues: https://github.com/devonshigaki/praxiscasion-website/issues
