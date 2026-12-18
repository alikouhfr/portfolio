import type enDictionary from '@content/dictionary.en.json'
import type uiJson from '@content/ui.json'

export type Locale = 'en' | 'de' | 'fa'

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
