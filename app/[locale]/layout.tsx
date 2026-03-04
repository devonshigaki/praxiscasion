import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Locale } from '@/i18n/config'
import { notFound } from 'next/navigation'
import { SkipLink } from '@/components/skip-link'
import { AriaAnnouncer } from '@/components/aria-announcer'
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const siteUrl = 'https://praxiscasion.com'
const siteName = 'Praxis Casion Defense Technologies'
const defaultDescription = 'We serve as the essential bridge between government program offices, innovative technology developers, and the end users they support. Command the Future. Own the Advantage.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  keywords: ['defense technology', 'government contracting', 'enterprise readiness', 'strategic communication', 'venture integration', 'healthcare delivery'],
  authors: [{ name: 'Praxis Casion' }],
  creator: 'Praxis Casion Defense Technologies',
  publisher: 'Praxis Casion Defense Technologies',
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231a1a1f'/%3E%3Ctext x='50' y='65' font-size='50' text-anchor='middle' fill='white' font-family='serif'%3EP%3C/text%3E%3C/svg%3E",
        type: "image/svg+xml",
      },
    ],
    apple: '/apple-icon.png',
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName,
    title: siteName,
    description: defaultDescription,
    images: [
      {
        url: '/placeholder-logo.png',
        width: 1200,
        height: 630,
        alt: 'Praxis Casion Defense Technologies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: defaultDescription,
    images: ['/placeholder-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1a1f",
  width: 'device-width',
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Await params for Next.js 15+
  const { locale } = await params
  
  // Validate that the incoming locale is valid
  if (!routing.locales.includes(locale as Locale)) {
    notFound()
  }
  
  const messages = await getMessages()
  
  return (
    <html lang={locale} className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="dns-prefetch" href="//praxiscasion.com" />
        <link rel="preconnect" href="https://praxiscasion.com" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <SkipLink />
        <AriaAnnouncer />
        <NextIntlClientProvider messages={messages} locale={locale}>
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
