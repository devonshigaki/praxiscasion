import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/access', '/api/'],
    },
    sitemap: 'https://praxiscasion.com/sitemap.xml',
  };
}
