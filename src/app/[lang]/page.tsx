import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  LOCALES,
  OG_LOCALES,
  SITE_CITY,
  SITE_COUNTRY,
  SITE_NAME,
  SITE_URL,
  STRUCTURED_EMAIL,
  TIME_ZONE,
  isLocale,
} from '@/config/site'
import { SiteChrome } from '@/components/chrome/SiteChrome'
import { SiteFooter } from '@/components/chrome/SiteFooter'
import { Approach } from '@/components/sections/Approach'
import { Capabilities } from '@/components/sections/Capabilities'
import { Contact } from '@/components/sections/Contact'
import { ExperienceSection } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { Lab } from '@/components/sections/Lab'
import { Work } from '@/components/sections/Work'
import { getDictionary, getExperience, getProjects, getUi } from '@/lib/content'
import { buildSectionLinks } from '@/lib/nav'
import type { Locale } from '@/types/content'
import type { PageProps } from '@/types/props'

type RouteParams = {
  params: Promise<{ lang: string }>
}

export const generateMetadata = async ({ params }: RouteParams): Promise<Metadata> => {
  const { lang } = await params
  if (!isLocale(lang)) return {}

  const dictionary = getDictionary(lang)
  const url = `${SITE_URL}/${lang}`
  const pageTitle = `${dictionary.meta.title} — ${dictionary.nav.brand}`
  const image = {
    url: `${SITE_URL}/og/${lang}.png`,
    width: 1200,
    height: 630,
    alt: pageTitle,
  }

  return {
    title: pageTitle,
    description: dictionary.meta.description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}/en`,
        de: `${SITE_URL}/de`,
        fa: `${SITE_URL}/fa`,
        'x-default': `${SITE_URL}/en`,
      },
    },
    openGraph: {
      title: pageTitle,
      description: dictionary.meta.description,
      url,
      siteName: dictionary.nav.brand,
      locale: OG_LOCALES[lang],
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: dictionary.meta.description,
      images: [image.url],
    },
  }
}

const HomePage = async ({ params }: PageProps) => {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const locale: Locale = lang
  const dict = getDictionary(locale)
  const ui = getUi(locale)
  const projects = getProjects(locale)
  const companies = getExperience(locale)
  const links = buildSectionLinks(dict)

  const person = {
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
  }

  return (
    <>
      <SiteChrome
        locale={locale}
        locales={[...LOCALES]}
        brand={dict.nav.brand}
        links={links}
        availability={dict.nav.availability}
        menuLabel={dict.nav.openMenu}
        indexLabel={ui.index}
        closeLabel={dict.nav.closeMenu}
        skipLabel={dict.nav.skipToContent}
        primaryLabel={dict.nav.primaryLabel}
        mobileLabel={dict.nav.mobileLabel}
        languageLabel={ui.language}
        email={CONTACT_EMAIL}
      />
      <main id="main">
        <Hero dict={dict} locale={locale} timeZone={TIME_ZONE} />
        <Capabilities dict={dict} />
        <Work dict={dict} locale={locale} projects={projects} />
        <ExperienceSection dict={dict} locale={locale} companies={companies} />
        <Lab dict={dict} />
        <Approach dict={dict} portraitAlt={ui.portraitAlt} />
        <Contact
          dict={dict}
          locale={locale}
          email={CONTACT_EMAIL}
          githubUrl={GITHUB_URL}
          linkedinUrl={LINKEDIN_URL}
          links={links}
        />
      </main>
      <SiteFooter dict={dict} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
      />
    </>
  )
}

export default HomePage
