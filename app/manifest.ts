import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Praxis Casion Defense Technologies',
    short_name: 'Praxis Casion',
    description: 'Command the Future. Own the Advantage. We serve as the essential bridge between government program offices, innovative technology developers, and the end users they support.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1a1a1f',
    theme_color: '#1a1a1f',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
