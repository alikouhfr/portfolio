export { Approach } from './components/sections/Approach'
export { Capabilities } from './components/sections/Capabilities'
export { Contact } from './components/sections/Contact'
export { ExperienceSection } from './components/sections/Experience'
export { Hero } from './components/sections/Hero'
export { Lab } from './components/sections/Lab'
export { Work } from './components/sections/Work'
export { SiteChrome } from './components/chrome/SiteChrome'
export { SiteFooter } from './components/chrome/SiteFooter'
export { buildSectionLinks } from './lib/nav'
export { buildPersonSchema } from './lib/structuredData'
export {
  getDictionary,
  getExperience,
  getFeaturedCountries,
  getGlobeHighlights,
  getNotFound,
  getProjects,
  getUi,
} from './lib/content'
export type {
  ApproachProps,
  CapabilitiesProps,
  ContactProps,
  Dictionary,
  Experience,
  ExperienceSectionProps,
  FeaturedCountry,
  GlobeHighlights,
  GlobeMode,
  GlobeStatus,
  GlobeStudyProps,
  HeroProps,
  LabProps,
  Locale,
  LocaleLayoutProps,
  PageProps,
  PersonSchema,
  Project,
  ServiceLink,
  SiteChromeProps,
  SiteFooterProps,
  UiCopy,
  WorkProps,
} from './types'
