import deDictionary from '@content/dictionary.de.json'
import enDictionary from '@content/dictionary.en.json'
import faDictionary from '@content/dictionary.fa.json'
import experienceJson from '@content/experience.json'
import featuredJson from '@content/geo/featured.json'
import highlightsJson from '@content/geo/highlights.json'
import notFoundJson from '@content/not-found.json'
import projectsJson from '@content/projects.json'
import deUi from '@content/ui.json'
import type {
  Dictionary,
  Experience,
  ExperienceEntry,
  FeaturedCountry,
  GlobeHighlights,
  Locale,
  NotFoundCopy,
  Project,
  ProjectEntry,
  UiCopy,
} from '@/types/content'

const dictionaries: Record<Locale, Dictionary> = {
  en: enDictionary as Dictionary,
  de: deDictionary as Dictionary,
  fa: faDictionary as Dictionary,
}

const uiCopy: Record<Locale, UiCopy> = {
  en: deUi.en as UiCopy,
  de: deUi.de as UiCopy,
  fa: deUi.fa as UiCopy,
}

const notFound: Record<Locale, NotFoundCopy> = notFoundJson

const projectEntries = projectsJson as Array<ProjectEntry>

const experienceEntries = experienceJson as Array<ExperienceEntry>

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale]

export const getUi = (locale: Locale): UiCopy => uiCopy[locale]

export const getNotFound = (locale: Locale): NotFoundCopy => notFound[locale]

export const getProjects = (locale: Locale): Array<Project> =>
  projectEntries.map(({ copy, ...meta }) => ({ ...meta, ...copy[locale] }))

export const getExperience = (locale: Locale): Array<Experience> =>
  experienceEntries.map(({ copy, ...meta }) => ({ ...meta, ...copy[locale] }))

export const getFeaturedCountries = (): Array<FeaturedCountry> =>
  (featuredJson.countries as Array<FeaturedCountry>).map((country) => ({
    ...country,
    name: country.name as Record<Locale, string>,
    capital: country.capital as Record<Locale, string>,
    region: country.region as Record<Locale, string>,
  }))

export const getGlobeHighlights = (): GlobeHighlights => highlightsJson as GlobeHighlights

export const getGlobeSource = (): string => featuredJson.source
