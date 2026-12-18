import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { LOCALES, OG_LOCALES, SITE_KEYWORDS, SITE_NAME, SITE_URL } from '@/config/site'
import type { Locale } from '@/types/content'
import type { PageProps } from '@/types/props'
import '../globals.css'

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }))

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Frontend Developer — Ali Kouhfar',
  description:
    'Ali Kouhfar is a frontend developer building production interfaces with React, Next.js, and TypeScript. An architectural engineering background informs his approach to structure, accessibility, and spatial systems.',
  keywords: SITE_KEYWORDS,
  authors: [{ name: SITE_NAME }],
  openGraph: {
    title: 'Frontend Developer — Ali Kouhfar',
    description:
      'Frontend developer building production interfaces with React, Next.js, and TypeScript — shaped by an architectural engineering background.',
    type: 'website',
    locale: OG_LOCALES.en,
  },
}

export const viewport: Viewport = {
  themeColor: '#0f1b30',
  colorScheme: 'dark',
}

export type LocaleLayoutProps = {
  children: ReactNode
  params: PageProps['params']
}

const LocaleLayout = async ({ children, params }: LocaleLayoutProps) => {
  const { lang } = await params
  const locale: Locale = LOCALES.includes(lang as Locale) ? (lang as Locale) : 'en'
  const persian = locale === 'fa'

  return (
    <html lang={locale} dir={persian ? 'rtl' : 'ltr'}>
      <body>{children}</body>
    </html>
  )
}

export default LocaleLayout