import {
  GITHUB_URL,
  LINKEDIN_URL,
  SITE_CITY,
  SITE_COUNTRY,
  SITE_NAME,
  SITE_URL,
  STRUCTURED_EMAIL,
} from '@/shared/config/site'
import type { Dictionary, Locale, PersonSchema } from '../types'

export const buildPersonSchema = (dict: Dictionary, locale: Locale): PersonSchema => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  jobTitle: dict.meta.title,
  description: dict.meta.description,
  url: `${SITE_URL}/${locale}`,
  email: `mailto:${STRUCTURED_EMAIL}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: SITE_CITY,
    addressCountry: SITE_COUNTRY,
  },
  sameAs: [GITHUB_URL, LINKEDIN_URL],
})
