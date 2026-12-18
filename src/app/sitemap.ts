import type { MetadataRoute } from 'next'
import { LOCALES, SITE_URL } from '@/shared/config/site'

const sitemap = (): MetadataRoute.Sitemap =>
  LOCALES.map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: lang === 'en' ? 1 : 0.8,
    alternates: {
      languages: Object.fromEntries(LOCALES.map((code) => [code, `${SITE_URL}/${code}`])),
    },
  }))

export default sitemap
