import Script from 'next/script'

interface StructuredDataProps {
  type: 'organization' | 'website' | 'webpage' | 'service'
  title?: string
  description?: string
  url?: string
  image?: string
}

export function StructuredData({ 
  type, 
  title, 
  description, 
  url = 'https://praxiscasion.com',
  image = '/placeholder-logo.png',
}: StructuredDataProps) {
  const baseData = {
    '@context': 'https://schema.org',
    url,
    name: title || 'Praxis Casion Defense Technologies',
    description: description || 'Command the Future. Own the Advantage.',
    image: url + image,
  }

  const orgData = type === 'organization' ? {
    ...baseData,
    '@type': 'Organization',
    '@context': 'https://schema.org',
    name: 'Praxis Casion Defense Technologies',
    alternateName: 'Praxis Casion',
    url: 'https://praxiscasion.com',
    logo: 'https://praxiscasion.com/placeholder-logo.png',
    sameAs: [
      // Add social media URLs when available
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Partnership Inquiry',
      availableLanguage: ['English'],
    },
    areaServed: 'US',
    serviceType: 'Defense Technology Consulting',
  } : null

  const websiteData = type === 'website' ? {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Praxis Casion Defense Technologies',
    url: 'https://praxiscasion.com',
    publisher: {
      '@type': 'Organization',
      name: 'Praxis Casion Defense Technologies',
      logo: {
        '@type': 'ImageObject',
        url: 'https://praxiscasion.com/placeholder-logo.png',
      },
    },
  } : null

  const serviceData = type === 'service' ? {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Defense Technology Consulting',
    provider: {
      '@type': 'Organization',
      name: 'Praxis Casion Defense Technologies',
    },
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Defense Capabilities',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Enterprise Readiness',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Strategic Communication',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Venture Integration',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Healthcare Delivery',
          },
        },
      ],
    },
  } : null

  const webpageData = type === 'webpage' ? {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    ...baseData,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Praxis Casion Defense Technologies',
      url: 'https://praxiscasion.com',
    },
  } : null

  const structuredData = orgData || websiteData || serviceData || webpageData || baseData

  return (
    <Script
      id={`structured-data-${type}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export function OrganizationStructuredData() {
  return <StructuredData type="organization" />
}

export function WebsiteStructuredData() {
  return <StructuredData type="website" />
}

export function ServiceStructuredData() {
  return <StructuredData type="service" />
}

export function WebpageStructuredData({ 
  title, 
  description, 
  url 
}: { 
  title: string
  description: string
  url: string 
}) {
  return (
    <StructuredData 
      type="webpage" 
      title={title} 
      description={description} 
      url={url} 
    />
  )
}
