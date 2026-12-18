import site from '@content/site.json'

export const LOCALES = ['en', 'de', 'fa'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? site.siteUrl

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_EMAIL ?? site.email

export const GITHUB_URL = process.env.NEXT_PUBLIC_GITHUB ?? site.github

export const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN ?? site.linkedin

export const STRUCTURED_EMAIL = site.structuredDataEmail

export const SITE_NAME = site.name

export const SITE_KEYWORDS = site.keywords

export const TIME_ZONE = site.timeZone

export const SITE_CITY = site.city

export const SITE_COUNTRY = site.country

export const OG_LOCALES: Record<Locale, string> = { en: 'en_US', de: 'de_DE', fa: 'fa_IR' }

export const GLOBE_PROJECT_ID = 'b7f3d2c8-1a94-4e6b-8f27-2c5d9a4e8b99'

export const GLOBE_MODEL_URL = '/models/globe.glb'

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value)
