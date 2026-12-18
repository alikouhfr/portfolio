import type { MetadataRoute } from 'next'

const manifest = (): MetadataRoute.Manifest => ({
  name: 'Ali Kouhfar — Frontend Developer',
  short_name: 'Ali Kouhfar',
  description:
    'Frontend developer building production interfaces with React, Next.js, and TypeScript.',
  start_url: '/en',
  display: 'standalone',
  background_color: '#0b1524',
  theme_color: '#0f1b30',
  icons: [
    { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
})

export default manifest
