import type { ReactNode } from 'react'
import type {
  Dictionary,
  Experience,
  FeaturedCountry,
  GlobeHighlights,
  Locale,
  Project,
  UiCopy,
} from './content'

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

export type ServiceLink = {
  id: string
  label: string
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

export type SectionIntroProps = {
  id: string
  eyebrow: string
  heading: string
  aside?: string
  description?: string
}

export type ActionProps = {
  href: string
  children: ReactNode
  variant?: 'solid' | 'ghost'
  external?: boolean
  arrow?: boolean
  className?: string
}

export type IconProps = {
  className?: string
}

export type GirihProps = {
  still?: boolean
  className?: string
}

export type PageProps = {
  params: Promise<{ lang: string }>
}
