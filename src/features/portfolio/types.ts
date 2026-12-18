import type { PropsWithChildren } from 'react'
import type enDictionary from '@content/dictionary.en.json'
import type uiJson from '@content/ui.json'
import type { Locale } from '@/shared/config/site'

export type { Locale }

type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends Array<infer U>
        ? Array<Widen<U>>
        : T extends object
          ? { [K in keyof T]: Widen<T[K]> }
          : T

export type Dictionary = Widen<typeof enDictionary>

export type UiCopy = Widen<(typeof uiJson)['en']>

export type ProjectScope = 'client' | 'personal'

export type ProjectVisibility = 'public' | 'nda'

export type ProjectCopy = {
  year: string
  title: string
  category: string
  challenge: string
  approach: string
  outcome: string
}

export type ProjectMeta = {
  id: string
  link?: string
  cover: string
  scope: ProjectScope
  visibility: ProjectVisibility
  stack: Array<string>
}

export type ProjectEntry = ProjectMeta & {
  copy: Record<Locale, ProjectCopy>
}

export type Project = ProjectMeta & ProjectCopy

export type ExperienceStatus = 'live' | 'nda' | 'cancelled'

export type ExperienceProject = {
  title: string
  note: string
  stack: Array<string>
  link?: string
  status: ExperienceStatus
}

export type ExperienceCopy = {
  company: string
  role: string
  scope: string
  period: string
  projects: Array<ExperienceProject>
}

export type ExperienceEntry = {
  id: string
  current: boolean
  copy: Record<Locale, ExperienceCopy>
}

export type Experience = Omit<ExperienceEntry, 'copy'> & ExperienceCopy

export type NotFoundCopy = {
  eyebrow: string
  heading: string
  description: string
  home: string
}

export type FeaturedCountry = {
  code: string
  name: Record<Locale, string>
  capital: Record<Locale, string>
  region: Record<Locale, string>
  population: number
  area: number
  borders: number
  centroid: Array<number>
}

export type GlobeHighlight = {
  d: string
  centroid: Array<number>
}

export type GlobeHighlights = Record<string, GlobeHighlight>

export type GlobeStatus = 'idle' | 'loading' | 'ready' | 'flat'

export type GlobeMode = 'globe' | 'flat'

export type TileStatus = 'idle' | 'loading' | 'ready' | 'flat'

export type ServiceLink = {
  id: string
  label: string
}

export type HeroProps = {
  dict: Dictionary
  locale: Locale
  timeZone: string
}

export type CapabilitiesProps = {
  dict: Dictionary
}

export type WorkProps = {
  dict: Dictionary
  locale: Locale
  projects: Array<Project>
}

export type GlobeStudyProps = {
  locale: Locale
  copy: UiCopy['globe']
  countries: Array<FeaturedCountry>
  highlights: GlobeHighlights
}

export type ExperienceSectionProps = {
  dict: Dictionary
  locale: Locale
  companies: Array<Experience>
}

export type LabProps = {
  dict: Dictionary
  locale: Locale
}

export type ApproachProps = {
  dict: Dictionary
  portraitAlt: string
}

export type ContactProps = {
  dict: Dictionary
  locale: Locale
  email: string
  githubUrl: string
  linkedinUrl: string
  links: Array<ServiceLink>
}

export type SiteFooterProps = {
  dict: Dictionary
}

export type SiteChromeProps = {
  locale: Locale
  locales: Array<Locale>
  brand: string
  links: Array<ServiceLink>
  availability: string
  menuLabel: string
  indexLabel: string
  closeLabel: string
  skipLabel: string
  primaryLabel: string
  mobileLabel: string
  languageLabel: string
  email: string
}

export type CopyEmailProps = {
  email: string
  copyLabel: string
  copiedLabel: string
}

export type LocalClockProps = {
  locale: string
  timeZone: string
}

export type GirihTileProps = {
  copy: UiCopy['tile']
}

export type PageProps = {
  params: Promise<{ lang: string }>
}

export type PersonSchema = {
  '@context': string
  '@type': string
  name: string
  jobTitle: string
  description: string
  url: string
  email: string
  address: {
    '@type': string
    addressLocality: string
    addressCountry: string
  }
  sameAs: Array<string>
}

export type LocaleLayoutProps = PropsWithChildren<{
  params: PageProps['params']
}>
